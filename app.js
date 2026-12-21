const { MENU_ITEMS, BAKERY_COMBOS, priceSelection, summarize, discountFor } = CafeCatalog;

class SoundFX {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playClick() {
    if (!this.enabled || !(window.AudioContext || window.webkitAudioContext)) return;
    this.initCtx();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playAddCart() {
    if (!this.enabled || !(window.AudioContext || window.webkitAudioContext)) return;
    this.initCtx();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
    osc.frequency.setValueAtTime(659.25, this.ctx.currentTime + 0.08); // E5
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  playSuccess() {
    if (!this.enabled || !(window.AudioContext || window.webkitAudioContext)) return;
    this.initCtx();
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, C
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.15, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.01, now + i * 0.08 + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.2);
    });
  }
}

const sfx = new SoundFX();

function restoreCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('cup_of_joy_cart') || '[]');
    return saved.flatMap(line => {
      try {
        const options = CafeCatalog.legacyOptions(line);
        const priced = priceSelection({ id: line.id, qty: line.qty, options });
        const cartId = typeof line.cartId === 'string' && /^[\w-]+$/.test(line.cartId) ? line.cartId : crypto.randomUUID();
        return [{ ...priced, cartId, options, customized: Boolean(line.customized) }];
      } catch {
        return [];
      }
    });
  } catch {
    return [];
  }
}

// ==========================================================================
// 3. STATE MANAGEMENT
// ==========================================================================
let appState = {
  currentCategory: 'all',
  currentFilter: 'all',
  searchQuery: '',
  orderMode: 'takeaway',
  cart: restoreCart(),
  joyPoints: Number(localStorage.getItem('cup_of_joy_points')) || 0,
  activeCustomizingItem: null,
  activeCustomization: {
    size: 'Regular',
    sweetness: '100% Regular',
    milk: 'Standard Dairy',
    temp: 'Piping Hot',
    addons: []
  },
  couponCode: '',
  activeOrder: JSON.parse(localStorage.getItem('cup_of_joy_active_order')) || null
};

// Save state to LocalStorage
function saveState() {
  localStorage.setItem('cup_of_joy_cart', JSON.stringify(appState.cart));
  localStorage.setItem('cup_of_joy_points', appState.joyPoints.toString());
  localStorage.setItem('cup_of_joy_active_order', JSON.stringify(appState.activeOrder));
}

// ==========================================================================
// 4. UI RENDER ENGINE
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initUI();
  renderMenu();
  updateCartUI();
  updatePointsUI();
  setupBrewFinder();
  initializePayments();
});

