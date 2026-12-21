const { createServer } = require('node:http');
const { createHmac, timingSafeEqual } = require('node:crypto');
const { createReadStream, mkdirSync } = require('node:fs');
const { dirname, join } = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { priceSelection, summarize } = require('./catalog');

const staticFiles = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/storefront.css', ['storefront.css', 'text/css; charset=utf-8']],
  ...['catalog.js', 'i18n.js', 'app.js', 'payments.js'].map(file => ['/' + file, [file, 'text/javascript; charset=utf-8']])
]);
const checkoutToken = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const paymentIdFormat = /^pay_[a-z0-9]+$/i;
const currency = 'INR';

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new HttpError(415, 'Send checkout data as JSON.');
  }
  const chunks = [];
  let size = 0;
  let oversized = false;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 24576) oversized = true;
    else chunks.push(chunk);
  }
  if (oversized) throw new HttpError(413, 'This basket exceeds the checkout size limit.');
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
    return body;
  } catch {
    throw new HttpError(400, 'Could not read checkout data.');
  }
}

function cleanText(value, maxLen) {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

function validateCustomer(raw, mode) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new HttpError(400, 'Please enter your name and phone number.');
  }
  const name = cleanText(raw.name, 80);
  const rawPhone = cleanText(raw.phone, 20);
  const digits = rawPhone.replace(/\D/g, '');
  const phone = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  const email = cleanText(raw.email, 120);
  if (name.length < 2) throw new HttpError(400, 'Please enter your full name.');
  if (!/^\+?[\d\s()-]+$/.test(rawPhone) || !/^\d{10}$/.test(phone)) {
    throw new HttpError(400, 'Please enter a valid 10-digit phone number.');
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, 'Please enter a valid email address.');
  }
  const customer = { name, phone, email };
  if (mode === 'dine-in') {
    const table = cleanText(raw.table, 20);
    if (!table) throw new HttpError(400, 'Please enter your table number.');
    customer.table = table;
  } else if (mode === 'takeaway') {
    const note = cleanText(raw.note, 80);
    if (note) customer.note = note;
  } else if (mode === 'delivery') {
    const address = cleanText(raw.address, 240);
    const landmark = cleanText(raw.landmark, 100);
    const pincode = cleanText(raw.pincode, 10).replace(/\D/g, '');
    if (address.length < 6) throw new HttpError(400, 'Please enter your delivery address.');
    if (!/^\d{6}$/.test(pincode)) throw new HttpError(400, 'Please enter a valid 6-digit pincode.');
    customer.address = address;
    if (landmark) customer.landmark = landmark;
    customer.pincode = pincode;
  }
  return customer;
}

function buildBasket({ selections, mode, coupon, customer }) {
  if (!Array.isArray(selections) || !selections.length || selections.length > 40 ||
      !['dine-in', 'takeaway', 'delivery'].includes(mode) || typeof coupon !== 'string' || coupon.length > 24) {
    throw new HttpError(400, 'Review your basket and choose an order type.');
  }
  const safeCustomer = validateCustomer(customer, mode);
  try {
    const lines = selections.map(priceSelection);
    return { mode, customer: safeCustomer, lines, ...summarize(lines, coupon, mode) };
  } catch (error) {
    throw new HttpError(400, error.message);
  }
}

