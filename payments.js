const pendingCheckoutKey = 'cup_of_joy_pending_checkout';
let paymentBusy = false;
let checkoutReady = false;

let paymentMessageKey = 'payDefault';

function setPaymentMessage(message, key = '') {
  paymentMessageKey = key;
  const el = document.getElementById('paymentMessage');
  if (!el) return;
  el.textContent = key && typeof CafeI18n !== 'undefined' ? CafeI18n.t(key) : message;
}

function refreshPaymentMessage() {
  if (paymentMessageKey && typeof CafeI18n !== 'undefined') {
    setPaymentMessage(CafeI18n.t(paymentMessageKey), paymentMessageKey);
  }
}

function rememberCheckout(pending) {
  localStorage.setItem(pendingCheckoutKey, JSON.stringify(pending));
}

function pendingCheckout() {
  try {
    return JSON.parse(localStorage.getItem(pendingCheckoutKey) || 'null');
  } catch {
    localStorage.removeItem(pendingCheckoutKey);
    return null;
  }
}

function currentCheckout() {
  return {
    selections: appState.cart.map(line => ({ id: line.id, qty: line.qty, options: CafeCatalog.legacyOptions(line) })),
    mode: appState.orderMode,
    coupon: appState.couponCode,
    customer: collectCustomerDetails()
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
    if (!checkoutReady) {
      setPaymentMessage('Checkout is awaiting Razorpay Test Mode setup.', 'paySetupPending');
      return;
    }
    const pending = pendingCheckout();
    if (pending) {
      const order = await paymentRequest('payment-status', { token: pending.token, lookup: Boolean(pending.paymentId) });
      if (order?.state === 'captured') finishPayment(order, pending);
      if (order?.state === 'authorized') setPaymentMessage('Payment received. Capture is pending. Check again shortly.', 'payCapturePending');
    }
  } catch {
    setPaymentMessage('Payment status is unavailable. Try again shortly.', 'payStatusUnavailable');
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
  setPaymentMessage('Test payment confirmed.', 'payConfirmed');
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
  const validation = validateCustomerForm();
  if (!validation.ok) {
    setPaymentMessage(validation.message, validation.key);
    return;
  }
  paymentBusy = true;
  updateCartUI();
  setPaymentMessage('Preparing secure checkout…', 'payPreparing');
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
        setPaymentMessage('Payment confirmation is still pending. Check again shortly.', 'payCapturePending');
        return;
      }
    }
    if (!pending || JSON.stringify(cart) !== JSON.stringify(pending.cart)) {
      pending = { token: crypto.randomUUID(), cart };
      rememberCheckout(pending);
    }

    const order = await paymentRequest('create-order', { token: pending.token, ...pending.cart });
    const expected = CafeCatalog.summarize(appState.cart, appState.couponCode, appState.orderMode).total * 100;
    if (order.amount !== expected) throw new Error(typeof CafeI18n !== 'undefined' ? CafeI18n.t('payAmountChanged') : 'Your basket total has changed. Review it before paying.');
    await loadRazorpay();
    let verifying = false;
    const release = () => {
      paymentBusy = false;
      updateCartUI();
    };
    const checkout = new Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: 'INR',
      name: 'Cup of Joy',
      description: 'Cafe order · Test Mode',
      prefill: {
        name: cart.customer.name,
        contact: '+91' + cart.customer.phone,
        email: cart.customer.email || undefined
      },
      theme: { color: '#25483b' },
      handler: async response => {
        verifying = true;
        pending.paymentId = response.razorpay_payment_id;
        rememberCheckout(pending);
        setPaymentMessage('Confirming your test payment…', 'payConfirming');
        try {
          const result = await paymentRequest('verify-payment', {
            token: pending.token,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });
          if (result.state === 'captured') finishPayment(result, pending);
          else setPaymentMessage('Payment received. Capture is pending. Check again shortly.', 'payCapturePending');
        } catch {
          setPaymentMessage('Confirmation is pending. Use this button to check payment status again.', 'payVerifyPending');
        } finally {
          release();
        }
      },
      modal: {
        ondismiss: () => {
          if (verifying) return;
          release();
          setPaymentMessage('Checkout closed. Your basket is saved.', 'payClosed');
        }
      }
    });
    checkout.on('payment.failed', () => setPaymentMessage('The payment attempt failed. Retry in Razorpay Checkout.', 'payFailed'));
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
