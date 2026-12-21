const CafeI18n = (() => {
  const STORAGE_KEY = 'cup_of_joy_lang';

  const LANGUAGES = [
    { code: 'en', short: 'EN', seal: 'Aa', name: 'English', tagline: 'Original café menu', title: 'Cup of Joy | Freshly Brewed Tea, Coffee, Snacks & Extras' },
    { code: 'ta', short: 'த', seal: 'த', name: 'தமிழ்', tagline: 'நிதானமா பருகுங்க', title: 'Cup of Joy | சுவையான டீ, காபி, ஸ்நாக்ஸ் & டெசர்ட்ஸ்' },
    { code: 'hi', short: 'हि', seal: 'अ', name: 'हिंदी', tagline: 'धीरे-धीरे चुस्की लें', title: 'Cup of Joy | ताज़ा चाय, कॉफ़ी, स्नैक्स और डेज़र्ट' }
  ];

  const UI = {
    en: {
      brandSubtitle: 'Tea • Coffee • Snacks',
      langHeading: 'Menu language',
      langHint: 'Switches text & dish names instantly',
      langToast: 'Menu switched to English',
      navVouchersPts: 'Vouchers ({pts} pts)',
      navReceipt: 'Receipt',
      navSoundOff: 'Sound off',
      navSoundOn: 'Sound On',
      navDarkMode: 'Dark Mode',
      navWarmMode: 'Warm Mode',
      navBasket: 'Basket',
      heroKicker: 'Chai, coffee & café bites',
      heroTitle: 'Good days<br>start with <em>a sip.</em>',
      heroDesc: 'Spiced kulhad chai, South Indian filter coffee, and something warm from the kitchen.',
      heroExplore: 'Explore the menu',
      heroFindBrew: 'Find my brew',
      heroVoucher: '10% off with <strong>CHAI10</strong>',
      heroImgAlt: 'Warm café counter at Cup of Joy',
      brewHeading: 'Find my brew',
      brewDesc: 'Pick a craving for a drink and snack that go together.',
      brewCozy: 'Warm & cosy',
      brewIced: 'Iced & sweet',
      brewSpicy: 'Spicy & crisp',
      brewAddBoth: 'Add both · ₹{price}',
      brewAddedToast: 'Pairing added to your basket.',
      menuTitle: 'The café menu',
      tabAll: 'All items',
      tabTea: 'Tea',
      tabCoffee: 'Coffee',
      tabSnacks: 'Snacks',
      tabDesserts: 'Desserts',
      tabExtras: 'Extras',
      searchPlaceholder: 'Search the menu',
      chipAll: 'All Items',
      chipFastfood: '🍔 Fast Food',
      chipNew: 'New on the menu',
      chipVegan: '🌱 Vegan Friendly',
      chipSpicy: '🌶️ Spicy Specials',
      chipCold: '❄️ Iced & Cold',
      chipSpecial: '✨ Chef Specials',
      badgeNew: 'New',
      badgeVegan: '🌱 Vegan',
      badgeSpicy: '🌶️ Spicy',
      badgeSpecial: '✨ Chef Special',
      noItemsTitle: 'No matching items found',
      noItemsDesc: 'Try adjusting your search or category filters.',
      btnCustomize: '⚙️ Customize',
      btnAdd: '+ Add',
      rewardsBadge: '⭐ Joy Rewards Club',
      rewardsTitle: 'Drink Chai, Earn Rewards!',
      rewardsDesc: 'Explore café combos and voucher codes. Try CHAI10 for 10% off your basket.',
      rewardsBtn: '🎟️ View My Vouchers & Deals',
      rewardsBalanceLabel: 'CURRENT BALANCE',
      rewardsPointsWord: 'Points',
      rewardsSavedNote: 'Points are saved in this browser.',
      footerDesc: 'Bringing you the finest authentic spices, fresh bakery buns, and hand-pulled filter coffee with love and joy every day.',
      footerLinksTitle: 'Menu Quick Links',
      footerLink1: 'Masala Chai Specials',
      footerLink2: 'South Indian Filter Coffee',
      footerLink3: 'Crispy Samosa & Dips',
      footerLink4: 'Boba & Extra Add-ons',
      footerHoursTitle: 'Operating Hours',
      footerHours1: 'Mon - Fri: 7:00 AM - 11:00 PM',
      footerHours2: 'Sat - Sun: 7:00 AM - 11:30 PM',
      footerVisitTitle: 'Visit Our Café',
      footerAddress: '📍 12 Joy Street, Tiruppur, Cafe Zone, City Center',
      footerPhone: '📞 Order Hotline: +91 9791995197',
      footerBottom: '© 2026 Cup of Joy Café. All Rights Reserved. Built for real-world tea & coffee lovers.',
      customizerTitle: 'Customize {name}',
      customizerTotalLabel: 'Calculated Total',
      customizerAddBtn: '+ Add to Order',
      optServingStyle: 'Select Serving Style',
      optSpiceLevel: 'Spice & Sauce Level',
      optFoodAddons: 'Fast Food Upgrades & Add-ons',
      optServingSize: 'Select Serving Size',
      optSweetness: 'Sweetness & Sugar Level',
      optMilk: 'Milk Choice',
      optDrinkAddons: 'Delicious Add-ons',
      cartHeading: 'Your basket',
      cartEmptyTitle: 'Your order basket is empty',
      cartEmptyDesc: 'Explore our menu & add your favorite chai, coffee or snacks!',
      cartVoucherPrompt: 'Have a voucher code or deal?',
      cartViewVouchers: '🎟️ View My Vouchers',
      couponPlaceholder: 'Enter coupon (e.g. CHAI10)',
      btnApply: 'Apply',
      billSubtotal: 'Item Subtotal',
      billTaxes: 'Tax (5%) & packaging (₹15)',
      billDelivery: 'Delivery fee',
      billDiscount: 'Discount Promo',
      billTotal: 'Grand Total',
      pointsPreview: '🎁 Earn +{pts} Joy Points on this order',
      orderTypeLabel: 'Order type',
      modeTakeaway: 'Takeaway',
      modeDineIn: 'Dine in',
      modeDelivery: 'Delivery (+₹30)',
      custHeading: 'Customer details',
      custNameLabel: 'Full name *',
      custNamePlaceholder: 'Enter your name',
      custPhoneLabel: 'Phone *',
      custPhonePlaceholder: '10-digit number',
      custTableLabel: 'Table no. *',
      custTablePlaceholder: 'e.g. T4',
      custNoteLabel: 'Pickup time',
      custNotePlaceholder: 'e.g. In 15 mins',
      custEmailLabel: 'Email (optional)',
      custEmailPlaceholder: 'you@example.com',
      custAddressLabel: 'Delivery address *',
      custAddressPlaceholder: 'Door no., street, area',
      custLandmarkLabel: 'Landmark',
      custLandmarkPlaceholder: 'Near...',
      custPincodeLabel: 'Pincode *',
      custPincodePlaceholder: '6 digits',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter a valid 10-digit phone number.',
      errEmail: 'Please enter a valid email address.',
      errTable: 'Please enter your table number.',
      errAddress: 'Please enter your delivery address.',
      errPincode: 'Please enter a valid 6-digit pincode.',
      receiptLabelName: 'Name',
      receiptLabelPhone: 'Phone',
      receiptLabelEmail: 'Email',
      receiptLabelTable: 'Table',
      receiptLabelPickup: 'Pickup',
      receiptLabelAddress: 'Address',
      receiptLabelLandmark: 'Landmark',
      receiptLabelPincode: 'Pincode',
      receiptLabelDeliveryFee: 'Delivery fee',
      checkoutBtn: 'Tap to Pay',
      payDefault: 'Razorpay Test Mode',
      payReceiptHint: 'Your payment receipt will appear here after checkout.',
      paySetupPending: 'Checkout is awaiting Razorpay Test Mode setup.',
      payStatusUnavailable: 'Payment status is unavailable. Try again shortly.',
      payPreparing: 'Preparing secure checkout…',
      payCapturePending: 'Payment received. Capture is pending. Check again shortly.',
      payConfirming: 'Confirming your test payment…',
      payConfirmed: 'Test payment confirmed.',
      payVerifyPending: 'Confirmation is pending. Use this button to check payment status again.',
      payClosed: 'Checkout closed. Your basket is saved.',
      payFailed: 'The payment attempt failed. Retry in Razorpay Checkout.',
      payAmountChanged: 'Your basket total has changed. Review it before paying.',
      receiptTitle: 'Payment receipt',
      receiptDemoTitle: 'Previous demo order',
      receiptConfirmed: 'Test payment confirmed · ₹{total}',
      receiptDemoDesc: 'This order was created in the original checkout demo.',
      vouchersTitle: '🎟️ My Vouchers & Bakery Deals',
      vouchersSubtitle: 'Exclusive discounts & bakery combo specials',
      vouchersClubBalance: 'Joy Club Balance',
      vouchersAvailable: 'Points Available',
      vouchersActiveBadge: '🎁 5 Active Deals',
      vouchersTabCombos: '🔥 Bakery Combos',
      vouchersTabCoupons: '🏷️ Discount Cards',
      btnAddCombo: '+ Add Combo',
      btnApplyCard: 'Apply Card',
      toastAdded: 'Added <strong>{name}</strong> to your basket.',
      toastAddedCustom: 'Added custom <strong>{name}</strong> to your basket.',
      toastAddedCombo: '🎉 Added <strong>{name}</strong> to your basket at ₹{price}!',
      toastCouponApplied: 'Voucher <strong>{code}</strong> applied.',
      toastCouponInvalid: 'This code is invalid or your basket total is below its minimum.',
      standardPrep: 'Standard Preparation',
      bakerySpecial: 'Bakery Special',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      closeBasket: 'Close basket'
    },
    ta: {
      brandSubtitle: 'டீ • காபி • ஸ்நாக்ஸ்',
      langHeading: 'மெனு மொழி',
      langHint: 'வார்த்தைகள் & உணவுப் பெயர்கள் உடனே மாறும்',
      langToast: 'வணக்கம்! மெனு தமிழில் மாற்றப்பட்டது',
      navVouchersPts: 'வவுச்சர் ({pts})',
      navReceipt: 'ரசீது',
      navSoundOff: 'ஒலி நிறுத்தம்',
      navSoundOn: 'ஒலி ஆன்',
      navDarkMode: 'இருள் முறை',
      navWarmMode: 'ஒளி முறை',
      navBasket: 'கூடை',
      heroKicker: 'சாய், காபி & கஃபே ஸ்நாக்ஸ்',
      heroTitle: 'நல்ல நாட்கள்<br>ஒரு <em>சிப்பில்</em> தொடங்கும்.',
      heroDesc: 'மசாலா குல்ஹட் சாய், தென்னிந்திய ஃபில்டர் காபி, சூடான கஃபே உணவுகள் — அனைத்தும் உங்களுக்காக.',
      heroExplore: 'மெனு பார்க்க',
      heroFindBrew: 'என் பானம் கண்டுபிடி',
      heroVoucher: '<strong>CHAI10</strong> உடன் 10% தள்ளுபடி',
      heroImgAlt: 'கப் ஆஃப் ஜாய் கஃபே கவுண்டர்',
      brewHeading: 'என் பானம் கண்டுபிடி',
      brewDesc: 'உங்கள் விருப்பத்தைத் தேர்ந்தெடுத்து சிறந்த பானம்-ஸ்நாக்ஸ் ஜோடியைப் பெறுங்கள்.',
      brewCozy: 'சூடான & இதமான',
      brewIced: 'ஜில் & இனிப்பு',
      brewSpicy: 'காரம் & மொறுமொறு',
      brewAddBoth: 'இரண்டையும் சேர் · ₹{price}',
      brewAddedToast: 'ஜோடி உங்கள் கூடையில் சேர்க்கப்பட்டது.',
      menuTitle: 'கஃபே மெனு',
      tabAll: 'அனைத்தும்',
      tabTea: 'டீ',
      tabCoffee: 'காபி',
      tabSnacks: 'ஸ்நாக்ஸ்',
      tabDesserts: 'டெசர்ட்ஸ்',
      tabExtras: 'கூடுதல்',
      searchPlaceholder: 'மெனுவில் தேடுங்கள்',
      chipAll: 'அனைத்தும்',
      chipFastfood: '🍔 ஃபாஸ்ட் ஃபுட்',
      chipNew: 'புதியவை',
      chipVegan: '🌱 வீகன்',
      chipSpicy: '🌶️ காரம்',
      chipCold: '❄️ குளிர்ந்த பானம்',
      chipSpecial: '✨ செஃப் ஸ்பெஷல்',
      badgeNew: 'புதியது',
      badgeVegan: '🌱 வீகன்',
      badgeSpicy: '🌶️ காரம்',
      badgeSpecial: '✨ செஃப் ஸ்பெஷல்',
      noItemsTitle: 'பொருத்தமான உணவு எதுவும் இல்லை',
      noItemsDesc: 'தேடல் அல்லது வடிகட்டிகளை மாற்றி முயற்சிக்கவும்.',
      btnCustomize: '⚙️ மாற்றம்',
      btnAdd: '+ சேர்',
      rewardsBadge: '⭐ ஜாய் ரிவார்ட்ஸ் கிளப்',
      rewardsTitle: 'சாய் குடியுங்கள், புள்ளிகள் வெல்லுங்கள்!',
      rewardsDesc: 'கஃபே காம்போ மற்றும் வவுச்சர் குறியீடுகளைப் பாருங்கள். 10% தள்ளுபடிக்கு CHAI10 பயன்படுத்துங்கள்.',
      rewardsBtn: '🎟️ என் வவுச்சர்கள் & சலுகைகள்',
      rewardsBalanceLabel: 'தற்போதைய இருப்பு',
      rewardsPointsWord: 'புள்ளிகள்',
      rewardsSavedNote: 'புள்ளிகள் இந்த உலாவியில் சேமிக்கப்படுகின்றன.',
      footerDesc: 'சிறந்த மசாலா, புதிய பேக்கரி பன் மற்றும் கைப்பக்குவ ஃபில்டர் காபியை அன்புடனும் மகிழ்ச்சியுடனும் தினமும் வழங்குகிறோம்.',
      footerLinksTitle: 'மெனு இணைப்புகள்',
      footerLink1: 'மசாலா சாய் ஸ்பெஷல்ஸ்',
      footerLink2: 'தென்னிந்திய ஃபில்டர் காபி',
      footerLink3: 'மொறுமொறு சமோசா & சட்னி',
      footerLink4: 'போபா & கூடுதல் பொருட்கள்',
      footerHoursTitle: 'திறந்திருக்கும் நேரம்',
      footerHours1: 'திங்கள் - வெள்ளி: காலை 7:00 - இரவு 11:00',
      footerHours2: 'சனி - ஞாயிறு: காலை 7:00 - இரவு 11:30',
      footerVisitTitle: 'எங்கள் கஃபே முகவரி',
      footerAddress: '📍 12 ஜாய் தெரு, திருப்பூர், கஃபே சோன், சிட்டி சென்டர்',
      footerPhone: '📞 ஆர்டர் எண்: +91 9791995197',
      footerBottom: '© 2026 Cup of Joy Café. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      customizerTitle: '{name} விருப்பப்படி மாற்றுங்கள்',
      customizerTotalLabel: 'மொத்த விலை',
      customizerAddBtn: '+ ஆர்டரில் சேர்',
      optServingStyle: 'பரிமாறும் அளவு',
      optSpiceLevel: 'காரம் & சாஸ் அளவு',
      optFoodAddons: 'கூடுதல் உணவு சேர்க்கைகள்',
      optServingSize: 'பானத்தின் அளவு',
      optSweetness: 'இனிப்பு & சர்க்கரை அளவு',
      optMilk: 'பால் தேர்வு',
      optDrinkAddons: 'சுவையான கூடுதல் சேர்க்கைகள்',
      cartHeading: 'உங்கள் கூடை',
      cartEmptyTitle: 'உங்கள் கூடை காலியாக உள்ளது',
      cartEmptyDesc: 'மெனுவைப் பார்த்து உங்களுக்குப் பிடித்த சாய், காபி அல்லது ஸ்நாக்ஸை சேருங்கள்!',
      cartVoucherPrompt: 'வவுச்சர் குறியீடு உள்ளதா?',
      cartViewVouchers: '🎟️ என் வவுச்சர்கள்',
      couponPlaceholder: 'குறியீடு (உ.ம். CHAI10)',
      btnApply: 'பயன்படுத்து',
      billSubtotal: 'உணவு மொத்தம்',
      billTaxes: 'வரி (5%) & பேக்கிங் (₹15)',
      billDelivery: 'டெலிவரி கட்டணம்',
      billDiscount: 'தள்ளுபடி',
      billTotal: 'மொத்தத் தொகை',
      pointsPreview: '🎁 இந்த ஆர்டரில் +{pts} ஜாய் புள்ளிகள் பெறுவீர்கள்',
      orderTypeLabel: 'ஆர்டர் வகை',
      modeTakeaway: 'பார்சல்',
      modeDineIn: 'இங்கே சாப்பிட',
      modeDelivery: 'டெலிவரி (+₹30)',
      custHeading: 'வாடிக்கையாளர் விவரம்',
      custNameLabel: 'முழுப் பெயர் *',
      custNamePlaceholder: 'உங்கள் பெயர்',
      custPhoneLabel: 'தொலைபேசி *',
      custPhonePlaceholder: '10 இலக்க எண்',
      custTableLabel: 'மேசை எண் *',
      custTablePlaceholder: 'உ.ம். T4',
      custNoteLabel: 'எடுக்கும் நேரம்',
      custNotePlaceholder: 'உ.ம். 15 நிமிடத்தில்',
      custEmailLabel: 'மின்னஞ்சல் (விருப்பம்)',
      custEmailPlaceholder: 'you@example.com',
      custAddressLabel: 'டெலிவரி முகவரி *',
      custAddressPlaceholder: 'வீட்டு எண், தெரு, பகுதி',
      custLandmarkLabel: 'அடையாளம்',
      custLandmarkPlaceholder: 'அருகில்...',
      custPincodeLabel: 'பின்கோடு *',
      custPincodePlaceholder: '6 இலக்கங்கள்',
      errName: 'உங்கள் முழுப் பெயரை உள்ளிடவும்.',
      errPhone: 'சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்.',
      errEmail: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      errTable: 'உங்கள் மேசை எண்ணை உள்ளிடவும்.',
      errAddress: 'உங்கள் டெலிவரி முகவரியை உள்ளிடவும்.',
      errPincode: 'சரியான 6 இலக்க பின்கோடை உள்ளிடவும்.',
      receiptLabelName: 'பெயர்',
      receiptLabelPhone: 'தொலைபேசி',
      receiptLabelEmail: 'மின்னஞ்சல்',
      receiptLabelTable: 'மேசை',
      receiptLabelPickup: 'பார்சல் நேரம்',
      receiptLabelAddress: 'முகவரி',
      receiptLabelLandmark: 'அடையாளம்',
      receiptLabelPincode: 'பின்கோடு',
      receiptLabelDeliveryFee: 'டெலிவரி கட்டணம்',
      checkoutBtn: 'தொட்டு பணம் செலுத்துக',
      payDefault: 'Razorpay டெஸ்ட் முறை',
      payReceiptHint: 'பணம் செலுத்திய பிறகு உங்கள் ரசீது இங்கே காட்டப்படும்.',
      paySetupPending: 'Razorpay டெஸ்ட் அமைப்பு இன்னும் செய்யப்படவில்லை.',
      payStatusUnavailable: 'கட்டண நிலை கிடைக்கவில்லை. சற்று நேரம் கழித்து முயற்சிக்கவும்.',
      payPreparing: 'பாதுகாப்பான கட்டணம் தயாராகிறது…',
      payCapturePending: 'கட்டணம் பெறப்பட்டது. உறுதிப்படுத்தல் நிலுவையில் உள்ளது.',
      payConfirming: 'உங்கள் டெஸ்ட் கட்டணம் உறுதிப்படுத்தப்படுகிறது…',
      payConfirmed: 'டெஸ்ட் கட்டணம் உறுதிப்படுத்தப்பட்டது.',
      payVerifyPending: 'உறுதிப்படுத்தல் நிலுவையில் உள்ளது. மீண்டும் சரிபார்க்கவும்.',
      payClosed: 'கட்டணப் பக்கம் மூடப்பட்டது. உங்கள் கூடை சேமிக்கப்பட்டுள்ளது.',
      payFailed: 'கட்டணம் தோல்வியடைந்தது. Razorpay-இல் மீண்டும் முயற்சிக்கவும்.',
      payAmountChanged: 'கூடையின் தொகை மாறியுள்ளது. செலுத்தும் முன் சரிபார்க்கவும்.',
      receiptTitle: 'கட்டண ரசீது',
      receiptDemoTitle: 'முந்தைய டெமோ ஆர்டர்',
      receiptConfirmed: 'டெஸ்ட் கட்டணம் உறுதி · ₹{total}',
      receiptDemoDesc: 'இந்த ஆர்டர் முந்தைய டெமோவில் உருவாக்கப்பட்டது.',
      vouchersTitle: '🎟️ என் வவுச்சர்கள் & பேக்கரி சலுகைகள்',
      vouchersSubtitle: 'சிறப்பு தள்ளுபடிகள் & பேக்கரி காம்போக்கள்',
      vouchersClubBalance: 'ஜாய் கிளப் இருப்பு',
      vouchersAvailable: 'புள்ளிகள் உள்ளன',
      vouchersActiveBadge: '🎁 5 சலுகைகள்',
      vouchersTabCombos: '🔥 பேக்கரி காம்போ',
      vouchersTabCoupons: '🏷️ தள்ளுபடி கார்டு',
      btnAddCombo: '+ காம்போ சேர்',
      btnApplyCard: 'பயன்படுத்து',
      toastAdded: '<strong>{name}</strong> உங்கள் கூடையில் சேர்க்கப்பட்டது.',
      toastAddedCustom: 'விருப்ப <strong>{name}</strong> உங்கள் கூடையில் சேர்க்கப்பட்டது.',
      toastAddedCombo: '🎉 <strong>{name}</strong> ₹{price}-க்கு கூடையில் சேர்க்கப்பட்டது!',
      toastCouponApplied: 'வவுச்சர் <strong>{code}</strong> பயன்படுத்தப்பட்டது.',
      toastCouponInvalid: 'இந்தக் குறியீடு தவறானது அல்லது குறைந்தபட்சத் தொகை இல்லை.',
      standardPrep: 'வழக்கமான தயாரிப்பு',
      bakerySpecial: 'பேக்கரி ஸ்பெஷல்',
      decreaseQty: 'எண்ணிக்கை குறை',
      increaseQty: 'எண்ணிக்கை கூட்டு',
      closeBasket: 'கூடையை மூடு'
    },
    hi: {
      brandSubtitle: 'चाय • कॉफ़ी • स्नैक्स',
      langHeading: 'मेनू की भाषा',
      langHint: 'टेक्स्ट और व्यंजनों के नाम तुरंत बदलें',
      langToast: 'नमस्ते! मेनू हिंदी में बदल गया',
      navVouchersPts: 'वाउचर ({pts})',
      navReceipt: 'रसीद',
      navSoundOff: 'साउंड बंद',
      navSoundOn: 'साउंड चालू',
      navDarkMode: 'डार्क मोड',
      navWarmMode: 'लाइट मोड',
      navBasket: 'बास्केट',
      heroKicker: 'चाय, कॉफ़ी और कैफ़े बाइट्स',
      heroTitle: 'अच्छे दिन<br>एक <em>चुस्की</em> से शुरू हों।',
      heroDesc: 'मसाला कुल्हड़ चाय, साउथ इंडियन फ़िल्टर कॉफ़ी और किचन से गरमा-गरम स्नैक्स।',
      heroExplore: 'मेनू देखें',
      heroFindBrew: 'मेरी पसंद खोजें',
      heroVoucher: '<strong>CHAI10</strong> पर 10% की छूट',
      heroImgAlt: 'कप ऑफ़ जॉय कैफ़े काउंटर',
      brewHeading: 'मेरी पसंद खोजें',
      brewDesc: 'अपना मूड चुनें और सही ड्रिंक व स्नैक की जोड़ी पाएँ।',
      brewCozy: 'गरम और आरामदायक',
      brewIced: 'ठंडा और मीठा',
      brewSpicy: 'तीखा और कुरकुरा',
      brewAddBoth: 'दोनों जोड़ें · ₹{price}',
      brewAddedToast: 'कॉम्बो आपकी बास्केट में जुड़ गया।',
      menuTitle: 'कैफ़े मेनू',
      tabAll: 'सभी आइटम',
      tabTea: 'चाय',
      tabCoffee: 'कॉफ़ी',
      tabSnacks: 'स्नैक्स',
      tabDesserts: 'डेज़र्ट',
      tabExtras: 'एक्स्ट्रा',
      searchPlaceholder: 'मेनू में खोजें',
      chipAll: 'सभी आइटम',
      chipFastfood: '🍔 फ़ास्ट फ़ूड',
      chipNew: 'नए आइटम',
      chipVegan: '🌱 वीगन',
      chipSpicy: '🌶️ तीखा स्पेशल',
      chipCold: '❄️ ठंडे पेय',
      chipSpecial: '✨ शेफ़ स्पेशल',
      badgeNew: 'नया',
      badgeVegan: '🌱 वीगन',
      badgeSpicy: '🌶️ तीखा',
      badgeSpecial: '✨ शेफ़ स्पेशल',
      noItemsTitle: 'कोई आइटम नहीं मिला',
      noItemsDesc: 'अपनी खोज या फ़िल्टर बदलकर फिर से देखें।',
      btnCustomize: '⚙️ कस्टमाइज़',
      btnAdd: '+ जोड़ें',
      rewardsBadge: '⭐ जॉय रिवॉर्ड्स क्लब',
      rewardsTitle: 'चाय पिएँ, रिवॉर्ड्स पाएँ!',
      rewardsDesc: 'कैफ़े कॉम्बो और वाउचर कोड देखें। 10% छूट के लिए CHAI10 इस्तेमाल करें।',
      rewardsBtn: '🎟️ मेरे वाउचर और ऑफ़र',
      rewardsBalanceLabel: 'वर्तमान बैलेंस',
      rewardsPointsWord: 'पॉइंट्स',
      rewardsSavedNote: 'पॉइंट्स इस ब्राउज़र में सहेजे जाते हैं।',
      footerDesc: 'बेहतरीन मसाले, ताज़ा बेकरी बन और असली फ़िल्टर कॉफ़ी — हर दिन प्यार और खुशी के साथ।',
      footerLinksTitle: 'त्वरित मेनू लिंक',
      footerLink1: 'मसाला चाय स्पेशल',
      footerLink2: 'साउथ इंडियन फ़िल्टर कॉफ़ी',
      footerLink3: 'कुरकुरा समोसा और चटनी',
      footerLink4: 'बोबा और एक्स्ट्रा ऐड-ऑन',
      footerHoursTitle: 'खुलने का समय',
      footerHours1: 'सोम - शुक्र: सुबह 7:00 - रात 11:00',
      footerHours2: 'शनि - रवि: सुबह 7:00 - रात 11:30',
      footerVisitTitle: 'हमारे कैफ़े आएँ',
      footerAddress: '📍 12 जॉय स्ट्रीट, तिरुप्पुर, कैफ़े ज़ोन, सिटी सेंटर',
      footerPhone: '📞 ऑर्डर हॉटलाइन: +91 9791995197',
      footerBottom: '© 2026 Cup of Joy Café. सर्वाधिकार सुरक्षित।',
      customizerTitle: '{name} को कस्टमाइज़ करें',
      customizerTotalLabel: 'कुल मूल्य',
      customizerAddBtn: '+ ऑर्डर में जोड़ें',
      optServingStyle: 'सर्विंग साइज़ चुनें',
      optSpiceLevel: 'मसाला और सॉस स्तर',
      optFoodAddons: 'एक्स्ट्रा फ़ूड ऐड-ऑन',
      optServingSize: 'साइज़ चुनें',
      optSweetness: 'मिठास का स्तर',
      optMilk: 'दूध का विकल्प',
      optDrinkAddons: 'स्वादिष्ट ऐड-ऑन',
      cartHeading: 'आपकी बास्केट',
      cartEmptyTitle: 'आपकी बास्केट खाली है',
      cartEmptyDesc: 'मेनू देखें और अपनी पसंदीदा चाय, कॉफ़ी या स्नैक्स जोड़ें!',
      cartVoucherPrompt: 'क्या आपके पास वाउचर कोड है?',
      cartViewVouchers: '🎟️ मेरे वाउचर देखें',
      couponPlaceholder: 'कूपन डालें (जैसे CHAI10)',
      btnApply: 'लागू करें',
      billSubtotal: 'आइटम कुल',
      billTaxes: 'टैक्स (5%) और पैकिंग (₹15)',
      billDelivery: 'डिलीवरी शुल्क',
      billDiscount: 'छूट',
      billTotal: 'कुल देय राशि',
      pointsPreview: '🎁 इस ऑर्डर पर +{pts} जॉय पॉइंट्स पाएँ',
      orderTypeLabel: 'ऑर्डर प्रकार',
      modeTakeaway: 'टेकअवे',
      modeDineIn: 'यहाँ बैठकर खाएँ',
      modeDelivery: 'डिलीवरी (+₹30)',
      custHeading: 'ग्राहक विवरण',
      custNameLabel: 'पूरा नाम *',
      custNamePlaceholder: 'अपना नाम लिखें',
      custPhoneLabel: 'फ़ोन *',
      custPhonePlaceholder: '10 अंकों का नंबर',
      custTableLabel: 'टेबल नं. *',
      custTablePlaceholder: 'जैसे T4',
      custNoteLabel: 'पिकअप समय',
      custNotePlaceholder: 'जैसे 15 मिनट में',
      custEmailLabel: 'ईमेल (वैकल्पिक)',
      custEmailPlaceholder: 'you@example.com',
      custAddressLabel: 'डिलीवरी पता *',
      custAddressPlaceholder: 'मकान नं., गली, क्षेत्र',
      custLandmarkLabel: 'लैंडमार्क',
      custLandmarkPlaceholder: 'पास में...',
      custPincodeLabel: 'पिनकोड *',
      custPincodePlaceholder: '6 अंक',
      errName: 'कृपया अपना पूरा नाम लिखें।',
      errPhone: 'कृपया सही 10 अंकों का फ़ोन नंबर लिखें।',
      errEmail: 'कृपया सही ईमेल पता लिखें।',
      errTable: 'कृपया अपना टेबल नंबर लिखें।',
      errAddress: 'कृपया अपना डिलीवरी पता लिखें।',
      errPincode: 'कृपया सही 6 अंकों का पिनकोड लिखें।',
      receiptLabelName: 'नाम',
      receiptLabelPhone: 'फ़ोन',
      receiptLabelEmail: 'ईमेल',
      receiptLabelTable: 'टेबल',
      receiptLabelPickup: 'पिकअप',
      receiptLabelAddress: 'पता',
      receiptLabelLandmark: 'लैंडमार्क',
      receiptLabelPincode: 'पिनकोड',
      receiptLabelDeliveryFee: 'डिलीवरी शुल्क',
      checkoutBtn: 'टैप करके भुगतान करें',
      payDefault: 'Razorpay टेस्ट मोड',
      payReceiptHint: 'भुगतान के बाद आपकी रसीद यहाँ दिखेगी।',
      paySetupPending: 'चेकआउट के लिए Razorpay टेस्ट मोड सेटअप बाकी है।',
      payStatusUnavailable: 'भुगतान स्थिति अभी उपलब्ध नहीं है। बाद में प्रयास करें।',
      payPreparing: 'सुरक्षित चेकआउट तैयार हो रहा है…',
      payCapturePending: 'भुगतान मिल गया। पुष्टि लंबित है, थोड़ी देर में जाँचें।',
      payConfirming: 'आपके टेस्ट भुगतान की पुष्टि हो रही है…',
      payConfirmed: 'टेस्ट भुगतान सफल रहा।',
      payVerifyPending: 'पुष्टि लंबित है। दोबारा जाँचने के लिए इस बटन को दबाएँ।',
      payClosed: 'चेकआउट बंद किया गया। आपकी बास्केट सहेजी गई है।',
      payFailed: 'भुगतान विफल हुआ। Razorpay में दोबारा प्रयास करें।',
      payAmountChanged: 'बास्केट की राशि बदल गई है। भुगतान से पहले जाँच लें।',
      receiptTitle: 'भुगतान रसीद',
      receiptDemoTitle: 'पिछला डेमो ऑर्डर',
      receiptConfirmed: 'टेस्ट भुगतान सफल · ₹{total}',
      receiptDemoDesc: 'यह ऑर्डर पिछले डेमो चेकआउट में बनाया गया था।',
      vouchersTitle: '🎟️ मेरे वाउचर और बेकरी ऑफ़र',
      vouchersSubtitle: 'खास छूट और बेकरी कॉम्बो स्पेशल',
      vouchersClubBalance: 'जॉय क्लब बैलेंस',
      vouchersAvailable: 'पॉइंट्स उपलब्ध',
      vouchersActiveBadge: '🎁 5 सक्रिय ऑफ़र',
      vouchersTabCombos: '🔥 बेकरी कॉम्बो',
      vouchersTabCoupons: '🏷️ डिस्काउंट कार्ड',
      btnAddCombo: '+ कॉम्बो जोड़ें',
      btnApplyCard: 'लागू करें',
      toastAdded: '<strong>{name}</strong> आपकी बास्केट में जुड़ गया।',
      toastAddedCustom: 'कस्टम <strong>{name}</strong> आपकी बास्केट में जुड़ गया।',
      toastAddedCombo: '🎉 <strong>{name}</strong> ₹{price} में बास्केट में जुड़ गया!',
      toastCouponApplied: 'वाउचर <strong>{code}</strong> लागू हो गया।',
      toastCouponInvalid: 'यह कोड अमान्य है या आपकी बास्केट राशि न्यूनतम सीमा से कम है।',
      standardPrep: 'सामान्य तैयारी',
      bakerySpecial: 'बेकरी स्पेशल',
      decreaseQty: 'मात्रा घटाएँ',
      increaseQty: 'मात्रा बढ़ाएँ',
      closeBasket: 'बास्केट बंद करें'
    }
  };

  const ITEMS = {
    t1: {
      ta: ['குல்ஹட் மசாலா சாய்', 'ஏலக்காய், இஞ்சி, கிராம்பு மற்றும் இலவங்கப்பட்டையுடன் மண் குவளையில் சூடாக பரிமாறப்படும் மசாலா சாய்.'],
      hi: ['कुल्हड़ मसाला चाय', 'इलायची, अदरक, लौंग और दालचीनी के साथ मिट्टी के कुल्हड़ में गरमा-गरम मसाला चाय।']
    },
    t2: {
      ta: ['இஞ்சி ஏலக்காய் சாய்', 'புதிய இஞ்சி மற்றும் மணமான பச்சை ஏலக்காயுடன் காய்ச்சிய அசாம் பிளாக் டீ.'],
      hi: ['अदरक इलायची चाय', 'ताज़े अदरक और खुशबूदार हरी इलायची के साथ उबाली गई असम ब्लैक चाय।']
    },
    t3: {
      ta: ['ஹைபிஸ்கஸ் புதினா ஐஸ் டீ', 'உலர் செம்பருத்தி இதழ்கள், புதினா, எலுமிச்சை மற்றும் தேன் சேர்த்த குளிர்ந்த டீ.'],
      hi: ['हिबिस्कस मिंट आइस्ड टी', 'गुड़हल की पंखुड़ियों, पुदीना, नींबू और शहद से बनी ठंडी ताज़गी भरी चाय।']
    },
    t4: {
      ta: ['காஷ்மீரி குங்குமப்பூ கெஹ்வா', 'குங்குமப்பூ, ஏலக்காய் மற்றும் பாதாம் துருவல் சேர்த்த பாரம்பரிய காஷ்மீரி கிரீன் டீ.'],
      hi: ['कश्मीरी केसर कहवा', 'केसर के रेशे, हरी इलायची और बादाम के साथ पारंपरिक कश्मीरी ग्रीन टी।']
    },
    t5: {
      ta: ['மட்சா கிரீன் டீ லேட்டே', 'ஜப்பானிய மட்சா பொடியுடன் சூடான ஓட் பால் மற்றும் ஆர்கானிக் சிரப் கலந்தது.'],
      hi: ['माचा ग्रीन टी लाटे', 'प्रीमियम जापानी माचा के साथ गरम ओट मिल्क और ऑर्गेनिक सिरप।']
    },
    c1: {
      ta: ['தென்னிந்திய ஃபில்டர் காபி', 'பித்தளை ஃபில்டரில் வடிந்த 80:20 காபி, நுரைக்கும் சூடான பாலுடன்.'],
      hi: ['साउथ इंडियन फ़िल्टर कॉफ़ी', 'पीतल के फ़िल्टर से धीमे तैयार 80:20 कॉफ़ी और झागदार गरम दूध।']
    },
    c2: {
      ta: ['கேரமல் கோல்ட் ப்ரூ ஃப்ளோட்', '16 மணி நேரம் ஊறவைத்த கோல்ட் ப்ரூ, கேரமல் மற்றும் வெண்ணிலா கிரீம் டாப்பிங்குடன்.'],
      hi: ['कैरेमल कोल्ड ब्रू फ़्लोट', '16 घंटे धीमे ब्रू की हुई कॉफ़ी, साल्टेड कैरेमल और वेनिला क्रीम के साथ।']
    },
    c3: {
      ta: ['ஹேசல்நட் கேப்புச்சினோ', 'டபுள் எஸ்பிரெஸ்ஸோ, பட்டுப் போன்ற பால் நுரை மற்றும் வறுத்த ஹேசல்நட் மணம்.'],
      hi: ['हेज़लनट कैपुचीनो', 'डबल एस्प्रेसो शॉट, क्रीमी मिल्क फ़ोम और भुने हेज़लनट का स्वाद।']
    },
    c4: {
      ta: ['வியட்நாம் ஐஸ் காபி', 'அடர் காபியுடன் இனிப்பு கண்டன்ஸ்டு மில்க் மற்றும் ஐஸ் சேர்த்த சிறப்பு பானம்.'],
      hi: ['वियतनामी आइस्ड कॉफ़ी', 'कड़क रोबस्टा कॉफ़ी, मीठे कंडेंस्ड मिल्क और कुचली बर्फ़ के साथ।']
    },
    c5: {
      ta: ['மோக்கா ஃபட்ஜ் ஃப்ரேப்பே', 'எஸ்பிரெஸ்ஸோ, டார்க் கோகோ, குளிர்ந்த பால் மற்றும் விப்ட் கிரீம் கலந்த சுவை.'],
      hi: ['मोका फ़ज फ़्रैपे', 'एस्प्रेसो, डार्क कोको फ़ज, ठंडा दूध और ऊपर से व्हीप्ड क्रीम।']
    },
    s1: {
      ta: ['மொறுமொறு மசாலா சமோசா (2)', 'மசாலா உருளைக்கிழங்கு மற்றும் பட்டாணி நிரப்பிய சமோசா, புதினா & புளி சட்னியுடன்.'],
      hi: ['कुरकुरा मसाला समोसा (2 पीस)', 'मसालेदार आलू और मटर से भरा समोसा, पुदीना और इमली चटनी के साथ।']
    },
    s2: {
      ta: ['மும்பை பன் மஸ்கா', 'சூடான மென்மையான பேக்கரி பன், நிறைய வெண்ணெய் மற்றும் லேசான சாய் மசாலா.'],
      hi: ['मुंबई बन मस्का', 'गरम मुलायम बेकरी बन, भरपूर नमकीन मक्खन और हल्की इलायची।']
    },
    s3: {
      ta: ['ஹாட் சீஸ் வடா பாவ்', 'பூண்டு சட்னி மற்றும் உருகிய சீஸுடன் பரிமாறப்படும் மும்பை ஸ்டைல் வடா பாவ்.'],
      hi: ['हॉट चीज़ वड़ा पाव', 'लहसुन चटनी और पिघले चीज़ के साथ गरमा-गरम मुंबई स्टाइल वड़ा पाव।']
    },
    s4: {
      ta: ['பெரி பெரி ட்ரஃபிள் ஃப்ரைஸ்', 'பெரி பெரி மசாலா தூவிய மொறுமொறு உருளைக்கிழங்கு ஃப்ரைஸ் மற்றும் மயோனைஸ்.'],
      hi: ['पेरी पेरी ट्रफ़ल फ़्राइज़', 'पेरी-पेरी मसाले में लिपटी कुरकुरी फ़्राइज़ और गार्लिक मयो डिप।']
    },
    s5: {
      ta: ['வார்ம் நூடெல்லா க்ரோய்சன்ட்', '27 அடுக்கு ஃபிரெஞ்ச் பட்டர் க்ரோய்சன்டில் சூடான நூடெல்லா நிரப்பப்பட்டது.'],
      hi: ['वॉर्म न्यूटेला क्रॉइसैंट', 'ताज़ा बेक्ड मक्खन वाली क्रॉइसैंट, अंदर से गरम क्रीमी न्यूटेला से भरी हुई।']
    },
    s6: {
      ta: ['கிரிஸ்பி பனீர் மக்கனி பர்கர்', 'மொறுமொறு பனீர் பேட்டி, மக்கனி கிரேவி, லெட்டூஸ் மற்றும் உருகிய சீஸ்.'],
      hi: ['क्रिस्पी पनीर मखनी बर्गर', 'कुरकुरी पनीर पैटी, मखनी ग्रेवी, लेट्यूस और पिघले चीज़ के साथ।']
    },
    s7: {
      ta: ['கிரிஸ்பி குர்குரே மோமோஸ் (6)', 'மிக மொறுமொறுவென பொரித்த காய்கறி மோமோஸ், காரமான ஷெஸ்வான் சட்னியுடன்.'],
      hi: ['क्रिस्पी कुरकुरे मोमोज़ (6 पीस)', 'कॉर्नफ़्लेक्स कोटिंग में तले सब्ज़ी मोमोज़, तीखी शेज़वान चटनी के साथ।']
    },
    s8: {
      ta: ['சீஸ் கார்ன் கிளப் சாண்ட்விச்', 'சோளம், குடைமிளகாய் மற்றும் நிறைந்த மொசரெல்லா சீஸுடன் 3-அடுக்கு கிரில்டு டோஸ்ட்.'],
      hi: ['चीज़ी कॉर्न क्लब सैंडविच', 'स्वीट कॉर्न, शिमला मिर्च और भरपूर चीज़ वाला तीन-लेयर ग्रिल्ड टोस्ट।']
    },
    s9: {
      ta: ['லோடட் சீஸ் நாச்சோஸ்', 'மொறுமொறு நாச்சோஸில் சூடான சீஸ் சாஸ், சல்சா மற்றும் ஜலபீனோ.'],
      hi: ['लोडेड चीज़ नाचोज़', 'कुरकुरे नाचोज़ पर गरम चीज़ सॉस, ताज़ा साल्सा और जैलापीनो।']
    },
    s10: {
      ta: ['கிரிஸ்பி வெஜ் பாப்பர்ஸ் காம்போ', 'உருகும் சீஸ் பாப்பர்ஸ், உப்பு ஃப்ரைஸ் மற்றும் சிப்போட்டில் மயோ டிப்.'],
      hi: ['क्रिस्पी वेज पॉपर्स कॉम्बो', 'चीज़ी हर्ब पॉपर्स के साथ सुनहरी फ़्राइज़ और चिपोटल मयो डिप।']
    },
    s11: {
      ta: ['தந்தூரி பனீர் காத்தி ரோல்', 'தந்தூரி பனீர், குடைமிளகாய் மற்றும் புதினா சட்னி சுற்றிய ஃப்ளேக்கி பரோட்டா ரோல்.'],
      hi: ['तंदूरी पनीर काठी रोल', 'स्मोकी तंदूरी पनीर, शिमला मिर्च और पुदीना चटनी के साथ पराठा रोल।']
    },
    e1: {
      ta: ['எக்ஸ்ட்ரா எஸ்பிரெஸ்ஸோ ஷாட்', 'உங்கள் காபிக்கு கூடுதல் வீரியம் தரும் 100% அரபிகா காபி ஷாட்.'],
      hi: ['एक्स्ट्रा एस्प्रेसो शॉट', 'आपकी कॉफ़ी को और कड़क बनाने के लिए 100% अरेबिका शॉट।']
    },
    e2: {
      ta: ['ஓட் / பாதாம் பால் மாற்றம்', 'டீ அல்லது காபிக்கான கிரீமி வீகன் பால் விருப்பம்.'],
      hi: ['ओट / बादाम मिल्क विकल्प', 'किसी भी चाय या कॉफ़ी के लिए क्रीमी प्लांट-बेस्ड दूध।']
    },
    e3: {
      ta: ['கேரமல் சிரப் ஷாட்', 'வெண்ணிலா மணத்துடன் இயற்கை கேரமல் சிரப் சுவை.'],
      hi: ['कैरेमल सिरप शॉट', 'असली गन्ने की चीनी और वेनिला वाला मीठा कैरेमल सिरप।']
    },
    e4: {
      ta: ['சுவையான போபா முத்துக்கள்', 'ஐஸ் டீ மற்றும் கோல்ட் காபிக்கான பிரவுன் சுகர் போபா முத்துக்கள்.'],
      hi: ['च्यूई बोबा पर्ल्स', 'आइस्ड टी और कोल्ड कॉफ़ी के लिए ब्राउन शुगर टैपिओका पर्ल्स।']
    },
    e5: {
      ta: ['இனிப்பு & புதினா சட்னி டூவோ', 'சமோசா மற்றும் ஸ்நாக்ஸுக்கு கூடுதல் புதினா & புளி சட்னி.'],
      hi: ['मीठी और पुदीना चटनी जोड़ी', 'समोसा और स्नैक्स के लिए अतिरिक्त पुदीना व इमली चटनी।']
    },
    c6: {
      ta: ['ஐஸ் பிஸ்தா லேட்டே', 'எஸ்பிரெஸ்ஸோ, குளிர்ந்த பால் மற்றும் கிரீமி பிஸ்தா சுவை ஐஸுடன்.'],
      hi: ['आइस्ड पिस्ता लाटे', 'बर्फ़ पर एस्प्रेसो, ठंडा दूध और क्रीमी पिस्ता स्वाद।']
    },
    t6: {
      ta: ['ஸ்பார்க்லிங் பீச் ஐஸ் டீ', 'பீச் மற்றும் குளிர்ந்த பிளாக் டீயுடன் புத்துணர்வான சோடா டாப்.'],
      hi: ['स्पार्कलिंग पीच आइस्ड टी', 'आड़ू और ठंडी ब्लैक टी के ऊपर हल्का स्पार्कलिंग वॉटर।']
    },
    s12: {
      ta: ['பனீர் டிக்கா மெல்ட்', 'உருகிய சீஸ் மற்றும் பச்சை சட்னியுடன் டோஸ்ட் செய்த பனீர் டிக்கா சாண்ட்விச்.'],
      hi: ['पनीर टिक्का मेल्ट', 'पिघले चीज़ और हरी चटनी के साथ ग्रिल्ड पनीर टिक्का सैंडविच।']
    },
    s13: {
      ta: ['லோடட் மக்கனி ஃப்ரைஸ்', 'கிரீமி மக்கனி சாஸ் மற்றும் வெங்காயத் தாளுடன் மொறுமொறு ஃப்ரைஸ்.'],
      hi: ['लोडेड मखनी फ़्राइज़', 'क्रीमी मखनी सॉस और हरे प्याज़ के साथ कुरकुरी फ़्राइज़।']
    },
    d1: {
      ta: ['வார்ம் பிரவுனி சன்டே', 'சூடான சாக்லேட் பிரவுனியுடன் வெண்ணிலா ஐஸ்கிரீம் ஸ்கூப்.'],
      hi: ['वॉर्म ब्राउनी संडे', 'गरम फ़जी चॉकलेट ब्राउनी के ऊपर वेनिला आइसक्रीम।']
    },
    d2: {
      ta: ['சீ சால்ட் சாக்லேட் குக்கி', 'டார்க் சாக்லேட் துண்டுகள் மற்றும் லேசான உப்பு தூவிய மென்மையான குக்கி.'],
      hi: ['सी सॉल्ट चॉकलेट कुकी', 'डार्क चॉकलेट चंक्स और सी सॉल्ट वाली सॉफ्ट कुकी।']
    }
  };

  const COMBOS = {
    combo_1: {
      ta: ['காலை ஜாய் பேக்கரி காம்போ', '🔥 சிறந்த பேக்கரி காம்போ', '1x குல்ஹட் சாய் + 1x பன் மஸ்கா + 1x சாக்லேட் குக்கி'],
      hi: ['मॉर्निंग जॉय बेकरी कॉम्बो', '🔥 बेस्टसेलर बेकरी कॉम्बो', '1x कुल्हड़ चाय + 1x बन मस्का + 1x चॉकलेट कुकी']
    },
    combo_2: {
      ta: ['காபி & க்ரோய்சன்ட் டிலைட்', '🥐 புதிய ஓவன் பேக்', '1x தென்னிந்திய ஃபில்டர் காபி + 1x நூடெல்லா க்ரோய்சன்ட்'],
      hi: ['कॉफ़ी और क्रॉइसैंट डिलाइट', '🥐 ताज़ा ओवन बेक्ड', '1x फ़िल्टर कॉफ़ी + 1x वॉर्म न्यूटेला क्रॉइसैंट']
    },
    combo_3: {
      ta: ['மாலை ஹை-டீ சமோசா விருந்து', '🍵 ஹை-டீ ஸ்பெஷல்', '2x குல்ஹட் சாய் + 2x சமோசா + சட்னி டூவோ'],
      hi: ['इवनिंग हाई-टी समोसा दावत', '🍵 हाई-टी स्पेशल', '2x कुल्हड़ चाय + 2x समोसा + चटनी जोड़ी']
    },
    combo_4: {
      ta: ['சீஸி ஃபாஸ்ட் ஃபுட் விருந்து', '🍔 ஃபாஸ்ட் ஃபுட் சேவர்', '1x பனீர் மக்கனி பர்கர் + 1x பெரி பெரி ஃப்ரைஸ் + 1x கூல் டிரிங்க்'],
      hi: ['चीज़ी फ़ास्ट फ़ूड दावत', '🍔 फ़ास्ट फ़ूड सेवर', '1x पनीर मखनी बर्गर + 1x पेरी पेरी फ़्राइज़ + 1x कोल्ड ड्रिंक']
    },
    combo_5: {
      ta: ['மோமோஸ் & போபா டீ காம்போ', '✨ ஸ்ட்ரீட் ஸ்பெஷல்', '1x குர்குரே மோமோஸ் (6) + 1x ஹைபிஸ்கஸ் போபா ஐஸ் டீ'],
      hi: ['मोमोज़ और बोबा टी कॉम्बो', '✨ यूथ स्ट्रीट स्पेशल', '1x कुरकुरे मोमोज़ (6) + 1x हिबिस्कस बोबा आइस्ड टी']
    }
  };

  const COUPONS = {
    BAKERY50: {
      ta: ['பேக்கரி வவுச்சர்', '₹99 அல்லது அதற்கு மேற்பட்ட ஆர்டரில் ₹45 தள்ளுபடி.', 'குறைந்தது ₹99'],
      hi: ['बेकरी वाउचर', '₹99 या अधिक की बास्केट पर ₹45 की छूट।', 'न्यूनतम ऑर्डर ₹99']
    },
    JOY40: {
      ta: ['₹40 காம்போ தள்ளுபடி கார்டு', '₹120 அல்லது அதற்கு மேற்பட்ட ஆர்டரில் ₹40 தள்ளுபடி.', 'குறைந்தது ₹120'],
      hi: ['₹40 फ़्लैट कॉम्बो कार्ड', '₹120 या अधिक की बास्केट पर ₹40 की छूट।', 'न्यूनतम ऑर्डर ₹120']
    },
    FREECOOKIE: {
      ta: ['குக்கி ட்ரீட் வவுச்சர்', '₹59 அல்லது அதற்கு மேற்பட்ட ஆர்டரில் ₹35 தள்ளுபடி.', 'குறைந்தது ₹59'],
      hi: ['कुकी ट्रीट वाउचर', '₹59 या अधिक की बास्केट पर ₹35 की छूट।', 'न्यूनतम ऑर्डर ₹59']
    },
    CHAI10: {
      ta: ['10% வரவேற்பு தள்ளுபடி', 'குறைந்தபட்ச தொகை ஏதுமில்லை — மொத்த ஆர்டரில் உடனடி 10% தள்ளுபடி.', 'குறைந்தபட்சம் இல்லை'],
      hi: ['10% स्वागत छूट', 'बिना किसी न्यूनतम राशि के पूरी बास्केट पर तुरंत 10% की छूट।', 'कोई न्यूनतम नहीं']
    }
  };

  const OPTION_LABELS = {
    'Standard': { ta: 'வழக்கம்', hi: 'सामान्य' },
    'Loaded Double (+₹35)': { ta: 'லோடட் டபுள் (+₹35)', hi: 'लोडेड डबल (+₹35)' },
    'Mild': { ta: 'குறைந்த காரம்', hi: 'हल्का तीखा' },
    'Medium': { ta: 'நடுத்தர காரம்', hi: 'मध्यम तीखा' },
    '🔥 Schezwan (+₹10)': { ta: '🔥 ஷெஸ்வான் (+₹10)', hi: '🔥 शेज़वान (+₹10)' },
    'Regular': { ta: 'சிறியது', hi: 'रेगुलर' },
    'Medium (+₹20)': { ta: 'நடுத்தரம் (+₹20)', hi: 'मीडियम (+₹20)' },
    'Large (+₹40)': { ta: 'பெரியது (+₹40)', hi: 'लार्ज (+₹40)' },
    '0% Sugar': { ta: '0% சர்க்கரை', hi: '0% चीनी' },
    '50% Less': { ta: '50% குறைவு', hi: '50% कम' },
    '100% Std': { ta: '100% வழக்கம்', hi: '100% सामान्य' },
    'Jaggery (+₹10)': { ta: 'வெல்லம் (+₹10)', hi: 'गुड़ (+₹10)' },
    'Dairy': { ta: 'சாதாரண பால்', hi: 'सामान्य दूध' },
    'Oat (+₹30)': { ta: 'ஓட் (+₹30)', hi: 'ओट (+₹30)' },
    'Almond (+₹30)': { ta: 'பாதாம் (+₹30)', hi: 'बादाम (+₹30)' },
    '🧀 Extra Melted Cheese Slice (+₹20)': { ta: '🧀 கூடுதல் சீஸ் ஸ்லைஸ் (+₹20)', hi: '🧀 एक्स्ट्रा चीज़ स्लाइस (+₹20)' },
    '🍟 Small Peri Peri Fries Side (+₹49)': { ta: '🍟 சிறிய பெரி பெரி ஃப்ரைஸ் (+₹49)', hi: '🍟 छोटी पेरी पेरी फ़्राइज़ (+₹49)' },
    '🥫 Extra Garlic Mayo & Chutney Dip (+₹15)': { ta: '🥫 கூடுதல் மயோ & சட்னி (+₹15)', hi: '🥫 एक्स्ट्रा मयो और चटनी (+₹15)' },
    '🧋 Chewy Boba Pearls (+₹40)': { ta: '🧋 போபா முத்துக்கள் (+₹40)', hi: '🧋 बोबा पर्ल्स (+₹40)' },
    '☕ Extra Espresso Shot (+₹35)': { ta: '☕ எக்ஸ்ட்ரா எஸ்பிரெஸ்ஸோ (+₹35)', hi: '☕ एक्स्ट्रा एस्प्रेसो (+₹35)' },
    '🍨 Whipped Cream Topping (+₹25)': { ta: '🍨 விப்ட் கிரீம் (+₹25)', hi: '🍨 व्हीप्ड क्रीम (+₹25)' }
  };

  let currentLang = (() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return LANGUAGES.some(l => l.code === saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  })();

  function getLang() {
    return currentLang;
  }

  function getMeta(code = currentLang) {
    return LANGUAGES.find(l => l.code === code) || LANGUAGES[0];
  }

  function t(key, vars = {}) {
    const dict = UI[currentLang] || UI.en;
    let text = dict[key] ?? UI.en[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, v);
    }
    return text;
  }

  function itemName(item) {
    if (currentLang === 'en') return item.name;
    return ITEMS[item.id]?.[currentLang]?.[0] || item.name;
  }

  function itemSubtitle(item) {
    if (currentLang === 'en') return item.subtitle;
    return item.name;
  }

  function itemDesc(item) {
    if (currentLang === 'en') return item.desc;
    return ITEMS[item.id]?.[currentLang]?.[1] || item.desc;
  }

  function comboText(combo) {
    if (currentLang === 'en') {
      return { name: combo.name, badge: combo.badge, items: combo.items };
    }
    const tr = COMBOS[combo.id]?.[currentLang];
    return tr ? { name: tr[0], badge: tr[1], items: tr[2] } : { name: combo.name, badge: combo.badge, items: combo.items };
  }

  function couponText(coupon) {
    if (currentLang === 'en') {
      return { title: coupon.title, desc: coupon.desc, minOrder: coupon.minOrder };
    }
    const tr = COUPONS[coupon.code]?.[currentLang];
    return tr ? { title: tr[0], desc: tr[1], minOrder: tr[2] } : { title: coupon.title, desc: coupon.desc, minOrder: coupon.minOrder };
  }

  function optionLabel(englishLabel) {
    if (currentLang === 'en') return englishLabel;
    return OPTION_LABELS[englishLabel]?.[currentLang] || englishLabel;
  }

  function badgeLabel(tag) {
    if (tag === 'new') return t('badgeNew');
    if (tag === 'vegan') return t('badgeVegan');
    if (tag === 'spicy') return t('badgeSpicy');
    if (tag === 'special') return t('badgeSpecial');
    return '';
  }

  function applyStaticDOM() {
    document.documentElement.lang = currentLang;
    document.title = getMeta().title;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      el.alt = t(el.dataset.i18nAlt);
    });

    const langShort = document.getElementById('langCurrentShort');
    if (langShort) langShort.textContent = getMeta().short;
    document.querySelectorAll('.lang-option').forEach(btn => {
      btn.setAttribute('aria-checked', String(btn.dataset.lang === currentLang));
    });
  }

  function setLang(code) {
    if (!LANGUAGES.some(l => l.code === code)) return false;
    currentLang = code;
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage errors
    }
    applyStaticDOM();
    return true;
  }

  return {
    LANGUAGES,
    getLang,
    setLang,
    getMeta,
    t,
    itemName,
    itemSubtitle,
    itemDesc,
    comboText,
    couponText,
    optionLabel,
    badgeLabel,
    applyStaticDOM
  };
})();
