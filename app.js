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
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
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

let refreshBrewPairing = null;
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
    addons: []
  },
  couponCode: '',
  activeOrder: (() => {
    try {
      return JSON.parse(localStorage.getItem('cup_of_joy_active_order')) || null;
    } catch {
      return null;
    }
  })()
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
  CafeI18n.applyStaticDOM();
  initUI();
  setupLanguageSwitcher();
  syncToggleLabels();
  setupCustomerForm();
  renderMenu();
  updateCartUI();
  updatePointsUI();
  setupBrewFinder();
  initializePayments();
});

function syncToggleLabels() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');
  if (themeIcon) themeIcon.innerText = isDark ? '☀️' : '🌙';
  if (themeLabel) themeLabel.innerText = isDark ? CafeI18n.t('navWarmMode') : CafeI18n.t('navDarkMode');

  const soundIcon = document.getElementById('soundIcon');
  const soundLabel = document.getElementById('soundLabel');
  if (soundIcon) soundIcon.innerText = sfx.enabled ? '🔊' : '🔇';
  if (soundLabel) soundLabel.innerText = sfx.enabled ? CafeI18n.t('navSoundOn') : CafeI18n.t('navSoundOff');
}

function setupLanguageSwitcher() {
  const toggleBtn = document.getElementById('langToggleBtn');
  const menu = document.getElementById('langMenu');
  const list = document.getElementById('langMenuList');
  const backdrop = document.getElementById('langBackdrop');
  if (!toggleBtn || !menu || !list || !backdrop) return;

  list.innerHTML = CafeI18n.LANGUAGES.map(lang => `
    <button type="button" class="lang-option" role="menuitemradio" data-lang="${lang.code}" aria-checked="${lang.code === CafeI18n.getLang()}">
      <span class="lang-seal" aria-hidden="true">${lang.seal}</span>
      <span class="lang-meta">
        <div class="lang-name">${lang.name}</div>
        <div class="lang-tagline">${lang.tagline}</div>
      </span>
      <span class="lang-check" aria-hidden="true">✓</span>
    </button>
  `).join('');

  const positionMenu = () => {
    if (window.innerWidth <= 480) {
      menu.style.top = '';
      menu.style.right = '';
      return;
    }
    const rect = toggleBtn.getBoundingClientRect();
    menu.style.top = `${Math.round(rect.bottom + 10)}px`;
    const menuWidth = Math.min(268, window.innerWidth - 24);
    const preferredRight = Math.round(window.innerWidth - rect.right);
    menu.style.right = `${Math.max(12, Math.min(preferredRight, window.innerWidth - menuWidth - 12))}px`;
  };

  const closeMenu = () => {
    menu.hidden = true;
    backdrop.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  const openMenu = () => {
    positionMenu();
    menu.hidden = false;
    backdrop.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
  };

  window.addEventListener('resize', () => {
    if (!menu.hidden) positionMenu();
  });

  toggleBtn.addEventListener('click', event => {
    event.stopPropagation();
    sfx.playClick();
    if (menu.hidden) openMenu();
    else closeMenu();
  });

  backdrop.addEventListener('click', closeMenu);

  document.addEventListener('click', event => {
    if (!menu.hidden && !event.target.closest('#langSwitcher') && !event.target.closest('#langMenu')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  list.addEventListener('click', event => {
    const option = event.target.closest('.lang-option');
    if (!option) return;
    const code = option.dataset.lang;
    closeMenu();
    if (code === CafeI18n.getLang()) return;
    sfx.playClick();
    CafeI18n.setLang(code);
    document.body.classList.remove('lang-fading');
    void document.body.offsetWidth;
    document.body.classList.add('lang-fading');
    syncToggleLabels();
    renderMenu();
    if (refreshBrewPairing) refreshBrewPairing();
    updateCartUI();
    updatePointsUI();
    refreshPaymentMessage();
    if (document.getElementById('customizerModal').classList.contains('active') && appState.activeCustomizingItem) {
      document.getElementById('customizerTitle').innerText = CafeI18n.t('customizerTitle', { name: CafeI18n.itemName(appState.activeCustomizingItem) });
      renderCustomizerOptions();
    }
    if (document.getElementById('vouchersModal').classList.contains('active')) {
      renderVouchersModal();
    }
    if (document.getElementById('trackerModal').classList.contains('active') && appState.activeOrder) {
      openTrackerModal();
    }
    showToast(CafeI18n.t('langToast'));
  });
}

function initUI() {
  // Theme Toggle
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      sfx.playClick();
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      syncToggleLabels();
    });
  }

  // Sound FX Toggle
  const soundBtn = document.getElementById('soundToggleBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      sfx.enabled = !sfx.enabled;
      syncToggleLabels();
      if (sfx.enabled) sfx.playClick();
    });
  }

  document.getElementById('orderMode').addEventListener('change', event => {
    appState.orderMode = event.target.value;
    syncOrderModeFields();
    updateCartUI();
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
    const controls = Array.from(event.currentTarget.querySelectorAll('button, input, select, textarea')).filter(control => !control.disabled && control.offsetParent !== null);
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
      setPaymentMessage('Your payment receipt will appear here after checkout.', 'payReceiptHint');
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

  // Smooth scrolling for in-page navigation links & buttons
  setupSmoothScroll();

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

  // Backdrop click & Escape key close for Customizer, Tracker, and Vouchers modals
  ['customizerModal', 'trackerModal'].forEach(id => {
    const modal = document.getElementById(id);
    if (modal) {
      modal.addEventListener('click', e => {
        if (e.target === modal) modal.classList.remove('active');
      });
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (document.getElementById('vouchersModal')?.classList.contains('active')) closeVouchersModal();
    else if (document.getElementById('customizerModal')?.classList.contains('active')) closeCustomizerModal();
    else if (document.getElementById('trackerModal')?.classList.contains('active')) closeTrackerModal();
  });
}

// Render Menu Items according to Category, Search, & Filters
function setupSmoothScroll() {
  let activeScrollFrame = null;

  const cancelScroll = () => {
    if (activeScrollFrame !== null) {
      cancelAnimationFrame(activeScrollFrame);
      activeScrollFrame = null;
    }
  };

  window.addEventListener('wheel', cancelScroll, { passive: true });
  window.addEventListener('touchstart', cancelScroll, { passive: true });

  const smoothScrollTo = (targetY, duration = 600) => {
    cancelScroll();
    const startY = window.scrollY;
    const distance = Math.max(0, targetY) - startY;
    if (Math.abs(distance) < 2) return;
    const startTime = performance.now();
    const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const step = now => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo({ top: startY + distance * easeInOutCubic(progress), behavior: 'instant' });
      if (progress < 1) {
        activeScrollFrame = requestAnimationFrame(step);
      } else {
        activeScrollFrame = null;
      }
    };

    activeScrollFrame = requestAnimationFrame(step);
  };

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const hash = link.getAttribute('href');
      if (!hash) return;
      if (hash === '#') {
        event.preventDefault();
        sfx.playClick();
        smoothScrollTo(0, 550);
        if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
        return;
      }
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      sfx.playClick();
      const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
      const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      smoothScrollTo(targetY, 620);
      if (history.replaceState) history.replaceState(null, '', hash);
    });
  });
}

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
      const matchLocalName = CafeI18n.itemName(item).toLowerCase().includes(appState.searchQuery);
      const matchSubtitle = item.subtitle.toLowerCase().includes(appState.searchQuery);
      const matchDesc = item.desc.toLowerCase().includes(appState.searchQuery);
      const matchLocalDesc = CafeI18n.itemDesc(item).toLowerCase().includes(appState.searchQuery);
      if (!matchName && !matchLocalName && !matchSubtitle && !matchDesc && !matchLocalDesc) return false;
    }
    return true;
  });

  if (filteredItems.length === 0) {
    menuContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
        <div style="font-size: 48px; margin-bottom: 12px;">🔍</div>
        <h3>${CafeI18n.t('noItemsTitle')}</h3>
        <p style="color: var(--text-secondary); margin-top: 6px;">${CafeI18n.t('noItemsDesc')}</p>
      </div>
    `;
    return;
  }

  menuContainer.innerHTML = filteredItems.map(item => {
    const badgesHtml = item.tags.map(tag => {
      if (tag === 'new') return `<span class="item-badge badge-special">${CafeI18n.badgeLabel(tag)}</span>`;
      if (tag === 'vegan') return `<span class="item-badge badge-vegan">${CafeI18n.badgeLabel(tag)}</span>`;
      if (tag === 'spicy') return `<span class="item-badge badge-spicy">${CafeI18n.badgeLabel(tag)}</span>`;
      if (tag === 'special') return `<span class="item-badge badge-special">${CafeI18n.badgeLabel(tag)}</span>`;
      return '';
    }).join('');
    const displayName = CafeI18n.itemName(item);
    const displaySubtitle = CafeI18n.itemSubtitle(item);
    const displayDesc = CafeI18n.itemDesc(item);

    return `
      <div class="menu-card">
        <div class="card-image-wrap">
          <img src="${item.image}" alt="${displayName}" loading="lazy">
          <div class="card-badges">${badgesHtml}</div>
        </div>
        <div class="card-content">
          <div class="card-header-row">
            <h3 class="item-name">${displayName}</h3>
            <span class="item-price">₹${item.price}</span>
          </div>
          <div class="item-subtitle">${displaySubtitle}</div>
          <p class="item-desc">${displayDesc}</p>
          <div class="card-actions">
            ${item.customizable ? `
              <button class="btn-customize" onclick="openCustomizerModal('${item.id}')">
                ${CafeI18n.t('btnCustomize')}
              </button>
            ` : ''}
            <button class="btn-add" onclick="quickAddToCart('${item.id}')">
              <span>${CafeI18n.t('btnAdd')}</span>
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
      cartId: 'c_' + crypto.randomUUID(),
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      qty: 1,
      customized: false,
      details: 'Standard Preparation'
    });
  }

  saveState();
  updateCartUI();
  if (announce) showToast(CafeI18n.t('toastAdded', { name: CafeI18n.itemName(item) }));
}

