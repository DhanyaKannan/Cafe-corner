const pendingCheckoutKey = 'cup_of_joy_pending_checkout';
let paymentBusy = false;
let checkoutReady = false;
let cashfreeEnv = 'sandbox';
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

function handleOrderState(order, pending) {
  if (order?.state === 'captured') {
    finishPayment(order, pending);
    return true;
  }
  if (order?.state === 'pending') {
    setPaymentMessage('Payment received. Confirmation is pending. Check again shortly.', 'payCapturePending');
    return true;
  }
  return false;
}

async function initializePayments() {
  try {
    const config = await paymentRequest('payment-config');
    checkoutReady = config.enabled;
    cashfreeEnv = config.env === 'production' ? 'production' : 'sandbox';
    if (!checkoutReady) {
      setPaymentMessage('Checkout is awaiting Cashfree setup.', 'paySetupPending');
      return;
    }
    const pending = pendingCheckout();
    if (pending) {
      const order = await paymentRequest('payment-status', { token: pending.token, lookup: Boolean(pending.attempted) });
      handleOrderState(order, pending);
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
  setPaymentMessage('Payment confirmed.', 'payConfirmed');
  updateCartUI();
  updatePointsUI();
  closeCartDrawer();
  openTrackerModal();
}

function loadCashfree() {
  if (typeof window.Cashfree === 'function') return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    const timer = setTimeout(fail, 12000);
    function fail() {
      clearTimeout(timer);
      script.remove();
      reject(new Error('Cashfree Checkout could not load. Try again.'));
    }
    script.onload = () => {
      clearTimeout(timer);
      if (typeof window.Cashfree === 'function') resolve();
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
  try {
    const cart = currentCheckout();
    let pending = pendingCheckout();
    if (pending) {
      const previous = await paymentRequest('payment-status', { token: pending.token, lookup: true });
      if (handleOrderState(previous, pending)) return;
    }
    if (!pending || JSON.stringify(cart) !== JSON.stringify(pending.cart)) {
      pending = { token: crypto.randomUUID(), cart };
      rememberCheckout(pending);
    }

    const order = await paymentRequest('create-order', { token: pending.token, ...pending.cart });
    const expected = CafeCatalog.summarize(appState.cart, appState.couponCode, appState.orderMode).total * 100;
    if (order.amount !== expected) {
      throw new Error(typeof CafeI18n !== 'undefined' ? CafeI18n.t('payAmountChanged') : 'Your basket total has changed. Review it before paying.');
    }

    await loadCashfree();
    const cashfree = window.Cashfree({ mode: order.env === 'production' ? 'production' : cashfreeEnv });
    pending.attempted = true;
    rememberCheckout(pending);

    const result = await cashfree.checkout({
      paymentSessionId: order.paymentSessionId,
      redirectTarget: '_modal'
    });

    if (result?.redirect) {
      setPaymentMessage('Confirming your payment…', 'payConfirming');
      return;
    }

    if (result?.paymentDetails) {
      setPaymentMessage('Confirming your payment…', 'payConfirming');
      const verified = await paymentRequest('verify-payment', { token: pending.token });
      if (!handleOrderState(verified, pending)) {
        setPaymentMessage('The payment attempt failed. Please try again.', 'payFailed');
      }
      return;
    }

    // User closed the modal or payment encountered an error; check server gracefully without masking close message if offline
    try {
      const check = await paymentRequest('payment-status', { token: pending.token, lookup: true });
      if (handleOrderState(check, pending)) return;
    } catch {
      // Fall through to safe closed message
    }
    setPaymentMessage('Checkout closed. Your basket is saved.', 'payClosed');
  } catch (error) {
    setPaymentMessage(error.message || 'Checkout is temporarily unavailable.');
  } finally {
    paymentBusy = false;
    updateCartUI();
  }
}
