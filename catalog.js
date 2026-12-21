const CafeCatalog = (() => {
const MENU_ITEMS = [
  // --- TEA (CHAI) CATEGORY ---
  {
    id: 't1',
    category: 'tea',
    name: 'Kulhad Masala Chai',
    subtitle: 'மசாலா குல்ஹட் டீ • Signature Clay Pot',
    price: 49,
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
    image: 'assets/images/chutney.jpg',
    tags: ['vegan', 'spicy'],
    desc: 'Extra set of fresh pudina coriander chutney and tangy dates tamarind chutney bowls.',
    customizable: false,
    prepTime: '1 min'
  },
  { id: 'c6', category: 'coffee', name: 'Iced Pistachio Latte', subtitle: 'Espresso · pistachio', price: 169, image: 'assets/images/pistachio-latte.jpg', tags: ['cold', 'new'], desc: 'Espresso, cold milk and nutty pistachio cream over ice.', customizable: true },
  { id: 't6', category: 'tea', name: 'Sparkling Peach Iced Tea', subtitle: 'Black tea · peach', price: 119, image: 'assets/images/peach-tea.jpg', tags: ['cold', 'new'], desc: 'Peach and chilled black tea topped with sparkling water.' },
  { id: 's12', category: 'snacks', name: 'Paneer Tikka Melt', subtitle: 'Grilled sandwich', price: 159, image: 'assets/images/paneer-melt.jpg', tags: ['fastfood', 'new'], desc: 'Grilled paneer tikka with melted cheese and green chutney on toasted bread.', customizable: true },
  { id: 's13', category: 'snacks', name: 'Loaded Makhani Fries', subtitle: 'Fries · tomato butter sauce', price: 139, image: 'assets/images/makhani-fries.jpg', tags: ['fastfood', 'new'], desc: 'Crispy fries with creamy makhani sauce and spring onions.', customizable: true },
  { id: 'd1', category: 'desserts', name: 'Warm Brownie Sundae', subtitle: 'Chocolate · vanilla', price: 149, image: 'assets/images/brownie-sundae.jpg', tags: ['new'], desc: 'A warm fudgy brownie with a scoop of vanilla ice cream.' },
  { id: 'd2', category: 'desserts', name: 'Sea Salt Chocolate Chunk Cookie', subtitle: 'Dark chocolate · sea salt', price: 59, image: 'assets/images/chocolate-cookie.jpg', tags: ['new'], desc: 'A thick soft-centred cookie with chocolate chunks and flaky sea salt.' }
];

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

const drinkOptions = {
  size: { 'Regular': 0, 'Medium (+₹20)': 20, 'Large (+₹40)': 40 },
  sweetness: { '0% No Sugar': 0, '50% Less Sweet': 0, '100% Regular': 0, 'Organic Jaggery (+₹10)': 10 },
  milk: { 'Standard Dairy': 0, 'Oat Milk (+₹30)': 30, 'Almond Milk (+₹30)': 30 }
};
const snackOptions = {
  portion: { 'Standard Single': 0, 'Loaded Double (+₹35)': 35 },
  spice: { 'Mild Classic': 0, 'Medium Tangy': 0, 'Fire Schezwan (+₹10)': 10 }
};
const drinkAddons = { 'Chewy Boba Pearls': 40, 'Extra Espresso Shot': 35, 'Whipped Cream Topping': 25 };
const snackAddons = { 'Extra Melted Cheese Slice': 20, 'Small Peri Peri Fries Side': 49, 'Extra Garlic Mayo & Chutney Dip': 15 };

function optionPrices(item) {
  return item.category === 'snacks' ? snackOptions : drinkOptions;
}

function legacyOptions(line) {
  if (line.options || !line.customized) return line.options || null;
  const item = MENU_ITEMS.find(entry => entry.id === line.id);
  if (!item?.customizable || typeof line.details !== 'string') return null;
  const parts = line.details.split(' • ');
  const keys = Object.keys(optionPrices(item));
  return {
    ...Object.fromEntries(keys.map((key, index) => [key, parts[index]])),
    addons: parts[keys.length]?.split(', ') || []
  };
}

function priceSelection({ id, qty, options }) {
  const item = MENU_ITEMS.find(entry => entry.id === id);
  const combo = BAKERY_COMBOS.find(entry => entry.id === id);
  if ((!item && !combo) || !Number.isSafeInteger(qty) || qty < 1 || qty > 99) {
    throw new Error('Review the items and quantities in your basket.');
  }
  if (combo && options == null) {
    return { id, qty, name: combo.name, price: combo.dealPrice, image: combo.image, details: combo.items };
  }
  if (!item || (options != null && !item.customizable)) throw new Error('This item cannot be customized.');
  let price = item.price;
  const details = [];
  if (options != null) {
    const allowed = optionPrices(item);
    const addons = item.category === 'snacks' ? snackAddons : drinkAddons;
    if (typeof options !== 'object' || Array.isArray(options) ||
        Object.keys(options).some(key => key !== 'addons' && !Object.hasOwn(allowed, key))) {
      throw new Error('Review the customization options in your basket.');
    }
    for (const [key, choices] of Object.entries(allowed)) {
      const choice = options[key];
      if (typeof choice !== 'string' || !Object.hasOwn(choices, choice)) throw new Error('Choose a valid customization.');
      price += choices[choice];
      details.push(choice);
    }
    if (!Array.isArray(options.addons) || new Set(options.addons).size !== options.addons.length ||
        options.addons.some(name => typeof name !== 'string' || !Object.hasOwn(addons, name))) {
      throw new Error('Choose valid add-ons for this item.');
    }
    for (const name of options.addons) price += addons[name];
    details.push(...options.addons);
  }
  return { id, qty, name: item.name, price, image: item.image, details: details.join(' • ') || 'Standard preparation' };
}

function discountFor(code, subtotal) {
  switch (code) {
    case 'CHAI10': return Math.round(subtotal * 0.1);
    case 'JOY50': return subtotal >= 200 ? 50 : 0;
    case 'JOY40': return subtotal >= 120 ? 40 : 0;
    case 'BAKERY50': return subtotal >= 99 ? 45 : 0;
    case 'FREECOOKIE': return subtotal >= 59 ? 35 : 0;
    default: return 0;
  }
}

function summarize(lines, code, mode = 'takeaway') {
  const subtotal = lines.reduce((sum, item) => sum + item.price * item.qty, 0);
  const taxes = subtotal > 0 ? Math.round(subtotal * 0.05) + 15 : 0;
  const deliveryFee = subtotal > 0 && mode === 'delivery' ? 30 : 0;
  const discount = discountFor(code, subtotal);
  return { subtotal, taxes, deliveryFee, discount, total: subtotal + taxes + deliveryFee - discount };
}

return { MENU_ITEMS, BAKERY_COMBOS, priceSelection, legacyOptions, discountFor, summarize };
})();
if (typeof module !== 'undefined') module.exports = CafeCatalog;