function setupBrewFinder() {
  const pairings = { cozy: ['t1', 's2'], iced: ['c6', 'd2'], spicy: ['t6', 's7'] };
  const pairing = document.getElementById('brewPairing');
  const choices = document.querySelectorAll('[data-brew]');
  let current = pairings.cozy;

  function showPairing() {
    const [drink, snack] = current.map(id => MENU_ITEMS.find(item => item.id === id));
    pairing.classList.remove('is-switching');
    void pairing.offsetWidth;
    pairing.innerHTML = `
      <div class="brew-photos" aria-hidden="true">
        <img src="${drink.image}" alt="" loading="lazy">
        <img src="${snack.image}" alt="" loading="lazy">
      </div>
      <div>
        <h3>${CafeI18n.itemName(drink)} + ${CafeI18n.itemName(snack)}</h3>
        <button class="brew-add" type="button">${CafeI18n.t('brewAddBoth', { price: drink.price + snack.price })}</button>
      </div>
    `;
    pairing.classList.add('is-switching');
  }

  refreshBrewPairing = showPairing;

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
    showToast(CafeI18n.t('brewAddedToast'));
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
      addons: []
    };
  }

  document.getElementById('customizerTitle').innerText = CafeI18n.t('customizerTitle', { name: CafeI18n.itemName(item) });
  document.getElementById('customizerSubtitle').innerText = CafeI18n.itemSubtitle(item);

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
        <div class="option-title">${CafeI18n.t('optServingStyle')}</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.portion === 'Standard Single' ? 'active' : ''}" onclick="selectCustomOption('portion', 'Standard Single')">${CafeI18n.optionLabel('Standard')}</div>
          <div class="option-pill ${appState.activeCustomization.portion === 'Loaded Double (+₹35)' ? 'active' : ''}" onclick="selectCustomOption('portion', 'Loaded Double (+₹35)')">${CafeI18n.optionLabel('Loaded Double (+₹35)')}</div>
        </div>
      </div>

      <!-- Spice Level -->
      <div class="option-group">
        <div class="option-title">${CafeI18n.t('optSpiceLevel')}</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.spice === 'Mild Classic' ? 'active' : ''}" onclick="selectCustomOption('spice', 'Mild Classic')">${CafeI18n.optionLabel('Mild')}</div>
          <div class="option-pill ${appState.activeCustomization.spice === 'Medium Tangy' ? 'active' : ''}" onclick="selectCustomOption('spice', 'Medium Tangy')">${CafeI18n.optionLabel('Medium')}</div>
          <div class="option-pill ${appState.activeCustomization.spice === 'Fire Schezwan (+₹10)' ? 'active' : ''}" onclick="selectCustomOption('spice', 'Fire Schezwan (+₹10)')">${CafeI18n.optionLabel('🔥 Schezwan (+₹10)')}</div>
        </div>
      </div>

      <!-- Addons -->
      <div class="option-group">
        <div class="option-title">${CafeI18n.t('optFoodAddons')}</div>
        <label class="addon-checkbox-label">
          <span>${CafeI18n.optionLabel('🧀 Extra Melted Cheese Slice (+₹20)')}</span>
          <input type="checkbox" onchange="toggleAddon('Extra Melted Cheese Slice', 20, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Extra Melted Cheese Slice') ? 'checked' : ''}>
        </label>
        <label class="addon-checkbox-label">
          <span>${CafeI18n.optionLabel('🍟 Small Peri Peri Fries Side (+₹49)')}</span>
          <input type="checkbox" onchange="toggleAddon('Small Peri Peri Fries Side', 49, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Small Peri Peri Fries Side') ? 'checked' : ''}>
        </label>
        <label class="addon-checkbox-label">
          <span>${CafeI18n.optionLabel('🥫 Extra Garlic Mayo & Chutney Dip (+₹15)')}</span>
          <input type="checkbox" onchange="toggleAddon('Extra Garlic Mayo & Chutney Dip', 15, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Extra Garlic Mayo & Chutney Dip') ? 'checked' : ''}>
        </label>
      </div>
    `;
  } else {
    container.innerHTML = `
      <!-- Size Option -->
      <div class="option-group">
        <div class="option-title">${CafeI18n.t('optServingSize')}</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.size === 'Regular' ? 'active' : ''}" onclick="selectCustomOption('size', 'Regular')">${CafeI18n.optionLabel('Regular')}</div>
          <div class="option-pill ${appState.activeCustomization.size === 'Medium (+₹20)' ? 'active' : ''}" onclick="selectCustomOption('size', 'Medium (+₹20)')">${CafeI18n.optionLabel('Medium (+₹20)')}</div>
          <div class="option-pill ${appState.activeCustomization.size === 'Large (+₹40)' ? 'active' : ''}" onclick="selectCustomOption('size', 'Large (+₹40)')">${CafeI18n.optionLabel('Large (+₹40)')}</div>
        </div>
      </div>

      <!-- Sweetness Option -->
      <div class="option-group">
        <div class="option-title">${CafeI18n.t('optSweetness')}</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.sweetness === '0% No Sugar' ? 'active' : ''}" onclick="selectCustomOption('sweetness', '0% No Sugar')">${CafeI18n.optionLabel('0% Sugar')}</div>
          <div class="option-pill ${appState.activeCustomization.sweetness === '50% Less Sweet' ? 'active' : ''}" onclick="selectCustomOption('sweetness', '50% Less Sweet')">${CafeI18n.optionLabel('50% Less')}</div>
          <div class="option-pill ${appState.activeCustomization.sweetness === '100% Regular' ? 'active' : ''}" onclick="selectCustomOption('sweetness', '100% Regular')">${CafeI18n.optionLabel('100% Std')}</div>
          <div class="option-pill ${appState.activeCustomization.sweetness === 'Organic Jaggery (+₹10)' ? 'active' : ''}" onclick="selectCustomOption('sweetness', 'Organic Jaggery (+₹10)')">${CafeI18n.optionLabel('Jaggery (+₹10)')}</div>
        </div>
      </div>

      <!-- Milk Options -->
      <div class="option-group">
        <div class="option-title">${CafeI18n.t('optMilk')}</div>
        <div class="options-flex">
          <div class="option-pill ${appState.activeCustomization.milk === 'Standard Dairy' ? 'active' : ''}" onclick="selectCustomOption('milk', 'Standard Dairy')">${CafeI18n.optionLabel('Dairy')}</div>
          <div class="option-pill ${appState.activeCustomization.milk === 'Oat Milk (+₹30)' ? 'active' : ''}" onclick="selectCustomOption('milk', 'Oat Milk (+₹30)')">${CafeI18n.optionLabel('Oat (+₹30)')}</div>
          <div class="option-pill ${appState.activeCustomization.milk === 'Almond Milk (+₹30)' ? 'active' : ''}" onclick="selectCustomOption('milk', 'Almond Milk (+₹30)')">${CafeI18n.optionLabel('Almond (+₹30)')}</div>
        </div>
      </div>

      <!-- Addons -->
      <div class="option-group">
        <div class="option-title">${CafeI18n.t('optDrinkAddons')}</div>
        <label class="addon-checkbox-label">
          <span>${CafeI18n.optionLabel('🧋 Chewy Boba Pearls (+₹40)')}</span>
          <input type="checkbox" onchange="toggleAddon('Chewy Boba Pearls', 40, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Chewy Boba Pearls') ? 'checked' : ''}>
        </label>
        <label class="addon-checkbox-label">
          <span>${CafeI18n.optionLabel('☕ Extra Espresso Shot (+₹35)')}</span>
          <input type="checkbox" onchange="toggleAddon('Extra Espresso Shot', 35, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Extra Espresso Shot') ? 'checked' : ''}>
        </label>
        <label class="addon-checkbox-label">
          <span>${CafeI18n.optionLabel('🍨 Whipped Cream Topping (+₹25)')}</span>
          <input type="checkbox" onchange="toggleAddon('Whipped Cream Topping', 25, this.checked)" ${appState.activeCustomization.addons.some(a => a.name === 'Whipped Cream Topping') ? 'checked' : ''}>
        </label>
      </div>
    `;
  }
}

function selectCustomOption(key, val) {
  sfx.playClick();
  appState.activeCustomization[key] = val;
  renderCustomizerOptions();
  updateCustomizerTotal();
}

function toggleAddon(addonName, price, isChecked) {
  sfx.playClick();
  if (isChecked) {
    if (!appState.activeCustomization.addons.some(a => a.name === addonName)) {
      appState.activeCustomization.addons.push({ name: addonName, price });
    }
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
  showToast(CafeI18n.t('toastAddedCustom', { name: CafeI18n.itemName(item) }));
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
        <p style="font-weight: 700;">${CafeI18n.t('cartEmptyTitle')}</p>
        <p style="font-size: 13px; margin-top: 4px;">${CafeI18n.t('cartEmptyDesc')}</p>
      </div>
    `;
    document.getElementById('cartSubtotal').innerText = '₹0';
    document.getElementById('cartTaxes').innerText = '₹0';
    const feeRowEmpty = document.getElementById('deliveryFeeRow');
    if (feeRowEmpty) feeRowEmpty.hidden = true;
    document.getElementById('cartDiscount').innerText = '-₹0';
    document.getElementById('cartGrandTotal').innerText = '₹0';
    document.getElementById('pointsGainPreview').innerText = CafeI18n.t('pointsPreview', { pts: 0 });
    document.getElementById('checkoutBtn').disabled = true;
    document.getElementById('orderMode').disabled = false;
    setCustomerFieldsDisabled(false);
    return;
  }

  document.getElementById('checkoutBtn').disabled = paymentBusy || !checkoutReady;
  document.getElementById('orderMode').disabled = paymentBusy;
  setCustomerFieldsDisabled(paymentBusy);

  cartList.innerHTML = appState.cart.map(item => {
    const catalogItem = MENU_ITEMS.find(entry => entry.id === item.id);
    const catalogCombo = BAKERY_COMBOS.find(entry => entry.id === item.id);
    const displayTitle = catalogItem
      ? CafeI18n.itemName(catalogItem)
      : (catalogCombo ? CafeI18n.comboText(catalogCombo).name : item.name);
    const displayDetails = !item.customized && !catalogCombo
      ? CafeI18n.t('standardPrep')
      : (catalogCombo ? `${CafeI18n.t('bakerySpecial')} • ${CafeI18n.comboText(catalogCombo).items}` : item.details);
    return `
    <div class="cart-item">
      <img src="${item.image}" alt="${displayTitle}" class="cart-item-img">
      <div class="cart-item-info">
        <div class="cart-item-title">${displayTitle}</div>
        <div class="cart-item-options">${displayDetails}</div>
        <div style="font-weight: 800; color: var(--color-brand-primary); margin-top: 4px;">₹${item.price * item.qty}</div>
      </div>
      <div class="cart-qty-ctrl">
        <button class="qty-btn" onclick="updateCartQty('${item.cartId}', -1)" title="${CafeI18n.t('decreaseQty')}" aria-label="${CafeI18n.t('decreaseQty')}">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="updateCartQty('${item.cartId}', 1)" title="${CafeI18n.t('increaseQty')}" aria-label="${CafeI18n.t('increaseQty')}">+</button>
      </div>
    </div>
  `;
  }).join('');

  const { subtotal, taxes, deliveryFee, discount, total: grandTotal } = summarize(appState.cart, appState.couponCode, appState.orderMode);
  document.getElementById('cartSubtotal').innerText = `₹${subtotal}`;
  document.getElementById('cartTaxes').innerText = `₹${taxes}`;
  const feeRow = document.getElementById('deliveryFeeRow');
  if (feeRow) {
    feeRow.hidden = deliveryFee <= 0;
    document.getElementById('cartDeliveryFee').innerText = `₹${deliveryFee}`;
  }
  document.getElementById('cartDiscount').innerText = `-₹${discount}`;
  document.getElementById('cartGrandTotal').innerText = `₹${grandTotal}`;

  // Points gain estimate
  const pointsEarned = Math.floor(grandTotal / 10);
  document.getElementById('pointsGainPreview').innerText = CafeI18n.t('pointsPreview', { pts: pointsEarned });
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
    showToast(CafeI18n.t('toastCouponInvalid'));
    return;
  }
  appState.couponCode = code;
  showToast(CafeI18n.t('toastCouponApplied', { code }));
  updateCartUI();
}