function createCafeServer({
  keyId = process.env.RAZORPAY_KEY_ID || '',
  secret = process.env.RAZORPAY_KEY_SECRET || '',
  dbPath = process.env.CAFE_DB_PATH || join(__dirname, 'data', 'orders.sqlite'),
  fetchPayment = fetch
} = {}) {
  const enabled = /^rzp_test_[A-Za-z0-9]+$/.test(keyId) && Boolean(secret);
  if (dbPath !== ':memory:') mkdirSync(dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS orders (
      token TEXT PRIMARY KEY,
      basket TEXT NOT NULL,
      order_id TEXT NOT NULL UNIQUE,
      amount INTEGER NOT NULL,
      payment_id TEXT UNIQUE,
      created_at INTEGER NOT NULL
    )
  `);
  const findOrder = db.prepare('SELECT * FROM orders WHERE token = ?');
  const insertOrder = db.prepare('INSERT INTO orders (token, basket, order_id, amount, created_at) VALUES (?, ?, ?, ?, ?)');
  const captureOrder = db.prepare('UPDATE orders SET payment_id = ? WHERE token = ? AND payment_id IS NULL');
  const creating = new Map();

  async function razorpay(path, data) {
    let response;
    try {
      response = await fetchPayment('https://api.razorpay.com/v1/' + path, {
        method: data ? 'POST' : 'GET',
        headers: {
          Authorization: 'Basic ' + Buffer.from(keyId + ':' + secret).toString('base64'),
          'Content-Type': 'application/json'
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: AbortSignal.timeout(12000)
      });
      if (response.ok) return await response.json();
    } catch {
      throw new HttpError(502, 'Could not reach Razorpay. Try again shortly.');
    }
    console.error('Razorpay API returned HTTP', response.status);
    throw new HttpError(502, 'Razorpay could not complete that request. Check the test configuration and try again.');
  }

  function publicOrder(order, state = 'created') {
    const basket = JSON.parse(order.basket);
    return {
      orderId: order.order_id,
      amount: order.amount,
      keyId,
      paymentId: order.payment_id,
      state: order.payment_id ? 'captured' : state,
      total: basket.total,
      deliveryFee: basket.deliveryFee || 0,
      mode: basket.mode,
      customer: basket.customer || null
    };
  }

  async function createOrder(token, body) {
    const basket = buildBasket(body);
    const basketJson = JSON.stringify(basket);
    let order = findOrder.get(token);
    if (!order) {
      if (!creating.has(token)) {
        const task = (async () => {
          const amount = basket.total * 100;
          const remote = await razorpay('orders', {
            amount, currency, receipt: token,
            notes: { source: 'cup_of_joy_website', order_mode: basket.mode }
          });
          if (!/^order_[a-z0-9]+$/i.test(remote.id) || remote.amount !== amount || remote.currency !== currency) {
            throw new HttpError(502, 'Razorpay could not confirm the correct order amount.');
          }
          insertOrder.run(token, basketJson, remote.id, amount, Date.now());
          return findOrder.get(token);
        })();
        creating.set(token, task);
      }
      try {
        order = await creating.get(token);
      } finally {
        creating.delete(token);
      }
    }
    if (order.basket !== basketJson) throw new HttpError(409, 'This checkout was opened for a different basket.');
    return publicOrder(order);
  }

  function matchingPayment(payment, order) {
    return paymentIdFormat.test(payment.id) && payment.order_id === order.order_id &&
      payment.currency === currency && payment.amount === order.amount;
  }

  function recordPayment(payment, order) {
    if (!matchingPayment(payment, order)) throw new HttpError(400, 'The payment does not match this order.');
    if (payment.status === 'captured') {
      captureOrder.run(payment.id, order.token);
      return publicOrder(findOrder.get(order.token));
    }
    return publicOrder(order, payment.status === 'authorized' ? 'authorized' : 'created');
  }

  async function verifyPayment(order, body) {
    const { razorpay_order_id: id, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;
    if (id !== order.order_id || typeof paymentId !== 'string' || !paymentIdFormat.test(paymentId) ||
        typeof signature !== 'string' || !/^[0-9a-f]{64}$/i.test(signature)) {
      throw new HttpError(400, 'Payment verification details are invalid.');
    }
    const expected = createHmac('sha256', secret).update(order.order_id + '|' + paymentId).digest();
    if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) {
      throw new HttpError(400, 'The payment signature is invalid.');
    }
    if (order.payment_id === paymentId) return publicOrder(order);
    return recordPayment(await razorpay('payments/' + paymentId), order);
  }

  async function paymentStatus(order, lookup) {
    if (!order) return null;
    if (!lookup || order.payment_id) return publicOrder(order);
    const list = await razorpay('orders/' + order.order_id + '/payments');
    if (!Array.isArray(list.items)) throw new HttpError(502, 'Razorpay could not confirm payment status.');
    const captured = list.items.find(payment => matchingPayment(payment, order) && payment.status === 'captured');
    if (captured) return recordPayment(captured, order);
    const authorized = list.items.some(payment => matchingPayment(payment, order) && payment.status === 'authorized');
    return publicOrder(order, authorized ? 'authorized' : 'created');
  }

  const server = createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    try {
      const path = new URL(req.url, 'http://localhost').pathname;
      if (['GET', 'HEAD'].includes(req.method) && path === '/favicon.ico') {
        res.writeHead(204, { 'Cache-Control': 'public, max-age=86400' });
        return res.end();
      }
      if (req.method === 'GET' && path === '/api/payment-config') return json(res, 200, { enabled });
      if (req.method === 'POST' && ['/api/create-order', '/api/payment-status', '/api/verify-payment'].includes(path)) {
        if (!enabled) throw new HttpError(503, 'Set up Razorpay Test Mode in the server environment.');
        if (req.headers['sec-fetch-site'] === 'cross-site') throw new HttpError(403, 'Open checkout from the café website.');
        const body = await readBody(req);
        if (typeof body.token !== 'string' || !checkoutToken.test(body.token)) {
          throw new HttpError(400, 'Open a new checkout from your basket.');
        }
        if (path === '/api/create-order') return json(res, 200, await createOrder(body.token, body));
        const order = findOrder.get(body.token);
        if (path === '/api/payment-status') return json(res, 200, await paymentStatus(order, body.lookup === true));
        if (!order) throw new HttpError(404, 'This checkout could not be found.');
        return json(res, 200, await verifyPayment(order, body));
      }

      const asset = /^\/assets\/images\/[a-z0-9_-]+\.jpg$/i.test(path);
      const file = staticFiles.get(path) || (asset ? [path.slice(1), 'image/jpeg'] : null);
      if (!file || !['GET', 'HEAD'].includes(req.method)) throw new HttpError(404, 'Page not found.');
      const stream = createReadStream(join(__dirname, file[0]));
      stream.on('error', () => {
        if (!res.headersSent) json(res, 404, { error: 'Page not found.' });
        else res.destroy();
      });
      stream.on('open', () => {
        res.writeHead(200, { 'Content-Type': file[1], 'Cache-Control': asset ? 'public, max-age=86400' : 'no-cache' });
        if (req.method === 'HEAD') {
          stream.destroy();
          return res.end();
        }
        stream.pipe(res);
      });
      res.on('close', () => stream.destroy());
    } catch (error) {
      if (!error.status) console.error(error);
      json(res, error.status || 500, { error: error.status ? error.message : 'There was a problem with checkout. Try again.' });
    }
  });
  server.on('close', () => db.close());
  return server;
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || '127.0.0.1';
  createCafeServer().listen(port, host, () => console.log(`Cup of Joy is running at http://${host}:${port}`));
}

module.exports = { createCafeServer };