function initUI() {
  // Theme Toggle
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      sfx.playClick();
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      const icon = document.getElementById('themeIcon');
      const textSpan = themeBtn.querySelector('.btn-text-hide-mobile');
      if (icon) icon.innerText = newTheme === 'dark' ? '☀️' : '🌙';
      if (textSpan) textSpan.innerText = newTheme === 'dark' ? 'Warm Mode' : 'Dark Mode';
    });
  }

  // Sound FX Toggle
  const soundBtn = document.getElementById('soundToggleBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      sfx.enabled = !sfx.enabled;
      const icon = document.getElementById('soundIcon');
      const textSpan = soundBtn.querySelector('.btn-text-hide-mobile');
      if (icon) icon.innerText = sfx.enabled ? '🔊' : '🔇';
      if (textSpan) textSpan.innerText = sfx.enabled ? 'Sound On' : 'Mute';
      if (sfx.enabled) sfx.playClick();
    });
  }

  // Mobile Floating Cart Drawer trigger
  const mobileFloatingCart = document.getElementById('mobileFloatingCart');
  if (mobileFloatingCart) {
    mobileFloatingCart.addEventListener('click', () => {
      sfx.playClick();
      openCartDrawer();
    });
  }

  document.getElementById('orderMode').addEventListener('change', event => {
    appState.orderMode = event.target.value;
  });

  // Category Tabs
  document.querySelectorAll('.tab-btn').forEach(tab => {
    tab.addEventListener('click', (e) => {
      sfx.playClick();
      document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
      const btn = e.currentTarget;
      btn.classList.add('active');
      appState.currentCategory = btn.dataset.category;
      renderMenu();
    });
  });

  // Chip Filters
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
      sfx.playClick();
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      const btn = e.currentTarget;
      btn.classList.add('active');
      appState.currentFilter = btn.dataset.filter;
      renderMenu();
    });
  });

  // Search Input
  const searchInput = document.getElementById('menuSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      appState.searchQuery = e.target.value.toLowerCase().trim();
      renderMenu();
    });
  }

  // Cart Drawer Triggers
  document.getElementById('cartDrawerBtn').addEventListener('click', () => {
    sfx.playClick();
    openCartDrawer();
  });

  document.getElementById('closeCartBtn').addEventListener('click', () => {
    sfx.playClick();
    closeCartDrawer();
  });
  document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);
  document.getElementById('cartDrawer').addEventListener('keydown', event => {
    if (event.key === 'Escape') closeCartDrawer();
    if (event.key !== 'Tab') return;
    const controls = Array.from(event.currentTarget.querySelectorAll('button, input, select')).filter(control => !control.disabled);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // Customizer Modal Triggers
  document.getElementById('closeCustomizerBtn').addEventListener('click', () => {
    sfx.playClick();
    closeCustomizerModal();
  });

  document.getElementById('addCustomizedToCartBtn').addEventListener('click', () => {
    addCustomizedItemToCart();
  });

  // Coupon Apply
  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    applyCoupon();
  });

  // Checkout Button
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    processCheckout();
  });

  // Tracker Modal Close
  document.getElementById('closeTrackerBtn').addEventListener('click', () => {
    closeTrackerModal();
  });

  // Track Order Nav Button
  document.getElementById('trackOrderNavBtn').addEventListener('click', () => {
    sfx.playClick();
    if (appState.activeOrder) {
      openTrackerModal();
    } else {
      openCartDrawer();
      setPaymentMessage('Your payment receipt will appear here after checkout.');
    }
  });

  // Rewards & Vouchers Button in Nav
  const rewardsNavBtn = document.getElementById('rewardsNavBtn');
  if (rewardsNavBtn) {
    rewardsNavBtn.addEventListener('click', () => {
      sfx.playClick();
      openVouchersModal();
    });
  }

  // View My Vouchers in Loyalty Banner
  const viewVouchersBtn = document.getElementById('viewVouchersBtn');
  if (viewVouchersBtn) {
    viewVouchersBtn.addEventListener('click', (e) => {
      e.preventDefault();
      sfx.playClick();
      openVouchersModal();
    });
  }

  // Vouchers Modal Close Button
  const closeVouchersBtn = document.getElementById('closeVouchersBtn');
  if (closeVouchersBtn) {
    closeVouchersBtn.addEventListener('click', () => {
      closeVouchersModal();
    });
  }

  // Vouchers Modal Backdrop Click
  const vouchersModal = document.getElementById('vouchersModal');
  if (vouchersModal) {
    vouchersModal.addEventListener('click', (e) => {
      if (e.target === vouchersModal) {
        closeVouchersModal();
      }
    });
  }
}