// Points UI
function updatePointsUI() {
  const pointsEl = document.getElementById('navJoyPoints');
  if (pointsEl) pointsEl.innerText = CafeI18n.t('navVouchersPts', { pts: appState.joyPoints });
  const heroPointsEl = document.getElementById('heroJoyPoints');
  if (heroPointsEl) heroPointsEl.innerText = appState.joyPoints;
  const voucherModalPoints = document.getElementById('voucherModalPoints');
  if (voucherModalPoints) voucherModalPoints.innerText = appState.joyPoints;
}

const CUSTOMER_STORAGE_KEY = 'cup_of_joy_customer';
const CUSTOMER_FIELD_IDS = ['customerName', 'customerPhone', 'customerEmail', 'customerTable', 'customerNote', 'customerAddress', 'customerLandmark', 'customerPincode'];

function setupCustomerForm() {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOMER_STORAGE_KEY) || '{}');
    if (saved && typeof saved === 'object') {
      const map = {
        customerName: saved.name,
        customerPhone: saved.phone,
        customerEmail: saved.email,
        customerTable: saved.table,
        customerNote: saved.note,
        customerAddress: saved.address,
        customerLandmark: saved.landmark,
        customerPincode: saved.pincode
      };
      for (const [id, val] of Object.entries(map)) {
        const el = document.getElementById(id);
        if (el && typeof val === 'string') el.value = val;
      }
    }
  } catch {
    // Ignore invalid saved customer data
  }
  CUSTOMER_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      el.classList.remove('field-invalid');
      saveCustomerDraft();
    });
  });
  syncOrderModeFields();
}

