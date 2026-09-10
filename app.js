/* Cup of Joy - Real-World Static Web Application Engine */

// ==========================================================================
// 1. DATASETS & MENU ITEMS
// ==========================================================================
const MENU_ITEMS = [
  // --- TEA (CHAI) CATEGORY ---
  {
    id: 't1',
    category: 'tea',
    name: 'Kulhad Masala Chai',
    subtitle: 'மசாலா குல்ஹட் டீ • Signature Clay Pot',
    price: 49,
    rating: '4.9 (1.8k)',
    image: 'assets/images/chai.jpg',
    tags: ['bestseller', 'hot', 'spicy'],
    desc: 'Authentic CTC tea leaves infused with freshly crushed cardamom, ginger, cloves, and cinnamon. Served piping hot in an unglazed clay pot.',
    customizable: true,
    prepTime: '4 mins'
  },
  {
    id: 't2',
    category: 'tea',
    name: 'Ginger Elaichi Chai',
    subtitle: 'இஞ்சி ஏலக்காய் டீ • Zingy & Warm',
    price: 45,
    rating: '4.8 (950)',
    image: 'assets/images/ginger_chai.jpg',
    tags: ['hot', 'bestseller'],
    desc: 'Assam black tea boiled with freshly grated ginger root and fragrant green cardamom. Perfect mood elevator for any time of day.',
    customizable: true,
    prepTime: '3 mins'
  },
  {
    id: 't3',
    category: 'tea',
    name: 'Hibiscus Mint Iced Tea',
    subtitle: 'ஹைபிஸ்கஸ் கூல் டீ • Ruby Refresh',
    price: 89,
    rating: '4.7 (420)',
    image: 'assets/images/hibiscus_tea.jpg',
    tags: ['cold', 'vegan'],
    desc: 'Hand-picked organic dried hibiscus flowers steeped with spearmint leaves, lemon juice, and pure wild honey over ice.',
    customizable: true,
    prepTime: '5 mins'
  },
  {
    id: 't4',
    category: 'tea',
    name: 'Kashmiri Saffron Kehwa',
    subtitle: 'காஷ்மீரி கேசர் கெஹ்வா • Royal Elixir',
    price: 110,
    rating: '4.9 (610)',
    image: 'assets/images/saffron_kehwa.jpg',
    tags: ['special', 'hot'],
    desc: 'Traditional Kashmiri green tea steeped with whole Kashmiri saffron strands, green cardamom, and crushed sweet almond flakes.',
    customizable: true,
    prepTime: '6 mins'
  },
  {
    id: 't5',
    category: 'tea',
    name: 'Matcha Green Tea Latte',
    subtitle: 'ஜப்பானிய மட்சா லேட்டே • Antioxidant Power',
    price: 129,
    rating: '4.7 (380)',
    image: 'assets/images/matcha_latte.jpg',
    tags: ['vegan', 'special'],
    desc: 'First-harvest Uji Japanese ceremonial matcha whisked with warm oat milk and organic agave syrup.',
    customizable: true,
    prepTime: '5 mins'
  },

  // --- COFFEE CATEGORY ---
  {
    id: 'c1',
    category: 'coffee',
    name: 'South Indian Filter Coffee',
    subtitle: 'கும்பகோணம் டிகிரி ஃபில்டர் காபி',
    price: 55,
    rating: '4.9 (2.4k)',
    image: 'assets/images/filter_coffee.jpg',
    tags: ['bestseller', 'hot'],
    desc: 'Traditional 80:20 Arabica chicory blend slow-dripped in brass filter, froth-whisked with thick whole milk and jaggery option.',
    customizable: true,
    prepTime: '3 mins'
  },
  {
    id: 'c2',
    category: 'coffee',
    name: 'Caramel Cold Brew Float',
    subtitle: 'கேரமல் கோல்ட் ப்ரூ • 16-Hr Slow Steep',
    price: 149,
    rating: '4.9 (1.1k)',
    image: 'assets/images/coffee.jpg',
    tags: ['cold', 'bestseller'],
    desc: '16-hour steep dark roast cold brew poured over ice, drizzled with artisanal salted caramel and topped with vanilla bean cream.',
    customizable: true,
    prepTime: '4 mins'
  },
  {
    id: 'c3',
    category: 'coffee',
    name: 'Hazelnut Cappuccino',
    subtitle: 'ஹேசல்நட் கேப்புச்சினோ • Silky Microfoam',
    price: 129,
    rating: '4.8 (890)',
    image: 'assets/images/hazelnut_cappuccino.jpg',
    tags: ['hot'],
    desc: 'Double shot espresso pulled from Chikmagalur Arabica beans, folded into steamed milk with roasted hazelnut essence.',
    customizable: true,
    prepTime: '4 mins'
  },
  {
    id: 'c4',
    category: 'coffee',
    name: 'Vietnamese Iced Coffee',
    subtitle: 'வியட்நாம் ஐஸ் காபி • Sweet Drip',
    price: 139,
    rating: '4.8 (530)',
    image: 'assets/images/vietnamese_coffee.jpg',
    tags: ['cold'],
    desc: 'Bold Robusta dark roast dripped through a stainless steel Phin filter over sweet condensed milk on crushed ice.',
    customizable: true,
    prepTime: '5 mins'
  },
  {
    id: 'c5',
    category: 'coffee',
    name: 'Mocha Fudge Frappe',
    subtitle: 'மோக்கா ஃபட்ஜ் ஃப்ரேப்பே • Chocolate Indulgence',
    price: 159,
    rating: '4.9 (780)',
    image: 'assets/images/mocha_frappe.jpg',
    tags: ['cold', 'special'],
    desc: 'Blended espresso, Belgian dark cocoa fudge, cold milk, and crushed ice topped with fluffy whipped cream and chocolate curl shavings.',
    customizable: true,
    prepTime: '5 mins'
  },

  // --- SNACKS & FAST FOOD CATEGORY ---
  {
    id: 's1',
    category: 'snacks',
    name: 'Crispy Masala Samosa (2 pcs)',
    subtitle: 'சுடச்சுட மசாலா சமோசா • Mint & Tamarind Chutney',
    price: 59,
    rating: '4.9 (3.2k)',
    image: 'assets/images/samosa.jpg',
    tags: ['bestseller', 'spicy', 'hot', 'fastfood'],
    desc: 'Golden flaky hand-crafted pastry pockets stuffed with spiced cumin potatoes and green peas. Served with fresh coriander & tamarind dips.',
    customizable: false,
    prepTime: '5 mins'
  },
  {
    id: 's2',
    category: 'snacks',
    name: 'Mumbai Bun Maska',
    subtitle: 'பன மஸ்கா • Soft Bakery Bun with Amul Butter',
    price: 45,
    rating: '4.8 (1.5k)',
    image: 'assets/images/bun_maska.jpg',
    tags: ['bestseller', 'hot'],
    desc: 'Warm toasted bakery bun loaded generously with creamy salted Amul butter and sprinkled with sweet cardamomy chai spice.',
    customizable: false,
    prepTime: '3 mins'
  },
  {
    id: 's3',
    category: 'snacks',
    name: 'Hot Cheese Vada Pav',
    subtitle: 'சீஸ் வடா பாவ் • Mumbai Street Icon',
    price: 65,
    rating: '4.8 (1.9k)',
    image: 'assets/images/vada_pav.jpg',
    tags: ['spicy', 'hot', 'fastfood', 'bestseller'],
    desc: 'Spiced mustard potato dumpling fried in gram flour, sandwiched in soft buttered pav with spicy garlic chutney and melted cheddar cheese.',
    customizable: false,
    prepTime: '5 mins'
  },
  {
    id: 's4',
    category: 'snacks',
    name: 'Peri Peri Truffle Fries',
    subtitle: 'பெரி பெரி ஃப்ரைஸ் • Crunchy Potato Sticks',
    price: 119,
    rating: '4.7 (810)',
    image: 'assets/images/fries.jpg',
    tags: ['spicy', 'special', 'fastfood'],
    desc: 'Crispy cut skin-on french fries tossed in African Peri-Peri seasoning and served with garlic truffle mayonnaise.',
    customizable: false,
    prepTime: '6 mins'
  },
  {
    id: 's5',
    category: 'snacks',
    name: 'Warm Nutella Croissant',
    subtitle: 'நூடெல்லா க்ரோய்சன்ட் • Flaky Butter Pastry',
    price: 139,
    rating: '4.9 (940)',
    image: 'assets/images/croissant.jpg',
    tags: ['special'],
    desc: 'Freshly baked 27-layer French butter croissant warmed to order and filled generously with warm creamy Nutella hazelnut spread.',
    customizable: false,
    prepTime: '4 mins'
  },
  {
    id: 's6',
    category: 'snacks',
    name: 'Crispy Paneer Makhani Burger',
    subtitle: 'பனீர் மக்கனி பர்கர் • Crunchy Patty & Molten Cheese',
    price: 129,
    rating: '4.9 (2.1k)',
    image: 'assets/images/burger.jpg',
    tags: ['bestseller', 'hot', 'fastfood'],
    desc: 'Golden crispy crumb-coated paneer patty layered with rich Delhi-style makhani gravy, crunchy iceberg lettuce, and melted cheese in a toasted sesame brioche bun.',
    customizable: true,
    prepTime: '7 mins'
  },
  {
    id: 's7',
    category: 'snacks',
    name: 'Crispy Kurkure Momos (6 pcs)',
    subtitle: 'குர்குரே மோமோஸ் • Ultra Crunchy & Spicy Schezwan',
    price: 119,
    rating: '4.9 (3.8k)',
    image: 'assets/images/momos.jpg',
    tags: ['bestseller', 'spicy', 'hot', 'fastfood'],
    desc: 'Juicy seasoned vegetable dumplings coated in a crispy crunchy cornflake crust, golden deep fried and served with fiery red Himalayan schezwan chutney and garlic mayo dip.',
    customizable: false,
    prepTime: '6 mins'
  },
  {
    id: 's8',
    category: 'snacks',
    name: 'Cheesy Corn & Capsicum Club Sandwich',
    subtitle: 'சீஸ் கார்ன் கிளப் சாண்ட்விச் • 3-Tier Grilled Toast',
    price: 99,
    rating: '4.8 (1.4k)',
    image: 'assets/images/sandwich.jpg',
    tags: ['bestseller', 'hot', 'fastfood'],
    desc: 'Triple-decker toasted butter bread stuffed with sweet American corn, crunchy capsicum, Italian oregano herbs, and overloaded stretchy mozzarella cheese.',
    customizable: true,
    prepTime: '5 mins'
  },
  {
    id: 's9',
    category: 'snacks',
    name: 'Loaded Queso Cheese Nachos',
    subtitle: 'லோடட் சீஸ் நாச்சோஸ் • Salsa & Pickled Jalapeños',
    price: 129,
    rating: '4.8 (920)',
    image: 'assets/images/nachos.jpg',
    tags: ['special', 'spicy', 'fastfood'],
    desc: 'Crisp golden tortilla corn chips drenched in piping hot liquid cheddar queso cheese, freshly diced tomato-onion salsa, sour cream dollop, and sliced pickled jalapeños.',
    customizable: false,
    prepTime: '4 mins'
  },
  {
    id: 's10',
    category: 'snacks',
    name: 'Crispy Veggie Poppers & Fries Combo',
    subtitle: 'வெஜ் பாப்பர்ஸ் • Crunchy Cheese Bites',
    price: 99,
    rating: '4.7 (650)',
    image: 'assets/images/poppers.jpg',
    tags: ['hot', 'fastfood'],
    desc: 'Bite-sized molten cheese and potato herb poppers paired with golden salted fries and smoked chipotle mayo dip.',
    customizable: false,
    prepTime: '5 mins'
  },
  {
    id: 's11',
    category: 'snacks',
    name: 'Tandoori Paneer Kathi Roll',
    subtitle: 'தந்தூரி பனீர் காத்தி ரோல் • Flaky Paratha Wrap',
    price: 109,
    rating: '4.9 (1.7k)',
    image: 'assets/images/kathi_roll.jpg',
    tags: ['spicy', 'hot', 'fastfood', 'bestseller'],
    desc: 'Smoky charcoal-grilled tandoori paneer chunks tossed with bell peppers and sliced onions, rolled tightly in a warm flaky layered paratha with mint glaze and chaat masala.',
    customizable: true,
    prepTime: '6 mins'
  },

  // --- EXTRAS CATEGORY ---
  {
    id: 'e1',
    category: 'extras',
    name: 'Extra Espresso Shot',
    subtitle: 'எக்ஸ்ட்ரா எஸ்பிரெஸ்ஸோ • 100% Arabica Boost',
    price: 35,
    rating: '4.9 (450)',
    image: 'assets/images/espresso_shot.jpg',
    tags: ['special'],
    desc: 'Single origin intense coffee shot for an extra boost in your cappuccino or cold brew.',
    customizable: false,
    prepTime: '1 min'
  },
  {
    id: 'e2',
    category: 'extras',
    name: 'Oat Milk / Almond Milk Swap',
    subtitle: 'ஓட் / ஆல்மண்ட் பால் • Plant-Based Vegan Choice',
    price: 30,
    rating: '4.8 (310)',
    image: 'assets/images/plant_milk.jpg',
    tags: ['vegan'],
    desc: 'Creamy barista-edition plant milks for any tea or coffee beverage.',
    customizable: false,
    prepTime: '1 min'
  },
  {
    id: 'e3',
    category: 'extras',
    name: 'Artisanal Caramel Syrup Shot',
    subtitle: 'கேரமல் சிரப் • Sweet Flavor Touch',
    price: 25,
    rating: '4.7 (220)',
    image: 'assets/images/caramel_syrup.jpg',
    tags: ['special'],
    desc: 'Real cane sugar caramelized syrup shot with vanilla bean notes.',
    customizable: false,
    prepTime: '1 min'
  },
  {
    id: 'e4',
    category: 'extras',
    name: 'Chewy Boba Pearls',
    subtitle: 'போபா முத்துக்கள் • Tapioca Pearls',
    price: 40,
    rating: '4.8 (640)',
    image: 'assets/images/boba_pearls.jpg',
    tags: ['special'],
    desc: 'Slow cooked brown sugar tapioca boba pearls for iced tea & cold coffees.',
    customizable: false,
    prepTime: '1 min'
  },
  {
    id: 'e5',
    category: 'extras',
    name: 'Sweet Chutney & Mint Dip Duo',
    subtitle: 'சட்னி டூவோ • Samosa Companion',
    price: 20,
    rating: '4.9 (880)',
    image: 'assets/images/chutney.jpg',
    tags: ['vegan', 'spicy'],
    desc: 'Extra set of fresh pudina coriander chutney and tangy dates tamarind chutney bowls.',
    customizable: false,
    prepTime: '1 min'
  }
];

