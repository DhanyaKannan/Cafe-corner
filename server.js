const { createServer } = require('node:http');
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
const currency = 'INR';
const CASHFREE_API_VERSION = '2026-01-01';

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
  appId = process.env.CASHFREE_APP_ID || '',
  secretKey = process.env.CASHFREE_SECRET_KEY || '',
  cashfreeEnv = (process.env.CASHFREE_ENV || 'sandbox').toLowerCase() === 'production' ? 'production' : 'sandbox',
  dbPath = process.env.CAFE_DB_PATH || join(__dirname, 'data', 'orders.sqlite'),
  fetchPayment = fetch
} = {}) {
  const enabled = Boolean(appId && secretKey);
  const apiBase = cashfreeEnv === 'production' ? 'https://api.cashfree.com/pg/' : 'https://sandbox.cashfree.com/pg/';

  if (dbPath !== ':memory:') mkdirSync(dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS cashfree_orders (
      token TEXT PRIMARY KEY,
      basket TEXT NOT NULL,
      order_id TEXT NOT NULL UNIQUE,
      payment_session_id TEXT NOT NULL,
      amount INTEGER NOT NULL,
      payment_id TEXT UNIQUE,
      created_at INTEGER NOT NULL
    )
  `);
  const findOrder = db.prepare('SELECT * FROM cashfree_orders WHERE token = ?');
  const insertOrder = db.prepare(
    'INSERT INTO cashfree_orders (token, basket, order_id, payment_session_id, amount, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const captureOrder = db.prepare('UPDATE cashfree_orders SET payment_id = ? WHERE token = ? AND payment_id IS NULL');
  const creating = new Map();

  async function cashfree(path, data) {
    let response;
    try {
      response = await fetchPayment(apiBase + path, {
        method: data ? 'POST' : 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-api-version': CASHFREE_API_VERSION,
          'x-client-id': appId,
          'x-client-secret': secretKey
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: AbortSignal.timeout(12000)
      });
      if (response.ok) return await response.json();
    } catch {
      throw new HttpError(502, 'Could not reach Cashfree. Try again shortly.');
    }
    console.error('Cashfree API returned HTTP', response.status);
    throw new HttpError(502, 'Cashfree could not complete that request. Check your API keys and environment.');
  }

  function publicOrder(order, state = 'created') {
    const basket = JSON.parse(order.basket);
    return {
      orderId: order.order_id,
      paymentSessionId: order.payment_session_id,
      amount: order.amount,
      paymentId: order.payment_id,
      state: order.payment_id ? 'captured' : state,
      env: cashfreeEnv,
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
          const cfOrderId = 'joy_' + token.replace(/-/g, '').slice(0, 24);
          const customerDetails = {
            customer_id: 'cust_' + basket.customer.phone,
            customer_name: basket.customer.name,
            customer_phone: basket.customer.phone
          };
          if (basket.customer.email) customerDetails.customer_email = basket.customer.email;

          const remote = await cashfree('orders', {
            order_id: cfOrderId,
            order_amount: basket.total,
            order_currency: currency,
            customer_details: customerDetails,
            order_note: `Cup of Joy - ${basket.mode}`
          });
          if (
            typeof remote.order_id !== 'string' ||
            typeof remote.payment_session_id !== 'string' ||
            !remote.payment_session_id ||
            Math.round(Number(remote.order_amount) * 100) !== basket.total * 100 ||
            remote.order_currency !== currency
          ) {
            throw new HttpError(502, 'Cashfree could not confirm the correct order amount.');
          }
          insertOrder.run(token, basketJson, remote.order_id, remote.payment_session_id, basket.total * 100, Date.now());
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
    return (
      payment &&
      payment.cf_payment_id != null &&
      payment.payment_currency === currency &&
      Math.round(Number(payment.payment_amount) * 100) === order.amount
    );
  }

  async function verifyOrderWithCashfree(order) {
    const [remoteOrder, payments] = await Promise.all([
      cashfree('orders/' + encodeURIComponent(order.order_id)),
      cashfree('orders/' + encodeURIComponent(order.order_id) + '/payments')
    ]);
    if (!Array.isArray(payments)) {
      throw new HttpError(502, 'Cashfree could not confirm payment status.');
    }
    const succeeded = payments.find(payment => matchingPayment(payment, order) && payment.payment_status === 'SUCCESS');
    if (succeeded && remoteOrder?.order_status === 'PAID') {
      captureOrder.run(String(succeeded.cf_payment_id), order.token);
      return publicOrder(findOrder.get(order.token));
    }
    const pending = payments.some(payment => matchingPayment(payment, order) && payment.payment_status === 'PENDING');
    if (pending) return publicOrder(order, 'pending');
    return publicOrder(order, 'created');
  }

  async function paymentStatus(order, lookup) {
    if (!order) return null;
    if (!lookup || order.payment_id) return publicOrder(order);
    return verifyOrderWithCashfree(order);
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
      if (req.method === 'GET' && path === '/api/payment-config') {
        return json(res, 200, { enabled, env: cashfreeEnv });
      }
      if (req.method === 'POST' && ['/api/create-order', '/api/payment-status', '/api/verify-payment'].includes(path)) {
        if (!enabled) throw new HttpError(503, 'Set up Cashfree API keys in the server environment.');
        if (req.headers['sec-fetch-site'] === 'cross-site') throw new HttpError(403, 'Open checkout from the café website.');
        const body = await readBody(req);
        if (typeof body.token !== 'string' || !checkoutToken.test(body.token)) {
          throw new HttpError(400, 'Open a new checkout from your basket.');
        }
        if (path === '/api/create-order') return json(res, 200, await createOrder(body.token, body));
        const order = findOrder.get(body.token);
        if (path === '/api/payment-status') return json(res, 200, await paymentStatus(order, body.lookup === true));
        if (!order) throw new HttpError(404, 'This checkout could not be found.');
        if (order.payment_id) return json(res, 200, publicOrder(order));
        return json(res, 200, await verifyOrderWithCashfree(order));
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