function syncOrderModeFields() {
  const mode = appState.orderMode;
  const dineInField = document.getElementById('dineInField');
  const takeawayField = document.getElementById('takeawayField');
  const deliveryFields = document.getElementById('deliveryFields');
  if (dineInField) dineInField.hidden = mode !== 'dine-in';
  if (takeawayField) takeawayField.hidden = mode !== 'takeaway';
  if (deliveryFields) deliveryFields.hidden = mode !== 'delivery';
}

function setCustomerFieldsDisabled(disabled) {
  CUSTOMER_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.disabled = disabled;
  });
}

function collectCustomerDetails() {
  const val = id => (document.getElementById(id)?.value || '').trim();
  const mode = appState.orderMode;
  const rawPhone = val('customerPhone').replace(/\D/g, '');
  const phone = rawPhone.length === 12 && rawPhone.startsWith('91') ? rawPhone.slice(2) : rawPhone;
  const customer = { name: val('customerName'), phone, email: val('customerEmail') };
  if (mode === 'dine-in') customer.table = val('customerTable');
  else if (mode === 'takeaway' && val('customerNote')) customer.note = val('customerNote');
  else if (mode === 'delivery') {
    customer.address = val('customerAddress');
    if (val('customerLandmark')) customer.landmark = val('customerLandmark');
    customer.pincode = val('customerPincode').replace(/\D/g, '');
  }
  return customer;
}

