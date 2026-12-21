const pendingCheckoutKey = 'cup_of_joy_pending_checkout';
let paymentBusy = false;
let checkoutReady = false;
let paymentMode = null;

function setPaymentMessage(message) {
  document.getElementById('paymentMessage').textContent = message;
}

function rememberCheckout(pending) {
  localStorage.setItem(pendingCheckoutKey, JSON.stringify(pending));
}

function pendingCheckout() {
  return JSON.parse(localStorage.getItem(pendingCheckoutKey) || 'null');
}

function currentCheckout() {
  return {
    selections: appState.cart.map(line => ({ id: line.id, qty: line.qty, options: CafeCatalog.legacyOptions(line) })),
    mode: appState.orderMode,
    coupon: appState.couponCode
  };
}

async function paymentRequest(path, data) {
  const response = await fetch('/api/' + path, {
    method: data ? 'POST' : 'GET',
    headers: data ? { 'Content-Type': 'application/json' } : undefined,
    body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(25000)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Checkout is temporarily unavailable.');
  return result;
}

async function initializePayments() {
  try {
    const config = await paymentRequest('payment-config');
    checkoutReady = config.enabled;
    paymentMode = config.mode || null;
    if (!checkoutReady) {
      setPaymentMessage('Checkout is awaiting Razorpay setup.');
      return;
    }
    setPaymentMessage(paymentMode === 'live' ? 'Secure checkout via Razorpay.' : 'Razorpay Test Mode.');
    const pending = pendingCheckout();
    if (pending) {
      const order = await paymentRequest('payment-status', { token: pending.token, lookup: Boolean(pending.paymentId) });
      if (order?.state === 'captured') finishPayment(order, pending);
      if (order?.state === 'authorized') setPaymentMessage('Payment received. Capture is pending. Check again shortly.');
    }
  } catch {
    setPaymentMessage('Payment status is unavailable. Try again shortly.');
  } finally {
    updateCartUI();
  }
}

function finishPayment(order, pending) {
  if (appState.activeOrder?.paymentId !== order.paymentId) {
    appState.activeOrder = order;
    appState.joyPoints += Math.floor(order.total / 10);
    if (JSON.stringify(currentCheckout().selections) === JSON.stringify(pending.cart.selections)) {
      appState.cart = [];
      appState.couponCode = '';
      document.getElementById('couponInput').value = '';
    }
    saveState();
  }
  localStorage.removeItem(pendingCheckoutKey);
  setPaymentMessage(order.paymentMode === 'live' ? 'Payment confirmed.' : 'Test payment confirmed.');
  updateCartUI();
  updatePointsUI();
  closeCartDrawer();
  openTrackerModal();
}

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    const timer = setTimeout(fail, 12000);
    function fail() {
      clearTimeout(timer);
      script.remove();
      reject(new Error('Razorpay Checkout could not load. Try again.'));
    }
    script.onload = () => {
      clearTimeout(timer);
      if (window.Razorpay) resolve();
      else fail();
    };
    script.onerror = fail;
    document.head.appendChild(script);
  });
}

async function processCheckout() {
  if (paymentBusy || !checkoutReady || !appState.cart.length) return;
  paymentBusy = true;
  updateCartUI();
  setPaymentMessage('Preparing secure checkout…');
  let checkoutOpen = false;
  try {
    const cart = currentCheckout();
    let pending = pendingCheckout();
    if (pending) {
      const previous = await paymentRequest('payment-status', { token: pending.token, lookup: true });
      if (previous?.state === 'captured') {
        finishPayment(previous, pending);
        return;
      }
      if (previous?.state === 'authorized' || pending.paymentId) {
        setPaymentMessage('Payment confirmation is still pending. Check again shortly.');
        return;
      }
    }
    if (!pending || JSON.stringify(cart) !== JSON.stringify(pending.cart)) {
      pending = { token: crypto.randomUUID(), cart };
      rememberCheckout(pending);
    }

    const order = await paymentRequest('create-order', { token: pending.token, ...pending.cart });
    const expected = CafeCatalog.summarize(appState.cart, appState.couponCode).total * 100;
    if (order.amount !== expected) throw new Error('Your basket total has changed. Review it before paying.');
    await loadRazorpay();
    let verifying = false;
    const release = () => {
      paymentBusy = false;
      updateCartUI();
    };
    const isLive = order.paymentMode === 'live' || paymentMode === 'live';
    const checkout = new Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: 'INR',
      name: 'Cup of Joy',
      description: isLive ? 'Cafe order' : 'Cafe order · Test Mode',
      theme: { color: '#25483b' },
      handler: async response => {
        verifying = true;
        pending.paymentId = response.razorpay_payment_id;
        rememberCheckout(pending);
        setPaymentMessage(isLive ? 'Confirming your payment…' : 'Confirming your test payment…');
        try {
          const result = await paymentRequest('verify-payment', {
            token: pending.token,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });
          if (result.state === 'captured') finishPayment(result, pending);
          else setPaymentMessage('Payment received. Capture is pending. Check again shortly.');
        } catch {
          setPaymentMessage('Confirmation is pending. Use this button to check payment status again.');
        } finally {
          release();
        }
      },
      modal: {
        ondismiss: () => {
          if (verifying) return;
          release();
          setPaymentMessage('Checkout closed. Your basket is saved.');
        }
      }
    });
    checkout.on('payment.failed', () => setPaymentMessage('The payment attempt failed. Retry in Razorpay Checkout.'));
    checkout.open();
    checkoutOpen = true;
  } catch (error) {
    setPaymentMessage(error.message || 'Checkout is temporarily unavailable.');
  } finally {
    if (!checkoutOpen) {
      paymentBusy = false;
      updateCartUI();
    }
  }
}