// Render Menu Items according to Category, Search, & Filters
function renderMenu() {
  const menuContainer = document.getElementById('menuGridContainer');
  if (!menuContainer) return;

  const filteredItems = MENU_ITEMS.filter(item => {
    // Category check
    if (appState.currentCategory !== 'all' && item.category !== appState.currentCategory) {
      return false;
    }
    // Filter chip check
    if (appState.currentFilter !== 'all') {
      if (!item.tags.includes(appState.currentFilter)) return false;
    }
    // Search query check
    if (appState.searchQuery) {
      const matchName = item.name.toLowerCase().includes(appState.searchQuery);
      const matchSubtitle = item.subtitle.toLowerCase().includes(appState.searchQuery);
      const matchDesc = item.desc.toLowerCase().includes(appState.searchQuery);
      if (!matchName && !matchSubtitle && !matchDesc) return false;
    }
    return true;
  });

  if (filteredItems.length === 0) {
    menuContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
        <div style="font-size: 48px; margin-bottom: 12px;">🔍</div>
        <h3>No matching items found</h3>
        <p style="color: var(--text-secondary); margin-top: 6px;">Try adjusting your search or category filters.</p>
      </div>
    `;
    return;
  }

  menuContainer.innerHTML = filteredItems.map(item => {
    const badgesHtml = item.tags.map(tag => {
      if (tag === 'new') return `<span class="item-badge badge-special">New</span>`;
      if (tag === 'vegan') return `<span class="item-badge badge-vegan">🌱 Vegan</span>`;
      if (tag === 'spicy') return `<span class="item-badge badge-spicy">🌶️ Spicy</span>`;
      if (tag === 'special') return `<span class="item-badge badge-special">✨ Chef Special</span>`;
      return '';
    }).join('');

    return `
      <div class="menu-card">
        <div class="card-image-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <div class="card-badges">${badgesHtml}</div>
        </div>
        <div class="card-content">
          <div class="card-header-row">
            <h3 class="item-name">${item.name}</h3>
            <span class="item-price">₹${item.price}</span>
          </div>
          <div class="item-subtitle">${item.subtitle}</div>
          <p class="item-desc">${item.desc}</p>
          <div class="card-actions">
            ${item.customizable ? `
              <button class="btn-customize" onclick="openCustomizerModal('${item.id}')">
                ⚙️ Customize
              </button>
            ` : ''}
            <button class="btn-add" onclick="quickAddToCart('${item.id}')">
              <span>+ Add</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Quick Add To Cart without Customizer
function quickAddToCart(itemId, announce = true) {
  if (paymentBusy) return;
  if (announce) sfx.playAddCart();
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;

  const existingIndex = appState.cart.findIndex(c => c.id === itemId && !c.customized);
  if (existingIndex > -1) {
    appState.cart[existingIndex].qty = Math.min(99, appState.cart[existingIndex].qty + 1);
  } else {
    appState.cart.push({
      cartId: 'c_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      id: item.id,
      name: item.name,
      price: item.price,
      basePrice: item.price,
      image: item.image,
      qty: 1,
      customized: false,
      details: 'Standard Preparation'
    });
  }

  saveState();
  updateCartUI();
  if (announce) showToast(`Added <strong>${item.name}</strong> to your basket.`);
}

function setupBrewFinder() {
  const pairings = { cozy: ['t1', 's2'], iced: ['c6', 'd2'], spicy: ['t6', 's7'] };
  const pairing = document.getElementById('brewPairing');
  const choices = document.querySelectorAll('[data-brew]');
  let current = pairings.cozy;

  function showPairing() {
    const [drink, snack] = current.map(id => MENU_ITEMS.find(item => item.id === id));
    pairing.innerHTML = `
      <div class="brew-photos" aria-hidden="true">
        <img src="${drink.image}" alt="" loading="lazy">
        <img src="${snack.image}" alt="" loading="lazy">
      </div>
      <div>
        <h3>${drink.name} + ${snack.name}</h3>
        <button class="brew-add" type="button">Add both · ₹${drink.price + snack.price}</button>
      </div>
    `;
  }

  choices.forEach(button => button.addEventListener('click', () => {
    current = pairings[button.dataset.brew];
    choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    showPairing();
  }));
  pairing.addEventListener('click', event => {
    if (!event.target.closest('.brew-add') || paymentBusy) return;
    sfx.playAddCart();
    current.forEach(id => quickAddToCart(id, false));
    openCartDrawer();
    showToast('Pairing added to your basket.');
  });
  showPairing();
}

// Customizer Modal Logic
function openCustomizerModal(itemId) {
  sfx.playClick();
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;

  appState.activeCustomizingItem = item;
  
  if (item.category === 'snacks') {
    appState.activeCustomization = {
      isFood: true,
      portion: 'Standard Single',
      spice: 'Medium Tangy',
      addons: []
    };
  } else {
    appState.activeCustomization = {
      isFood: false,
      size: 'Regular',
      sweetness: '100% Regular',
      milk: 'Standard Dairy',
      temp: item.tags.includes('cold') ? 'Iced' : 'Piping Hot',
      addons: []
    };
  }

  document.getElementById('customizerTitle').innerText = `Customize ${item.name}`;
  document.getElementById('customizerSubtitle').innerText = item.subtitle;

  renderCustomizerOptions();
  updateCustomizerTotal();

  document.getElementById('customizerModal').classList.add('active');
}

function renderCustomizerOptions() {
  const container = document.getElementById('customizerOptionsBody');
  if (!container || !appState.activeCustomizingItem) return;

  const isFood = appState.activeCustomizingItem.category === 'snacks';

  if (isFood) {
    container.innerHTML = `
      <!-- Portion Option -->
      <div class="option-group">
        <div class="option-title">Select Serving Style</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.portion === 'Standard Single' ? 'active' : ''}" onclick="selectCustomOption('portion', 'Standard Single', 0)">Standard</div>
          <div class="option-pill ${appState.activeCustomization.portion === 'Loaded Double (+₹35)' ? 'active' : ''}" onclick="selectCustomOption('portion', 'Loaded Double (+₹35)', 35)">Loaded Double (+₹35)</div>
        </div>
      </div>

      <!-- Spice Level -->
      <div class="option-group">
        <div class="option-title">Spice & Sauce Level</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.spice === 'Mild Classic' ? 'active' : ''}" onclick="selectCustomOption('spice', 'Mild Classic', 0)">Mild</div>
          <div class="option-pill ${appState.activeCustomization.spice === 'Medium Tangy' ? 'active' : ''}" onclick="selectCustomOption('spice', 'Medium Tangy', 0)">Medium</div>
          <div class="option-pill ${appState.activeCustomization.spice === 'Fire Schezwan (+₹10)' ? 'active' : ''}" onclick="selectCustomOption('spice', 'Fire Schezwan (+₹10)', 10)">🔥 Schezwan (+₹10)</div>
        </div>
      </div>

      <!-- Addons -->
      <div class="option-group">
        <div class="option-title">Fast Food Upgrades & Add-ons</div>
        <label class="addon-checkbox-label">
          <span>🧀 Extra Melted Cheese Slice (+₹20)</span>
          <input type="checkbox" onchange="toggleAddon('Extra Melted Cheese Slice', 20, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Extra Melted Cheese Slice') ? 'checked' : ''}>
        </label>
        <label class="addon-checkbox-label">
          <span>🍟 Small Peri Peri Fries Side (+₹49)</span>
          <input type="checkbox" onchange="toggleAddon('Small Peri Peri Fries Side', 49, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Small Peri Peri Fries Side') ? 'checked' : ''}>
        </label>
        <label class="addon-checkbox-label">
          <span>🥫 Extra Garlic Mayo & Chutney Dip (+₹15)</span>
          <input type="checkbox" onchange="toggleAddon('Extra Garlic Mayo & Chutney Dip', 15, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Extra Garlic Mayo & Chutney Dip') ? 'checked' : ''}>
        </label>
      </div>
    `;
  } else {
    container.innerHTML = `
      <!-- Size Option -->
      <div class="option-group">
        <div class="option-title">Select Serving Size</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.size === 'Regular' ? 'active' : ''}" onclick="selectCustomOption('size', 'Regular', 0)">Regular</div>
          <div class="option-pill ${appState.activeCustomization.size === 'Medium (+₹20)' ? 'active' : ''}" onclick="selectCustomOption('size', 'Medium (+₹20)', 20)">Medium (+₹20)</div>
          <div class="option-pill ${appState.activeCustomization.size === 'Large (+₹40)' ? 'active' : ''}" onclick="selectCustomOption('size', 'Large (+₹40)', 40)">Large (+₹40)</div>
        </div>
      </div>

      <!-- Sweetness Option -->
      <div class="option-group">
        <div class="option-title">Sweetness & Sugar Level</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.sweetness === '0% No Sugar' ? 'active' : ''}" onclick="selectCustomOption('sweetness', '0% No Sugar', 0)">0% Sugar</div>
          <div class="option-pill ${appState.activeCustomization.sweetness === '50% Less Sweet' ? 'active' : ''}" onclick="selectCustomOption('sweetness', '50% Less Sweet', 0)">50% Less</div>
          <div class="option-pill ${appState.activeCustomization.sweetness === '100% Regular' ? 'active' : ''}" onclick="selectCustomOption('sweetness', '100% Regular', 0)">100% Std</div>
          <div class="option-pill ${appState.activeCustomization.sweetness === 'Organic Jaggery (+₹10)' ? 'active' : ''}" onclick="selectCustomOption('sweetness', 'Organic Jaggery (+₹10)', 10)">Jaggery (+₹10)</div>
        </div>
      </div>

      <!-- Milk Options -->
      <div class="option-group">
        <div class="option-title">Milk Choice</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.milk === 'Standard Dairy' ? 'active' : ''}" onclick="selectCustomOption('milk', 'Standard Dairy', 0)">Dairy</div>
          <div class="option-pill ${appState.activeCustomization.milk === 'Oat Milk (+₹30)' ? 'active' : ''}" onclick="selectCustomOption('milk', 'Oat Milk (+₹30)', 30)">Oat (+₹30)</div>
          <div class="option-pill ${appState.activeCustomization.milk === 'Almond Milk (+₹30)' ? 'active' : ''}" onclick="selectCustomOption('milk', 'Almond Milk (+₹30)', 30)">Almond (+₹30)</div>
        </div>
      </div>

      <!-- Addons -->
      <div class="option-group">
        <div class="option-title">Delicious Add-ons</div>
        <label class="addon-checkbox-label">
          <span>🧋 Chewy Boba Pearls (+₹40)</span>
          <input type="checkbox" onchange="toggleAddon('Chewy Boba Pearls', 40, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Chewy Boba Pearls') ? 'checked' : ''}>
        </label>
        <label class="addon-checkbox-label">
          <span>☕ Extra Espresso Shot (+₹35)</span>
          <input type="checkbox" onchange="toggleAddon('Extra Espresso Shot', 35, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Extra Espresso Shot') ? 'checked' : ''}>
        </label>
        <label class="addon-checkbox-label">
          <span>🍨 Whipped Cream Topping (+₹25)</span>
          <input type="checkbox" onchange="toggleAddon('Whipped Cream Topping', 25, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Whipped Cream Topping') ? 'checked' : ''}>
        </label>
      </div>
    `;
  }
}

function selectCustomOption(key, val, extraPrice) {
  sfx.playClick();
  appState.activeCustomization[key] = val;
  renderCustomizerOptions();
  updateCustomizerTotal();
}

function toggleAddon(addonName, price, isChecked) {
  sfx.playClick();
  if (isChecked) {
    appState.activeCustomization.addons.push({ name: addonName, price });
  } else {
    appState.activeCustomization.addons = appState.activeCustomization.addons.filter(a => a.name !== addonName);
  }
  updateCustomizerTotal();
}

function updateCustomizerTotal() {
  if (!appState.activeCustomizingItem) return;
  const line = priceSelection({ id: appState.activeCustomizingItem.id, qty: 1, options: selectedOptions() });
  document.getElementById('customizerTotalPrice').innerText = `₹${line.price}`;
}

function selectedOptions() {
  const { isFood, portion, spice, size, sweetness, milk, addons } = appState.activeCustomization;
  return { ...(isFood ? { portion, spice } : { size, sweetness, milk }), addons: addons.map(addon => addon.name) };
}

function addCustomizedItemToCart() {
  const item = appState.activeCustomizingItem;
  if (!item || paymentBusy) return;
  sfx.playAddCart();
  const options = selectedOptions();
  const line = priceSelection({ id: item.id, qty: 1, options });
  appState.cart.push({ ...line, options, customized: true, cartId: 'c_' + crypto.randomUUID() });
  saveState();
  updateCartUI();
  closeCustomizerModal();
  showToast(`Added custom <strong>${item.name}</strong> to your basket.`);
}

function closeCustomizerModal() {
  document.getElementById('customizerModal').classList.remove('active');
}

// Cart Drawer Updates & Management
function openCartDrawer() {
  document.getElementById('cartDrawer').classList.add('active');
  document.getElementById('cartBackdrop').hidden = false;
  document.getElementById('closeCartBtn').focus();
}

function closeCartDrawer() {
  if (!document.getElementById('cartDrawer').classList.contains('active')) return;
  document.getElementById('cartDrawer').classList.remove('active');
  document.getElementById('cartBackdrop').hidden = true;
  document.getElementById('cartDrawerBtn').focus();
}

function updateCartUI() {
  const totalCount = appState.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadgeCount').innerText = totalCount;

  const cartList = document.getElementById('cartItemsList');
  if (!cartList) return;

  if (appState.cart.length === 0) {
    cartList.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--text-secondary);">
        <div style="font-size: 48px; margin-bottom: 12px;">☕</div>
        <p style="font-weight: 700;">Your order basket is empty</p>
        <p style="font-size: 13px; margin-top: 4px;">Explore our menu & add your favorite chai, coffee or snacks!</p>
      </div>
    `;
    document.getElementById('cartSubtotal').innerText = '₹0';
    document.getElementById('cartTaxes').innerText = '₹0';
    document.getElementById('cartDiscount').innerText = '-₹0';
    document.getElementById('cartGrandTotal').innerText = '₹0';
    document.getElementById('checkoutBtn').disabled = true;
    return;
  }

  document.getElementById('checkoutBtn').disabled = paymentBusy || !checkoutReady;
  document.getElementById('orderMode').disabled = paymentBusy;

  cartList.innerHTML = appState.cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-options">${item.details}</div>
        <div style="font-weight: 800; color: var(--color-brand-primary); margin-top: 4px;">₹${item.price * item.qty}</div>
      </div>
      <div class="cart-qty-ctrl">
        <button class="qty-btn" onclick="updateCartQty('${item.cartId}', -1)" title="Decrease quantity" aria-label="Decrease quantity">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="updateCartQty('${item.cartId}', 1)" title="Increase quantity" aria-label="Increase quantity">+</button>
      </div>
    </div>
  `).join('');

  const { subtotal, taxes, discount, total: grandTotal } = summarize(appState.cart, appState.couponCode);
  document.getElementById('cartSubtotal').innerText = `₹${subtotal}`;
  document.getElementById('cartTaxes').innerText = `₹${taxes}`;
  document.getElementById('cartDiscount').innerText = `-₹${discount}`;
  document.getElementById('cartGrandTotal').innerText = `₹${grandTotal}`;

  // Points gain estimate
  const pointsEarned = Math.floor(grandTotal / 10);
  document.getElementById('pointsGainPreview').innerText = `🎁 Earn +${pointsEarned} Joy Points on this order`;
}

function updateCartQty(cartId, change) {
  if (paymentBusy) return;
  sfx.playClick();
  const index = appState.cart.findIndex(i => i.cartId === cartId);
  if (index > -1) {
    appState.cart[index].qty = Math.min(99, appState.cart[index].qty + change);
    if (appState.cart[index].qty <= 0) {
      appState.cart.splice(index, 1);
    }
  }
  saveState();
  updateCartUI();
}

function applyCoupon() {
  if (paymentBusy) return;
  const code = document.getElementById('couponInput').value.trim().toUpperCase();
  const subtotal = appState.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  if (!discountFor(code, subtotal)) {
    showToast('This code is invalid or your basket total is below its minimum.');
    return;
  }
  appState.couponCode = code;
  showToast(`Voucher <strong>${code}</strong> applied.`);
  updateCartUI();
}

// Points UI
function updatePointsUI() {
  const pointsEl = document.getElementById('navJoyPoints');
  if (pointsEl) pointsEl.innerText = `Vouchers (${appState.joyPoints} pts)`;
  const heroPointsEl = document.getElementById('heroJoyPoints');
  if (heroPointsEl) heroPointsEl.innerText = appState.joyPoints;
  const voucherModalPoints = document.getElementById('voucherModalPoints');
  if (voucherModalPoints) voucherModalPoints.innerText = appState.joyPoints;
}

function openTrackerModal() {
  const order = appState.activeOrder;
  document.getElementById('trackerOrderId').textContent = order.paymentId ? 'Payment receipt' : 'Previous demo order';
  document.getElementById('trackerOrderMode').textContent = order.mode === 'dine-in' ? 'Dine in' : 'Takeaway';
  document.getElementById('trackerStatusDesc').textContent = order.paymentId
    ? `${order.paymentMode === 'live' ? 'Payment confirmed' : 'Test payment confirmed'} · ₹${order.total}`
    : 'This order was created in the original checkout demo.';
  document.getElementById('receiptPaymentId').textContent = order.paymentId || order.id;
  document.getElementById('trackerModal').classList.add('active');
}

function closeTrackerModal() {
  document.getElementById('trackerModal').classList.remove('active');
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>☕</span> <div>${message}</div>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ==========================================================================
// 5. BAKERY COMBOS & VOUCHERS MODAL ENGINE
// ==========================================================================


const DISCOUNT_COUPONS = [
  {
    code: 'BAKERY50',
    title: 'Bakery Voucher',
    desc: 'Save ₹45 on a basket subtotal of ₹99 or more.',
    discount: '₹45 OFF',
    minOrder: 'Min. Order ₹99'
  },
  {
    code: 'JOY40',
    title: 'Flat ₹40 OFF Combo Card',
    desc: 'Save ₹40 on a basket subtotal of ₹120 or more.',
    discount: 'FLAT ₹40 OFF',
    minOrder: 'Min. Order ₹120'
  },
  {
    code: 'FREECOOKIE',
    title: 'Cookie Treat Voucher',
    desc: 'Save ₹35 on a basket subtotal of ₹59 or more.',
    discount: '₹35 OFF',
    minOrder: 'Min. Order ₹59'
  },
  {
    code: 'CHAI10',
    title: '10% Welcome Discount',
    desc: 'Enjoy 10% instant discount on your entire order basket with no minimum order value.',
    discount: '10% OFF',
    minOrder: 'No Minimum'
  }
];

function openVouchersModal() {
  sfx.playClick();
  const modal = document.getElementById('vouchersModal');
  if (!modal) return;

  updatePointsUI();
  renderVouchersModal();
  modal.classList.add('active');
  document.getElementById('closeVouchersBtn').focus();
}

function closeVouchersModal() {
  sfx.playClick();
  const modal = document.getElementById('vouchersModal');
  if (modal) modal.classList.remove('active');
  if (document.getElementById('cartDrawer').classList.contains('active')) {
    document.getElementById('closeCartBtn').focus();
  }
}

function switchVoucherTab(tab) {
  sfx.playClick();
  const combosBtn = document.getElementById('vTabCombos');
  const couponsBtn = document.getElementById('vTabCoupons');
  const combosPane = document.getElementById('vouchersCombosPane');
  const couponsPane = document.getElementById('vouchersCouponsPane');

  if (tab === 'combos') {
    combosBtn.classList.add('active');
    couponsBtn.classList.remove('active');
    combosPane.style.display = 'flex';
    couponsPane.style.display = 'none';
  } else {
    couponsBtn.classList.add('active');
    combosBtn.classList.remove('active');
    combosPane.style.display = 'none';
    couponsPane.style.display = 'flex';
  }
}

function renderVouchersModal() {
  const combosPane = document.getElementById('vouchersCombosPane');
  const couponsPane = document.getElementById('vouchersCouponsPane');
  if (!combosPane || !couponsPane) return;

  // Render Combos
  combosPane.innerHTML = BAKERY_COMBOS.map(combo => `
    <div class="combo-card">
      <img src="${combo.image}" alt="${combo.name}" class="combo-img" loading="lazy">
      <div class="combo-details">
        <span class="combo-badge">${combo.badge}</span>
        <div class="combo-title">${combo.name}</div>
        <div class="combo-desc">${combo.items}</div>
        <div class="combo-price-row">
          <span class="combo-deal-price">₹${combo.dealPrice}</span>
          <span class="combo-original-price">₹${combo.originalPrice}</span>
          <span class="combo-save-tag">${combo.savePercent}</span>
        </div>
      </div>
      <button class="btn-add-combo" onclick="addComboToCart('${combo.id}')">
        + Add Combo
      </button>
    </div>
  `).join('');

  // Render Coupons
  couponsPane.innerHTML = DISCOUNT_COUPONS.map(coupon => `
    <div class="coupon-ticket">
      <div>
        <div style="font-weight: 800; font-size: 15px; color: var(--text-main);">${coupon.title}</div>
        <div style="font-size: 12px; color: var(--text-secondary); margin: 3px 0 6px;">${coupon.desc}</div>
        <span class="coupon-code-badge">${coupon.code}</span>
        <span style="font-size: 11px; color: var(--text-muted); margin-left: 8px;">${coupon.minOrder}</span>
      </div>
      <button class="btn-apply-ticket" onclick="claimVoucher('${coupon.code}')">
        Apply Card
      </button>
    </div>
  `).join('');
}

function addComboToCart(comboId) {
  if (paymentBusy) return;
  sfx.playSuccess();
  const combo = BAKERY_COMBOS.find(c => c.id === comboId);
  if (!combo) return;

  appState.cart.push({
    cartId: 'combo_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
    id: combo.id,
    name: combo.name,
    price: combo.dealPrice,
    basePrice: combo.dealPrice,
    image: combo.image,
    qty: 1,
    customized: true,
    details: `Bakery Special • ${combo.items}`
  });

  saveState();
  updateCartUI();
  closeVouchersModal();
  openCartDrawer();
  showToast(`🎉 Added <strong>${combo.name}</strong> to your basket at ₹${combo.dealPrice}!`);
}

function claimVoucher(code) {
  sfx.playSuccess();
  const couponInput = document.getElementById('couponInput');
  if (couponInput) {
    couponInput.value = code;
  }
  closeVouchersModal();
  openCartDrawer();
  applyCoupon();
}

// Global window exposure for inline handlers
window.openVouchersModal = openVouchersModal;
window.closeVouchersModal = closeVouchersModal;
window.switchVoucherTab = switchVoucherTab;
window.addComboToCart = addComboToCart;
window.claimVoucher = claimVoucher;