function saveCustomerDraft() {
  try {
    const val = id => (document.getElementById(id)?.value || '').trim();
    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify({
      name: val('customerName'),
      phone: val('customerPhone'),
      email: val('customerEmail'),
      table: val('customerTable'),
      note: val('customerNote'),
      address: val('customerAddress'),
      landmark: val('customerLandmark'),
      pincode: val('customerPincode')
    }));
  } catch {
    // Ignore storage errors
  }
}

function validateCustomerForm() {
  CUSTOMER_FIELD_IDS.forEach(id => document.getElementById(id)?.classList.remove('field-invalid'));
  const fail = (id, key) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('field-invalid');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus();
    }
    return { ok: false, key, message: CafeI18n.t(key) };
  };
  const customer = collectCustomerDetails();
  const rawPhone = (document.getElementById('customerPhone')?.value || '').trim();
  if (customer.name.length < 2) return fail('customerName', 'errName');
  if (!/^\+?[\d\s()-]+$/.test(rawPhone) || !/^\d{10}$/.test(customer.phone)) return fail('customerPhone', 'errPhone');
  if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return fail('customerEmail', 'errEmail');
  if (appState.orderMode === 'dine-in' && !customer.table) return fail('customerTable', 'errTable');
  if (appState.orderMode === 'delivery') {
    if (!customer.address || customer.address.length < 6) return fail('customerAddress', 'errAddress');
    if (!/^\d{6}$/.test(customer.pincode || '')) return fail('customerPincode', 'errPincode');
  }
  saveCustomerDraft();
  return { ok: true, customer };
}