// ==========================================================================
// 2. AUDIO SYNTHESIZER (Web Audio API)
// ==========================================================================
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playClick() {
    if (!this.enabled) return;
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
    if (!this.enabled) return;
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
    if (!this.enabled) return;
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

// ==========================================================================
// 3. STATE MANAGEMENT
// ==========================================================================
let appState = {
  currentCategory: 'all',
  currentFilter: 'all',
  searchQuery: '',
  orderMode: 'dine-in', // dine-in, takeaway, delivery
  cart: JSON.parse(localStorage.getItem('cup_of_joy_cart')) || [],
  joyPoints: parseInt(localStorage.getItem('cup_of_joy_points')) || 140,
  activeCustomizingItem: null,
  activeCustomization: {
    size: 'Regular',
    sweetness: '100% Regular',
    milk: 'Standard Dairy',
    temp: 'Piping Hot',
    addons: []
  },
  appliedDiscount: 0,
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
  checkActiveOrderState();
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

  // Mode Selector (Dine-in / Takeaway / Delivery)
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      sfx.playClick();
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      appState.orderMode = target.dataset.mode;
      showToast(`Switched mode to ${target.innerText.trim()}`);
    });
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
      showToast('No active order found. Place an order to track!');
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
      if (tag === 'bestseller') return `<span class="item-badge badge-bestseller">🔥 Bestseller</span>`;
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
          <div class="rating-badge">⭐ ${item.rating}</div>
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
function quickAddToCart(itemId) {
  sfx.playAddCart();
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;

  const existingIndex = appState.cart.findIndex(c => c.id === itemId && !c.customized);
  if (existingIndex > -1) {
    appState.cart[existingIndex].qty += 1;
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
  showToast(`Added <strong>${item.name}</strong> to your order!`);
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
  let total = appState.activeCustomizingItem.price;

  if (appState.activeCustomization.isFood) {
    if (appState.activeCustomization.portion && appState.activeCustomization.portion.includes('+₹35')) total += 35;
    if (appState.activeCustomization.spice && appState.activeCustomization.spice.includes('+₹10')) total += 10;
  } else {
    if (appState.activeCustomization.size && appState.activeCustomization.size.includes('+₹20')) total += 20;
    if (appState.activeCustomization.size && appState.activeCustomization.size.includes('+₹40')) total += 40;
    if (appState.activeCustomization.sweetness && appState.activeCustomization.sweetness.includes('+₹10')) total += 10;
    if (appState.activeCustomization.milk && appState.activeCustomization.milk.includes('+₹30')) total += 30;
  }

  // Addons extra
  appState.activeCustomization.addons.forEach(a => total += a.price);

  document.getElementById('customizerTotalPrice').innerText = `₹${total}`;
}

function addCustomizedItemToCart() {
  sfx.playAddCart();
  const item = appState.activeCustomizingItem;
  let finalPrice = item.price;

  let details = '';
  if (appState.activeCustomization.isFood) {
    if (appState.activeCustomization.portion && appState.activeCustomization.portion.includes('+₹35')) finalPrice += 35;
    if (appState.activeCustomization.spice && appState.activeCustomization.spice.includes('+₹10')) finalPrice += 10;
    const addonStr = appState.activeCustomization.addons.map(a => a.name).join(', ');
    details = `${appState.activeCustomization.portion} • ${appState.activeCustomization.spice}${addonStr ? ' • ' + addonStr : ''}`;
  } else {
    if (appState.activeCustomization.size && appState.activeCustomization.size.includes('+₹20')) finalPrice += 20;
    if (appState.activeCustomization.size && appState.activeCustomization.size.includes('+₹40')) finalPrice += 40;
    if (appState.activeCustomization.sweetness && appState.activeCustomization.sweetness.includes('+₹10')) finalPrice += 10;
    if (appState.activeCustomization.milk && appState.activeCustomization.milk.includes('+₹30')) finalPrice += 30;
    const addonStr = appState.activeCustomization.addons.map(a => a.name).join(', ');
    details = `${appState.activeCustomization.size} • ${appState.activeCustomization.sweetness} • ${appState.activeCustomization.milk}${addonStr ? ' • ' + addonStr : ''}`;
  }

  appState.activeCustomization.addons.forEach(a => finalPrice += a.price);

  appState.cart.push({
    cartId: 'c_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
    id: item.id,
    name: item.name,
    price: finalPrice,
    basePrice: item.price,
    image: item.image,
    qty: 1,
    customized: true,
    details: details
  });

  saveState();
  updateCartUI();
  closeCustomizerModal();
  showToast(`Added custom <strong>${item.name}</strong> to cart!`);
}

function closeCustomizerModal() {
  document.getElementById('customizerModal').classList.remove('active');
}

// Cart Drawer Updates & Management
function openCartDrawer() {
  document.getElementById('cartDrawer').classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('active');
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

  document.getElementById('checkoutBtn').disabled = false;

  cartList.innerHTML = appState.cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-options">${item.details}</div>
        <div style="font-weight: 800; color: var(--color-brand-primary); margin-top: 4px;">₹${item.price * item.qty}</div>
      </div>
      <div class="cart-qty-ctrl">
        <button class="qty-btn" onclick="updateCartQty('${item.cartId}', -1)" title="Decrease quantity" aria-label="Decrease quantity" style="color: #ffffff !important; font-weight: 900; font-size: 16px; background: #D97706;">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="updateCartQty('${item.cartId}', 1)" title="Increase quantity" aria-label="Increase quantity" style="color: #ffffff !important; font-weight: 900; font-size: 16px; background: #D97706;">+</button>
      </div>
    </div>
  `).join('');

  // Bill Calculations
  const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const taxes = Math.round(subtotal * 0.05) + 15; // 5% tax + packaging fee
  let discount = appState.appliedDiscount;
  const grandTotal = Math.max(0, subtotal + taxes - discount);

  document.getElementById('cartSubtotal').innerText = `₹${subtotal}`;
  document.getElementById('cartTaxes').innerText = `₹${taxes}`;
  document.getElementById('cartDiscount').innerText = `-₹${discount}`;
  document.getElementById('cartGrandTotal').innerText = `₹${grandTotal}`;

  // Points gain estimate
  const pointsEarned = Math.floor(grandTotal / 10);
  document.getElementById('pointsGainPreview').innerText = `🎁 Earn +${pointsEarned} Joy Points on this order`;
}

function updateCartQty(cartId, change) {
  sfx.playClick();
  const index = appState.cart.findIndex(i => i.cartId === cartId);
  if (index > -1) {
    appState.cart[index].qty += change;
    if (appState.cart[index].qty <= 0) {
      appState.cart.splice(index, 1);
    }
  }
  saveState();
  updateCartUI();
}

function applyCoupon() {
  sfx.playClick();
  const code = document.getElementById('couponInput').value.trim().toUpperCase();
  const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (!code) {
    showToast('Please enter a valid coupon code');
    return;
  }

  if (code === 'CHAI10') {
    appState.appliedDiscount = Math.round(subtotal * 0.1);
    showToast('🎉 Coupon CHAI10 applied! 10% Discount saved.');
  } else if (code === 'JOY50') {
    if (subtotal >= 200) {
      appState.appliedDiscount = 50;
      showToast('🎉 Coupon JOY50 applied! Flat ₹50 OFF.');
    } else {
      showToast('JOY50 requires minimum cart subtotal of ₹200');
      return;
    }
  } else if (code === 'JOY40') {
    if (subtotal >= 120) {
      appState.appliedDiscount = 40;
      showToast('🎉 Combo Card JOY40 applied! Flat ₹40 OFF.');
    } else {
      showToast('JOY40 requires minimum order of ₹120');
      return;
    }
  } else if (code === 'BAKERY50') {
    appState.appliedDiscount = 45;
    showToast('🥐 Bakery Voucher applied! Flat ₹45 OFF.');
  } else if (code === 'FREECOOKIE') {
    appState.appliedDiscount = 35;
    showToast('🍪 Free Bakery Cookie voucher applied!');
  } else {
    showToast('Invalid promo code. Try BAKERY50, JOY40, or CHAI10!');
    return;
  }

  appState.couponCode = code;
  updateCartUI();
}

// Points UI
function updatePointsUI() {
  const pointsEl = document.getElementById('navJoyPoints');
  if (pointsEl) pointsEl.innerText = `My Vouchers (${appState.joyPoints} Pts)`;
  const heroPointsEl = document.getElementById('heroJoyPoints');
  if (heroPointsEl) heroPointsEl.innerText = appState.joyPoints;
  const voucherModalPoints = document.getElementById('voucherModalPoints');
  if (voucherModalPoints) voucherModalPoints.innerText = appState.joyPoints;
}

// Checkout & Order Placement Simulation
function processCheckout() {
  if (appState.cart.length === 0) return;
  sfx.playSuccess();

  const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const taxes = Math.round(subtotal * 0.05) + 15;
  const grandTotal = Math.max(0, subtotal + taxes - appState.appliedDiscount);
  const pointsEarned = Math.floor(grandTotal / 10);

  // Generate Order Object
  const orderId = 'JOY-' + Math.floor(1000 + Math.random() * 9000);
  appState.activeOrder = {
    id: orderId,
    timestamp: Date.now(),
    mode: appState.orderMode,
    items: [...appState.cart],
    total: grandTotal,
    statusStep: 1, // 1: Confirmed, 2: Brewing, 3: Quality Check, 4: Ready
    estimatedTime: 12 * 60 // 12 mins in seconds
  };

  // Add Loyalty Points
  appState.joyPoints += pointsEarned;

  // Clear Cart
  appState.cart = [];
  appState.appliedDiscount = 0;
  appState.couponCode = '';

  saveState();
  updateCartUI();
  updatePointsUI();
  closeCartDrawer();

  // Trigger Tracker Modal & Live Stepper Simulation
  openTrackerModal();
  startOrderProgressSimulation();
  showToast(`✨ Order #${orderId} placed successfully!`);
}

// Live Order Stepper Simulator
let timerInterval = null;
let statusInterval = null;

function openTrackerModal() {
  document.getElementById('trackerModal').classList.add('active');
  renderTrackerContent();
}

function closeTrackerModal() {
  document.getElementById('trackerModal').classList.remove('active');
}

function renderTrackerContent() {
  if (!appState.activeOrder) return;
  const order = appState.activeOrder;

  document.getElementById('trackerOrderId').innerText = `Order #${order.id}`;
  document.getElementById('trackerOrderMode').innerText = `Mode: ${order.mode.toUpperCase()}`;

  updateStepperNodes(order.statusStep);
}

function updateStepperNodes(step) {
  document.querySelectorAll('.step-node').forEach((node, idx) => {
    if (idx + 1 <= step) {
      node.classList.add('active');
    } else {
      node.classList.remove('active');
    }
  });

  const stepStatusText = [
    'Order Received & Barista Assigned ☕',
    'Kitchen Brewing & Baking Fresh Pastries 🔥',
    'Quality Inspection & Eco Packaging 📦',
    '🎉 Order Ready for Pickup / Delivery!'
  ];

  document.getElementById('trackerStatusDesc').innerText = stepStatusText[step - 1] || 'In progress';
}

function startOrderProgressSimulation() {
  if (statusInterval) clearInterval(statusInterval);

  // Advance step every 6 seconds to simulate live real-world processing
  statusInterval = setInterval(() => {
    if (!appState.activeOrder) {
      clearInterval(statusInterval);
      return;
    }

    if (appState.activeOrder.statusStep < 4) {
      appState.activeOrder.statusStep += 1;
      sfx.playAddCart();
      saveState();
      updateStepperNodes(appState.activeOrder.statusStep);

      if (appState.activeOrder.statusStep === 4) {
        sfx.playSuccess();
        showToast('🎉 Your Order is Ready!');
        clearInterval(statusInterval);
      }
    }
  }, 6000);
}

function checkActiveOrderState() {
  if (appState.activeOrder && appState.activeOrder.statusStep < 4) {
    startOrderProgressSimulation();
  }
}

// Toast Notifications Helper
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
const BAKERY_COMBOS = [
  {
    id: 'combo_1',
    name: 'Morning Joy Bakery Combo',
    items: '1x Kulhad Masala Chai + 1x Mumbai Bun Maska + 1x Choco Cookie',
    desc: 'Piping hot Kulhad Masala Chai paired with fresh Amul buttered Bun Maska and freshly baked chocolate chip cookie.',
    dealPrice: 89,
    originalPrice: 134,
    savePercent: '33% OFF',
    image: 'assets/images/bun_maska.jpg',
    badge: '🔥 Bestseller Bakery Combo'
  },
  {
    id: 'combo_2',
    name: 'Parisian Coffee & Croissant Delite',
    items: '1x South Indian Filter Coffee + 1x Warm Nutella Croissant',
    desc: '27-layer flaky French butter croissant oozing warm Nutella alongside authentic frothy Kumbakonam brass filter coffee.',
    dealPrice: 139,
    originalPrice: 194,
    savePercent: '28% OFF',
    image: 'assets/images/croissant.jpg',
    badge: '🥐 Fresh Oven Baked'
  },
  {
    id: 'combo_3',
    name: 'Evening High-Tea Samosa Feast',
    items: '2x Kulhad Masala Chai + 2x Crispy Samosas + Sweet Chutney Duo',
    desc: 'Two steaming cups of spiced tea served with golden crisp potato samosas and refreshing mint-tamarind chutney duo.',
    dealPrice: 119,
    originalPrice: 177,
    savePercent: '32% OFF',
    image: 'assets/images/samosa.jpg',
    badge: '🍵 High-Tea Special'
  },
  {
    id: 'combo_4',
    name: 'Cheesy Fast Food Crunch Feast',
    items: '1x Crispy Paneer Makhani Burger + 1x Peri Peri Fries + 1x Soft Beverage',
    desc: 'Golden crumb-coated crunchy paneer burger with melted cheese, paired with hot peri-peri fries and a chilled soft drink.',
    dealPrice: 189,
    originalPrice: 283,
    savePercent: '33% OFF',
    image: 'assets/images/burger.jpg',
    badge: '🍔 Fast Food Saver'
  },
  {
    id: 'combo_5',
    name: 'Momos & Ruby Boba Tea Craze',
    items: '1x Crispy Kurkure Momos (6 pcs) + 1x Hibiscus Iced Boba Tea',
    desc: 'Ultra crunchy deep-fried momos with spicy Himalayan schezwan chutney and cold ruby hibiscus iced tea with chewy boba pearls.',
    dealPrice: 169,
    originalPrice: 248,
    savePercent: '31% OFF',
    image: 'assets/images/momos.jpg',
    badge: '✨ Youth Street Special'
  }
];

const DISCOUNT_COUPONS = [
  {
    code: 'BAKERY50',
    title: '50% OFF Bakery Voucher',
    desc: 'Get flat 50% discount (up to ₹45) on any fresh bakery bun, warm croissant, or dessert item.',
    discount: '50% OFF (₹45)',
    minOrder: 'Min. Order ₹99'
  },
  {
    code: 'JOY40',
    title: 'Flat ₹40 OFF Combo Card',
    desc: 'Exclusive discount voucher for any Tea + Bakery combo deal or snack box above ₹120.',
    discount: 'FLAT ₹40 OFF',
    minOrder: 'Min. Order ₹120'
  },
  {
    code: 'FREECOOKIE',
    title: 'Free Bakery Cookie Treat',
    desc: 'Redeem your points to get a FREE gourmet chocolate chip cookie with your beverage order!',
    discount: 'FREE ITEM (₹35)',
    minOrder: 'Redeem Voucher'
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
}

function closeVouchersModal() {
  sfx.playClick();
  const modal = document.getElementById('vouchersModal');
  if (modal) modal.classList.remove('active');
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