function openTrackerModal() {
  const order = appState.activeOrder;
  const modeKey = order.mode === 'dine-in' ? 'modeDineIn' : (order.mode === 'delivery' ? 'modeDelivery' : 'modeTakeaway');
  document.getElementById('trackerOrderId').textContent = order.paymentId ? CafeI18n.t('receiptTitle') : CafeI18n.t('receiptDemoTitle');
  document.getElementById('trackerOrderMode').textContent = CafeI18n.t(modeKey);
  document.getElementById('trackerStatusDesc').textContent = order.paymentId
    ? CafeI18n.t('receiptConfirmed', { total: order.total })
    : CafeI18n.t('receiptDemoDesc');
  document.getElementById('receiptPaymentId').textContent = order.paymentId || order.id;

  const detailsEl = document.getElementById('receiptCustomerDetails');
  if (detailsEl) {
    const c = order.customer;
    const rows = [];
    if (c?.name) rows.push([CafeI18n.t('receiptLabelName'), c.name]);
    if (c?.phone) rows.push([CafeI18n.t('receiptLabelPhone'), c.phone]);
    if (c?.email) rows.push([CafeI18n.t('receiptLabelEmail'), c.email]);
    if (c?.table) rows.push([CafeI18n.t('receiptLabelTable'), c.table]);
    if (c?.note) rows.push([CafeI18n.t('receiptLabelPickup'), c.note]);
    if (c?.address) rows.push([CafeI18n.t('receiptLabelAddress'), c.address]);
    if (c?.landmark) rows.push([CafeI18n.t('receiptLabelLandmark'), c.landmark]);
    if (c?.pincode) rows.push([CafeI18n.t('receiptLabelPincode'), c.pincode]);
    if (order.deliveryFee > 0) rows.push([CafeI18n.t('receiptLabelDeliveryFee'), `₹${order.deliveryFee}`]);
    if (rows.length) {
      detailsEl.innerHTML = rows.map(([label, value]) => `<div class="receipt-customer-row"><span>${label}</span><span>${escapeHtml(value)}</span></div>`).join('');
      detailsEl.hidden = false;
    } else {
      detailsEl.hidden = true;
    }
  }
  document.getElementById('trackerModal').classList.add('active');
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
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
    minOrder: 'Min. Order ₹99'
  },
  {
    code: 'JOY40',
    title: 'Flat ₹40 OFF Combo Card',
    desc: 'Save ₹40 on a basket subtotal of ₹120 or more.',
    minOrder: 'Min. Order ₹120'
  },
  {
    code: 'FREECOOKIE',
    title: 'Cookie Treat Voucher',
    desc: 'Save ₹35 on a basket subtotal of ₹59 or more.',
    minOrder: 'Min. Order ₹59'
  },
  {
    code: 'CHAI10',
    title: '10% Welcome Discount',
    desc: 'Enjoy 10% instant discount on your entire order basket with no minimum order value.',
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
  combosPane.innerHTML = BAKERY_COMBOS.map(combo => {
    const tr = CafeI18n.comboText(combo);
    return `
    <div class="combo-card">
      <img src="${combo.image}" alt="${tr.name}" class="combo-img" loading="lazy">
      <div class="combo-details">
        <span class="combo-badge">${tr.badge}</span>
        <div class="combo-title">${tr.name}</div>
        <div class="combo-desc">${tr.items}</div>
        <div class="combo-price-row">
          <span class="combo-deal-price">₹${combo.dealPrice}</span>
          <span class="combo-original-price">₹${combo.originalPrice}</span>
          <span class="combo-save-tag">${combo.savePercent}</span>
        </div>
      </div>
      <button class="btn-add-combo" onclick="addComboToCart('${combo.id}')">
        ${CafeI18n.t('btnAddCombo')}
      </button>
    </div>
  `;
  }).join('');

  // Render Coupons
  couponsPane.innerHTML = DISCOUNT_COUPONS.map(coupon => {
    const tr = CafeI18n.couponText(coupon);
    return `
    <div class="coupon-ticket">
      <div>
        <div style="font-weight: 800; font-size: 15px; color: var(--text-main);">${tr.title}</div>
        <div style="font-size: 12px; color: var(--text-secondary); margin: 3px 0 6px;">${tr.desc}</div>
        <span class="coupon-code-badge">${coupon.code}</span>
        <span style="font-size: 11px; color: var(--text-muted); margin-left: 8px;">${tr.minOrder}</span>
      </div>
      <button class="btn-apply-ticket" onclick="claimVoucher('${coupon.code}')">
        ${CafeI18n.t('btnApplyCard')}
      </button>
    </div>
  `;
  }).join('');
}

function addComboToCart(comboId) {
  if (paymentBusy) return;
  sfx.playSuccess();
  const combo = BAKERY_COMBOS.find(c => c.id === comboId);
  if (!combo) return;

  appState.cart.push({
    cartId: 'combo_' + crypto.randomUUID(),
    id: combo.id,
    name: combo.name,
    price: combo.dealPrice,
    image: combo.image,
    qty: 1,
    customized: true,
    details: `Bakery Special • ${combo.items}`
  });

  saveState();
  updateCartUI();
  closeVouchersModal();
  openCartDrawer();
  showToast(CafeI18n.t('toastAddedCombo', { name: CafeI18n.comboText(combo).name, price: combo.dealPrice }));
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
window.switchVoucherTab = switchVoucherTab;
window.addComboToCart = addComboToCart;
window.claimVoucher = claimVoucher;


