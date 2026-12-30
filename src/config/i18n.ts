import type { LanguageCode } from '@/stores/usePreferencesStore';

export const LANGUAGE_OPTIONS: Array<{
  code: LanguageCode;
  shortLabel: string;
  label: string;
}> = [
  { code: 'en', shortLabel: 'EN', label: 'English / Hinglish' },
  { code: 'hi', shortLabel: 'हिं', label: 'हिन्दी (Hindi)' },
  { code: 'mr', shortLabel: 'मरा', label: 'मराठी (Marathi)' },
  { code: 'te', shortLabel: 'తె', label: 'తెలుగు (Telugu)' },
];

export interface TranslationStrings {
  brandSubtitle: string;
  nav: {
    home: string;
    menu: string;
    packages: string;
    builder: string;
    services: string;
    gallery: string;
    about: string;
    contact: string;
    cart: string;
    enquire: string;
    planMenu: string;
    viewCart: string;
  };
  theme: {
    toLight: string;
    toDark: string;
    lightLabel: string;
    darkLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    dragHint: string;
    staticHint: string;
    pause: string;
    rotate: string;
  };
  meter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    widgetLabel: string;
    guestsLabel: string;
    quickSelect: string;
    stepLabel: string;
    sharingHint: string;
    launchBuilder: string;
    tiers: {
      intimate: string;
      signature: string;
      grand: string;
      royal: string;
      imperial: string;
    };
  };
  home: {
    dishesEyebrow: string;
    dishesTitle: string;
    dishesSubtitle: string;
    viewAllMenu: string;
    pkgEyebrow: string;
    pkgTitle: string;
    pkgSubtitle: string;
    comparePackages: string;
    selectPackage: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSubtitle: string;
    howEyebrow: string;
    howTitle: string;
    howSubtitle: string;
    startBuilder: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allDiets: string;
    veg: string;
    nonVeg: string;
    jain: string;
    course: string;
    allCategories: string;
    region: string;
    allRegions: string;
    clearFilters: string;
    showing: string;
    dishesWord: string;
    hintsFor: string;
    confirmNote: string;
    noResultsTitle: string;
    noResultsDesc: string;
    resetBtn: string;
    perPersonLabel: string;
    estTotalLabel: string;
    pricingLabel: string;
    addToMenu: string;
    inMenu: string;
    quoteFallback: string;
  };
  packages: {
    eyebrow: string;
    title: string;
    subtitle: string;
    choose: string;
    selectedBtn: string;
    customize: string;
    selectedBadge: string;
    guestsRange: string;
    tailorHeading: string;
    doneCustomizing: string;
    proceedWhatsapp: string;
  };
  builder: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prev: string;
    next: string;
    finalEnquiry: string;
    stepOf: string;
    stepTitles: [string, string, string, string, string, string, string, string];
    readyHeading: string;
    readyDesc: string;
    openEnquiry: string;
    reviewCart: string;
  };
  cart: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    drawerTitle: string;
    selectedItems: string;
    guestsForEstimate: string;
    estimatedTotal: string;
    proceedWhatsapp: string;
    fullCart: string;
    clearMenu: string;
    whatsappEnglishNote: string;
  };
  enquiry: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whatsappEnglishNotice: string;
    sendReminder: string;
    openWhatsapp: string;
    copyFull: string;
    copied: string;
    livePreview: string;
    fullName: string;
    whatsappNumber: string;
    emailOptional: string;
    eventType: string;
    eventDate: string;
    servingTime: string;
    location: string;
    guestCount: string;
    serviceStyle: string;
    foodPreference: string;
    dietaryReqs: string;
    allergyInfo: string;
    specialInstructions: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addonsEyebrow: string;
    addonsTitle: string;
    addonsSubtitle: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ethosEyebrow: string;
    ethosTitle: string;
    ethosBody: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fastestEyebrow: string;
    fastestTitle: string;
    fastestBody: string;
    chatWhatsapp: string;
    buildFirst: string;
  };
  footer: {
    explore: string;
    planning: string;
    enquiries: string;
    whatsappBtn: string;
    whatsappNote: string;
  };
}

export const translations: Record<LanguageCode, TranslationStrings> = {
  en: {
    brandSubtitle: 'Shuddh & Royal Indian Catering',
    nav: {
      home: 'Home',
      menu: 'Menu',
      packages: 'Packages',
      builder: 'Build Menu',
      services: 'Services',
      gallery: 'Gallery',
      about: 'About',
      contact: 'Contact',
      cart: 'Menu Cart',
      enquire: 'Enquire',
      planMenu: 'Menu Banayein',
      viewCart: 'Cart Dekhein',
    },
    theme: {
      toLight: 'Switch to Light Mode (Day View)',
      toDark: 'Switch to Dark Mode (Night View)',
      lightLabel: 'Light',
      darkLabel: 'Dark',
    },
    hero: {
      eyebrow: 'Shree Balaji Caterers • Shaadi & Shubh Karyakram',
      headline: 'A Royal Feast for Every Celebration',
      subheadline:
        'Asli Indian swaad aur shahi hospitality — weddings, pooja, birthday, aur corporate events ke liye tayar. Apna menu choose karein, kg mein quantity calculate karein, aur WhatsApp par seedha quote lein.',
      primaryCta: 'Explore Menu (Dish Dekhein)',
      secondaryCta: 'Build Your Menu (Banayein)',
      stat1Label: 'Configurable Dishes',
      stat2Label: 'Ready Packages',
      stat3Label: 'Kg/Ltr Estimates & ₹ Quote',
      dragHint: '3D Royal Thali — drag karke ghumayein',
      staticHint: 'Royal banquet view',
      pause: 'Pause',
      rotate: 'Rotate',
    },
    meter: {
      eyebrow: 'Smart Quantity Planning (Kg Mein Hisaab)',
      title: 'Scale Your Feast Instantly',
      subtitle:
        'Kitne guests aa rahe hain? Slider adjust karein — sabhi dishes ki estimated quantity Kg/Litre mein automatically calculate ho jayegi.',
      widgetLabel: 'Guest Volume Meter (Mehmaan Count)',
      guestsLabel: 'guests',
      quickSelect: 'Jaldi Chunein:',
      stepLabel: 'Step',
      sharingHint: 'Multiple mains select karne par automatic sharing adjust hota hai',
      launchBuilder: 'Full Menu Builder Kholein →',
      tiers: {
        intimate: 'Chhota Parivaar Milan',
        signature: 'Shubh Celebration',
        grand: 'Grand Reception',
        royal: 'Royal Banquet',
        imperial: 'Shahi Maha-Utsav',
      },
    },
    home: {
      dishesEyebrow: 'Khaas Dishes',
      dishesTitle: 'Signature Indian Delicacies',
      dishesSubtitle:
        'Har dish ka real photo aur per-person quantity example (gram/kg mein) dekhein aur apni pasand ka menu banayein.',
      viewAllMenu: 'Poora Menu Dekhein',
      pkgEyebrow: 'Predefined Menus',
      pkgTitle: 'Royal Catering Packages',
      pkgSubtitle:
        'Tayyar shahi menus se shuru karein — apni zaroorat ke hisaab se dish badal ya add kar sakte hain.',
      comparePackages: 'Sabhi 6 Packages Dekhein',
      selectPackage: 'Select Karein',
      servicesEyebrow: 'Har Event Ke Liye',
      servicesTitle: 'Crafted for Every Occasion',
      servicesSubtitle:
        'Shaadi, sagai, gruha pravesh, pooja, birthday ya corporate lunch — har karyakram ke liye behtareen seva.',
      howEyebrow: 'Kaise Kaam Karta Hai',
      howTitle: 'From Menu Choice to WhatsApp Quote',
      howSubtitle:
        'No login, no payment trap — apna menu select karein aur English WhatsApp enquiry bhejein.',
      startBuilder: 'Abhi Menu Banayein',
    },
    menu: {
      eyebrow: 'À La Carte Catalogue (Sabhi Dishes)',
      title: 'The Royal Indian Menu',
      subtitle:
        'Har dish ke saath per-person quantity example (jaise 120 g/person = 12 kg for 100 guests) diya gaya hai taaki sahi andaaza mile.',
      searchPlaceholder: 'Dish search karein (Paneer Tikka, Biryani, Gulab Jamun...)',
      allDiets: 'All Diets',
      veg: 'Pure Veg',
      nonVeg: 'Non-Veg',
      jain: 'Jain Option*',
      course: 'Course:',
      allCategories: 'Sabhi Categories',
      region: 'Cuisine Style:',
      allRegions: 'All Regions',
      clearFilters: 'Clear filters',
      showing: 'Showing',
      dishesWord: 'dishes',
      hintsFor: 'Kg/Litre estimate for',
      confirmNote: '*Jain prep & allergy details caterer se zaroor confirm karein.',
      noResultsTitle: 'Koi dish nahi mili',
      noResultsDesc: 'Filters clear karke poora Indian menu dekhein.',
      resetBtn: 'Reset Filters',
      perPersonLabel: 'Per person avg',
      estTotalLabel: 'Est. qty',
      pricingLabel: 'Pricing',
      addToMenu: 'Add Karein',
      inMenu: 'Added',
      quoteFallback: 'Request Quote',
    },
    packages: {
      eyebrow: 'Shahi Packages',
      title: 'Predefined Catering Packages',
      subtitle:
        '6 sample menus — aap apni pasand se dish swap, remove ya add kar sakte hain.',
      choose: 'Choose Package',
      selectedBtn: 'Cart Mein Added',
      customize: 'Customize Karein',
      selectedBadge: 'Selected',
      guestsRange: 'guests',
      tailorHeading: 'Apna Package Customize Karein',
      doneCustomizing: 'Done',
      proceedWhatsapp: 'WhatsApp Enquiry Bhejein',
    },
    builder: {
      eyebrow: 'Aasaan 8-Step Planner',
      title: 'Build Your Royal Menu',
      subtitle:
        'Apne event ke liye step-by-step menu banayein — sabhi selections Cart aur WhatsApp enquiry mein sync rehte hain.',
      prev: 'Peeche',
      next: 'Aage Badhein',
      finalEnquiry: 'Enquiry Form Kholein',
      stepOf: 'Step',
      stepTitles: ['Event', 'Guests', 'Diet', 'Service', 'Menu Style', 'Customize', 'Review', 'WhatsApp'],
      readyHeading: 'Aapki Enquiry Taiyaar Hai!',
      readyDesc:
        'Event date, venue aur contact number enter karein — English WhatsApp message apne aap ban jayega.',
      openEnquiry: 'Enquiry Form Kholein',
      reviewCart: 'Cart Review Karein',
    },
    cart: {
      eyebrow: 'Menu & Kg Estimates',
      title: 'Your Catering Cart',
      subtitle: 'Guest count badal kar Kg/Litre estimates aur selected dishes review karein.',
      emptyTitle: 'Aapka cart abhi khaali hai',
      emptyDesc: 'Indian Menu se dishes chunein ya ready package select karke enquiry start karein.',
      drawerTitle: 'Catering Selection',
      selectedItems: 'items selected',
      guestsForEstimate: 'Guests (Estimate ke liye)',
      estimatedTotal: 'Estimated Total',
      proceedWhatsapp: 'WhatsApp Enquiry Karein',
      fullCart: 'Poora Cart',
      clearMenu: 'Clear Cart',
      whatsappEnglishNote: 'Note: WhatsApp enquiry message hamesha English mein generate hoga.',
    },
    enquiry: {
      eyebrow: 'WhatsApp Enquiry (English Message)',
      title: 'Event Enquiry Form',
      subtitle:
        'Apni details bharein — aapka poora menu aur Kg estimates English WhatsApp message mein tayar ho jayega.',
      whatsappEnglishNotice: 'WhatsApp message hamesha English mein hi bheja jayega taaki order clear rahe.',
      sendReminder: 'WhatsApp khulne ke baad "Send" zaroor dabayein — bina confirm kiye order book nahi mana jayega.',
      openWhatsapp: 'Open Enquiry in WhatsApp',
      copyFull: 'Copy Full Message',
      copied: 'Copied!',
      livePreview: 'Live WhatsApp Preview (English)',
      fullName: 'Full Name (Poora Naam) *',
      whatsappNumber: 'WhatsApp Number *',
      emailOptional: 'Email (Optional)',
      eventType: 'Event Type (Kaunsa Function?) *',
      eventDate: 'Event Date *',
      servingTime: 'Serving Time *',
      location: 'Event Location / Venue *',
      guestCount: 'Guest Count (Kitne Mehmaan?) *',
      serviceStyle: 'Service Style *',
      foodPreference: 'Food Preference *',
      dietaryReqs: 'Dietary Requirements (Jain / No Onion-Garlic, etc.)',
      allergyInfo: 'Allergy Information (Optional)',
      specialInstructions: 'Special Instructions (Koi Khaas Baat)',
    },
    services: {
      eyebrow: 'Shree Balaji Seva',
      title: 'Catering Services',
      subtitle: 'Shaadi, corporate events, birthday aur pooja ke liye shuddh aur royal catering.',
      addonsEyebrow: 'Extra Presentation',
      addonsTitle: 'Live Counters & Hospitality Add-Ons',
      addonsSubtitle: 'Apne cart mein live chaat, tandoor ya brass buffet styling add karein.',
    },
    gallery: {
      eyebrow: 'Photos & Styling',
      title: 'Culinary Gallery',
      subtitle: 'Humare dishes, handis, chaat counters aur mithai presentation ki jhalak.',
    },
    about: {
      eyebrow: 'Humara Vishwas',
      title: 'About Shree Balaji Caterers',
      subtitle: 'Asli bharatiya swaad, saaf-suthri tayari aur imaandaar hospitality.',
      ethosEyebrow: 'Culinary Philosophy',
      ethosTitle: 'Parampara aur Modern Planning Ka Sangam',
      ethosBody:
        'Har shubh avsar par behtareen swaad aur sammanjanak seva dena hamari prathmikta hai. Chahe ghar ka chhota function ho ya bada shaadi samaroh — hum Kg/Litre ke sahi hisaab ke saath har thali ko yaadgaar banate hain.',
    },
    contact: {
      eyebrow: 'Seedha Sampark',
      title: 'Contact & Enquiries',
      subtitle: 'Availability, tasting ya final quotation ke liye seedha WhatsApp par baat karein.',
      fastestEyebrow: 'Sabse Tez Jawaab',
      fastestTitle: 'Start Your Enquiry on WhatsApp',
      fastestBody: 'Apna menu aur guest count pehle select kar lein taaki hume aapko sahi quote dene mein aasani ho.',
      chatWhatsapp: 'Seedha WhatsApp Karein',
      buildFirst: 'Pehle Menu Banayein',
    },
    footer: {
      explore: 'Explore',
      planning: 'Planning',
      enquiries: 'Sampark (Editable)',
      whatsappBtn: 'WhatsApp par Message Karein',
      whatsappNote: 'Note: Final WhatsApp enquiry message English mein generate hota hai.',
    },
  },

  hi: {
    brandSubtitle: 'शुद्ध एवं शाही भारतीय कैटरिंग',
    nav: {
      home: 'होम',
      menu: 'मेनू',
      packages: 'पैकेज',
      builder: 'मेनू बनाएं',
      services: 'सेवाएं',
      gallery: 'गैलरी',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      cart: 'मेनू कार्ट',
      enquire: 'पूछताछ',
      planMenu: 'मेनू बनाएं',
      viewCart: 'कार्ट देखें',
    },
    theme: {
      toLight: 'लाइट मोड चालू करें',
      toDark: 'डार्क मोड चालू करें',
      lightLabel: 'लाइट',
      darkLabel: 'डार्क',
    },
    hero: {
      eyebrow: 'श्री बालाजी कैटरर्स • शादी एवं शुभ कार्यक्रम',
      headline: 'हर उत्सव के लिए एक शाही दावत',
      subheadline:
        'शादी, पूजा, जन्मदिन और कॉर्पोरेट आयोजनों के लिए असली भारतीय स्वाद और शानदार आवभगत। अपना मेनू चुनें, किलो में मात्रा जानें और सीधे WhatsApp पर कोटेशन प्राप्त करें।',
      primaryCta: 'मेनू देखें',
      secondaryCta: 'अपना मेनू बनाएं',
      stat1Label: 'विभिन्न व्यंजन',
      stat2Label: 'तैयार पैकेज',
      stat3Label: 'किलो/लीटर अनुमान व ₹ कोट',
      dragHint: '3D शाही थाली — घुमाकर देखें',
      staticHint: 'शाही भोज दृश्य',
      pause: 'रोकें',
      rotate: 'घुमाएं',
    },
    meter: {
      eyebrow: 'किलो में स्मार्ट मात्रा गणना',
      title: 'मेहमानों के अनुसार मात्रा तुरंत जानें',
      subtitle: 'मेहमानों की संख्या चुनें — हर व्यंजन की अनुमानित मात्रा किलो/लीटर में अपने आप अपडेट होगी।',
      widgetLabel: 'गेस्ट वॉल्यूम मीटर (मेहमान संख्या)',
      guestsLabel: 'मेहमान',
      quickSelect: 'तुरंत चुनें:',
      stepLabel: 'अंतराल',
      sharingHint: 'एक से अधिक सब्ज़ी/मेन कोर्स चुनने पर मात्रा अपने आप संतुलित होती है',
      launchBuilder: 'पूरा मेनू बिल्डर खोलें →',
      tiers: {
        intimate: 'पारिवारिक समारोह',
        signature: 'शुभ उत्सव',
        grand: 'भव्य रिसेप्शन',
        royal: 'शाही भोज',
        imperial: 'महा-उत्सव',
      },
    },
    home: {
      dishesEyebrow: 'खास व्यंजन',
      dishesTitle: 'लोकप्रिय भारतीय व्यंजन',
      dishesSubtitle: 'हर व्यंजन की सही तस्वीर और प्रति व्यक्ति ग्राम/किलो मात्रा उदाहरण के साथ देखें।',
      viewAllMenu: 'पूरा मेनू देखें',
      pkgEyebrow: 'तैयार मेनू',
      pkgTitle: 'शाही कैटरिंग पैकेज',
      pkgSubtitle: 'तैयार मेनू चुनें और अपनी पसंद से व्यंजन बदलें या जोड़ें।',
      comparePackages: 'सभी 6 पैकेज देखें',
      selectPackage: 'पैकेज चुनें',
      servicesEyebrow: 'हर अवसर के लिए',
      servicesTitle: 'आपकी हर खुशी के साथ',
      servicesSubtitle: 'शादी, सगाई, गृह प्रवेश, पूजा, जन्मदिन और ऑफिस इवेंट्स के लिए उत्तम व्यवस्था।',
      howEyebrow: 'प्रक्रिया',
      howTitle: 'मेनू चयन से WhatsApp कोटेशन तक',
      howSubtitle: 'कोई लॉगिन नहीं — अपनी पसंद चुनें और सीधे English में WhatsApp पूछताछ भेजें।',
      startBuilder: 'अभी मेनू बनाएं',
    },
    menu: {
      eyebrow: 'संपूर्ण व्यंजन सूची',
      title: 'रॉयल इंडियन मेनू',
      subtitle: 'हर व्यंजन के साथ प्रति व्यक्ति औसत मात्रा (जैसे 120 ग्रा/व्यक्ति = 100 मेहमानों के लिए 12 किग्रा) दी गई है।',
      searchPlaceholder: 'व्यंजन खोजें (पनीर टिक्का, बिरयानी, गुलाब जामुन...)',
      allDiets: 'सभी',
      veg: 'शुद्ध शाकाहारी',
      nonVeg: 'मांसाहारी',
      jain: 'जैन विकल्प*',
      course: 'श्रेणी:',
      allCategories: 'सभी श्रेणियाँ',
      region: 'क्षेत्रीय स्वाद:',
      allRegions: 'सभी',
      clearFilters: 'फ़िल्टर हटाएं',
      showing: 'दिख रहे हैं',
      dishesWord: 'व्यंजन',
      hintsFor: 'किलो/लीटर अनुमान:',
      confirmNote: '*जैन तैयारी और एलर्जी संबंधी जानकारी कैटरर से अवश्य पुष्ट करें।',
      noResultsTitle: 'कोई व्यंजन नहीं मिला',
      noResultsDesc: 'सभी व्यंजन देखने के लिए फ़िल्टर रीसेट करें।',
      resetBtn: 'फ़िल्टर हटाएं',
      perPersonLabel: 'प्रति व्यक्ति औसत',
      estTotalLabel: 'अनुमानित मात्रा',
      pricingLabel: 'मूल्य',
      addToMenu: 'जोड़ें',
      inMenu: 'जुड़ा हुआ',
      quoteFallback: 'रेट पूछें',
    },
    packages: {
      eyebrow: 'शाही पैकेज',
      title: 'कैटरिंग पैकेज',
      subtitle: '6 उदाहरण पैकेज — आप अपनी पसंद से व्यंजन बदल या जोड़ सकते हैं।',
      choose: 'पैकेज चुनें',
      selectedBtn: 'कार्ट में जोड़ा गया',
      customize: 'बदलाव करें',
      selectedBadge: 'चयनित',
      guestsRange: 'मेहमान',
      tailorHeading: 'पैकेज में बदलाव करें',
      doneCustomizing: 'हो गया',
      proceedWhatsapp: 'WhatsApp पूछताछ भेजें',
    },
    builder: {
      eyebrow: 'आसान 8-चरण योजना',
      title: 'अपना शाही मेनू बनाएं',
      subtitle: 'चरण-दर-चरण अपने कार्यक्रम का मेनू तैयार करें और WhatsApp पर भेजें।',
      prev: 'पिछला',
      next: 'अगला कदम',
      finalEnquiry: 'पूछताछ फ़ॉर्म',
      stepOf: 'चरण',
      stepTitles: ['आयोजन', 'मेहमान', 'आहार', 'सेवा', 'मेनू प्रकार', 'बदलाव', 'समीक्षा', 'WhatsApp'],
      readyHeading: 'आपकी पूछताछ तैयार है!',
      readyDesc: 'तारीख और स्थान भरें — आपका WhatsApp संदेश English में अपने आप तैयार हो जाएगा।',
      openEnquiry: 'पूछताछ फ़ॉर्म खोलें',
      reviewCart: 'कार्ट देखें',
    },
    cart: {
      eyebrow: 'मेनू एवं किलो अनुमान',
      title: 'आपका कैटरिंग कार्ट',
      subtitle: 'मेहमान संख्या बदलें और किलो/लीटर अनुमान व कुल विवरण देखें।',
      emptyTitle: 'आपका कार्ट खाली है',
      emptyDesc: 'मेनू से व्यंजन या पैकेज चुनकर शुरुआत करें।',
      drawerTitle: 'चयनित मेनू',
      selectedItems: 'चयनित आइटम',
      guestsForEstimate: 'मेहमान संख्या',
      estimatedTotal: 'अनुमानित राशि',
      proceedWhatsapp: 'WhatsApp पूछताछ करें',
      fullCart: 'पूरा कार्ट',
      clearMenu: 'साफ़ करें',
      whatsappEnglishNote: 'सूचना: WhatsApp संदेश हमेशा English में तैयार होगा।',
    },
    enquiry: {
      eyebrow: 'WhatsApp पूछताछ',
      title: 'कार्यक्रम पूछताछ फ़ॉर्म',
      subtitle: 'विवरण भरें — आपका संदेश English में तैयार होकर WhatsApp पर खुलेगा।',
      whatsappEnglishNotice: 'स्पष्टता के लिए WhatsApp संदेश हमेशा English में भेजा जाता है।',
      sendReminder: 'WhatsApp खुलने के बाद कृपया "Send" अवश्य दबाएं।',
      openWhatsapp: 'WhatsApp में पूछताछ खोलें',
      copyFull: 'संदेश कॉपी करें',
      copied: 'कॉपी हो गया!',
      livePreview: 'लाइव WhatsApp पूर्वावलोकन (English)',
      fullName: 'पूरा नाम *',
      whatsappNumber: 'WhatsApp नंबर *',
      emailOptional: 'ईमेल (वैकल्पिक)',
      eventType: 'कार्यक्रम का प्रकार *',
      eventDate: 'तारीख *',
      servingTime: 'भोजन का समय *',
      location: 'स्थान / वेन्यू *',
      guestCount: 'मेहमानों की संख्या *',
      serviceStyle: 'सेवा का तरीका *',
      foodPreference: 'भोजन पसंद *',
      dietaryReqs: 'विशेष आहार (जैन आदि)',
      allergyInfo: 'एलर्जी की जानकारी',
      specialInstructions: 'अतिरिक्त निर्देश',
    },
    services: {
      eyebrow: 'श्री बालाजी सेवा',
      title: 'कैटरिंग सेवाएं',
      subtitle: 'शादी, पूजा, जन्मदिन और कॉर्पोरेट आयोजनों के लिए संपूर्ण सेवा।',
      addonsEyebrow: 'अतिरिक्त सुविधाएं',
      addonsTitle: 'लाइव काउंटर और व्यवस्था',
      addonsSubtitle: 'चाट, तंदूर और रॉयल ब्रास सेटअप अपने कार्ट में जोड़ें।',
    },
    gallery: {
      eyebrow: 'चित्र संग्रह',
      title: 'गैलरी',
      subtitle: 'हमारे व्यंजनों और लाइव काउंटर की कुछ झलकियाँ।',
    },
    about: {
      eyebrow: 'हमारा परिचय',
      title: 'श्री बालाजी कैटरर्स के बारे में',
      subtitle: 'शुद्ध भारतीय स्वाद, स्वच्छ तैयारी और भरोसेमंद सेवा।',
      ethosEyebrow: 'हमारी सोच',
      ethosTitle: 'परंपरा और आधुनिक योजना का मेल',
      ethosBody: 'हर शुभ अवसर पर बेहतरीन स्वाद और सम्मानजनक आवभगत देना हमारी प्राथमिकता है।',
    },
    contact: {
      eyebrow: 'सीधा संपर्क',
      title: 'संपर्क और पूछताछ',
      subtitle: 'तारीख की उपलब्धता और कोटेशन के लिए सीधे WhatsApp पर संपर्क करें।',
      fastestEyebrow: 'त्वरित उत्तर',
      fastestTitle: 'WhatsApp पर पूछताछ शुरू करें',
      fastestBody: 'पहले अपना मेनू और मेहमान संख्या चुन लें ताकि आपको सटीक कोटेशन मिल सके।',
      chatWhatsapp: 'सीधे WhatsApp करें',
      buildFirst: 'पहले मेनू बनाएं',
    },
    footer: {
      explore: 'देखें',
      planning: 'योजना',
      enquiries: 'संपर्क',
      whatsappBtn: 'WhatsApp पर संदेश भेजें',
      whatsappNote: 'सूचना: अंतिम WhatsApp पूछताछ संदेश English में तैयार होता है।',
    },
  },

  mr: {
    brandSubtitle: 'शुद्ध आणि शाही भारतीय केटरिंग',
    nav: {
      home: 'होम',
      menu: 'मेनू',
      packages: 'पॅकेजेस',
      builder: 'मेनू बनवा',
      services: 'सेवा',
      gallery: 'गॅलरी',
      about: 'आमच्याबद्दल',
      contact: 'संपर्क',
      cart: 'मेनू कार्ट',
      enquire: 'चौकशी',
      planMenu: 'मेनू बनवा',
      viewCart: 'कार्ट पहा',
    },
    theme: {
      toLight: 'लाईट मोड सुरू करा',
      toDark: 'डार्क मोड सुरू करा',
      lightLabel: 'लाईट',
      darkLabel: 'डार्क',
    },
    hero: {
      eyebrow: 'श्री बालाजी केटरर्स • लग्न आणि शुभ कार्ये',
      headline: 'प्रत्येक सोहळ्यासाठी शाही मेजवानी',
      subheadline:
        'लग्न, पूजा, वाढदिवस आणि कॉर्पोरेट कार्यक्रमांसाठी अस्सल भारतीय चव आणि उत्कृष्ट आदरातिथ्य. तुमचा मेनू निवडा, किलोमध्ये प्रमाण पहा आणि थेट WhatsApp वर कोटेशन मिळवा.',
      primaryCta: 'मेनू पहा',
      secondaryCta: 'तुमचा मेनू बनवा',
      stat1Label: 'निवडक पदार्थ',
      stat2Label: 'तयार पॅकेजेस',
      stat3Label: 'किलो/लिटर अंदाज व ₹ कोट',
      dragHint: '3D शाही थाळी — फिरवून पहा',
      staticHint: 'शाही मेजवानी दृश्य',
      pause: 'थांबवा',
      rotate: 'फिरवा',
    },
    meter: {
      eyebrow: 'किलोमध्ये अचूक प्रमाण गणना',
      title: 'पाहुण्यांनुसार प्रमाण त्वरित पहा',
      subtitle: 'पाहुण्यांची संख्या निवडा — प्रत्येक पदार्थाचे अंदाजे प्रमाण किलो/लिटरमध्ये आपोआप बदलेल.',
      widgetLabel: 'गेस्ट व्हॉल्यूम मीटर (पाहुणे संख्या)',
      guestsLabel: 'पाहुणे',
      quickSelect: 'पटकन निवडा:',
      stepLabel: 'टप्पा',
      sharingHint: 'एकापेक्षा जास्त भाज्या निवडल्यास प्रमाण आपोआप संतुलित होते',
      launchBuilder: 'संपूर्ण मेनू बिल्डर उघडा →',
      tiers: {
        intimate: 'कौटुंबिक सोहळा',
        signature: 'शुभ कार्यक्रम',
        grand: 'भव्य रिसेप्शन',
        royal: 'शाही मेजवानी',
        imperial: 'महा-सोहळा',
      },
    },
    home: {
      dishesEyebrow: 'खास पदार्थ',
      dishesTitle: 'लोकप्रिय भारतीय पदार्थ',
      dishesSubtitle: 'प्रत्येक पदार्थाचे अचूक फोटो आणि प्रति व्यक्ती ग्रॅम/किलो प्रमाणाचे उदाहरण पहा.',
      viewAllMenu: 'संपूर्ण मेनू पहा',
      pkgEyebrow: 'तयार मेनू',
      pkgTitle: 'शाही केटरिंग पॅकेजेस',
      pkgSubtitle: 'तयार पॅकेजमधून सुरुवात करा आणि आवश्यकतेनुसार पदार्थ बदला किंवा जोडा.',
      comparePackages: 'सर्व 6 पॅकेजेस पहा',
      selectPackage: 'पॅकेज निवडा',
      servicesEyebrow: 'प्रत्येक प्रसंगासाठी',
      servicesTitle: 'तुमच्या प्रत्येक आनंदासाठी',
      servicesSubtitle: 'लग्न, साखरपुडा, वास्तुशांती, पूजा, वाढदिवस व कॉर्पोरेट इव्हेंट्ससाठी उत्तम सेवा.',
      howEyebrow: 'कसे कार्य करते',
      howTitle: 'मेनू निवडीपासून WhatsApp कोटेशनपर्यंत',
      howSubtitle: 'लॉगिन नाही — तुमची निवड करा आणि थेट English मध्ये WhatsApp चौकशी पाठवा.',
      startBuilder: 'आता मेनू बनवा',
    },
    menu: {
      eyebrow: 'संपूर्ण पदार्थ यादी',
      title: 'रॉयल इंडियन मेनू',
      subtitle: 'प्रत्येक पदार्थासोबत प्रति व्यक्ती सरासरी प्रमाण (उदा. 120 ग्रॅ/व्यक्ती = 100 पाहुण्यांसाठी 12 किलो) दिले आहे.',
      searchPlaceholder: 'पदार्थ शोधा (पनीर टिक्का, बिर्याणी, गुलाब जामून...)',
      allDiets: 'सर्व',
      veg: 'शुद्ध शाकाहारी',
      nonVeg: 'मांसाहारी',
      jain: 'जैन पर्याय*',
      course: 'प्रकार:',
      allCategories: 'सर्व प्रकार',
      region: 'प्रादेशिक चव:',
      allRegions: 'सर्व',
      clearFilters: 'फिल्टर काढा',
      showing: 'दाखवत आहे',
      dishesWord: 'पदार्थ',
      hintsFor: 'किलो/लिटर अंदाज:',
      confirmNote: '*जैन तयारी आणि ॲलर्जीबाबत केटररकडे खात्री करून घ्या.',
      noResultsTitle: 'कोणताही पदार्थ सापडला नाही',
      noResultsDesc: 'सर्व पदार्थ पाहण्यासाठी फिल्टर रीसेट करा.',
      resetBtn: 'फिल्टर काढा',
      perPersonLabel: 'प्रति व्यक्ती सरासरी',
      estTotalLabel: 'अंदाजे प्रमाण',
      pricingLabel: 'किंमत',
      addToMenu: 'जोडा',
      inMenu: 'जोडले आहे',
      quoteFallback: 'कोटेशन मागा',
    },
    packages: {
      eyebrow: 'शाही पॅकेजेस',
      title: 'केटरिंग पॅकेजेस',
      subtitle: '6 उदाहरण पॅकेजेस — तुम्ही तुमच्या आवडीनुसार पदार्थ बदलू किंवा जोडू शकता.',
      choose: 'पॅकेज निवडा',
      selectedBtn: 'कार्टमध्ये जोडले',
      customize: 'बदल करा',
      selectedBadge: 'निवडलेले',
      guestsRange: 'पाहुणे',
      tailorHeading: 'पॅकेजमध्ये बदल करा',
      doneCustomizing: 'पूर्ण',
      proceedWhatsapp: 'WhatsApp चौकशी पाठवा',
    },
    builder: {
      eyebrow: 'सोपे 8-टप्प्यांचे नियोजन',
      title: 'तुमचा शाही मेनू बनवा',
      subtitle: 'टप्प्याटप्प्याने कार्यक्रमाचा मेनू तयार करा आणि WhatsApp वर पाठवा.',
      prev: 'मागे',
      next: 'पुढील टप्पा',
      finalEnquiry: 'चौकशी फॉर्म',
      stepOf: 'टप्पा',
      stepTitles: ['कार्यक्रम', 'पाहुणे', 'आहार', 'सेवा', 'मेनू प्रकार', 'बदल', 'आढावा', 'WhatsApp'],
      readyHeading: 'तुमची चौकशी तयार आहे!',
      readyDesc: 'तारीख आणि ठिकाण भरा — WhatsApp संदेश आपोआप English मध्ये तयार होईल.',
      openEnquiry: 'चौकशी फॉर्म उघडा',
      reviewCart: 'कार्ट पहा',
    },
    cart: {
      eyebrow: 'मेनू व किलो अंदाज',
      title: 'तुमचे केटरिंग कार्ट',
      subtitle: 'पाहुण्यांची संख्या बदलून किलो/लिटर अंदाज आणि निवडलेले पदार्थ पहा.',
      emptyTitle: 'तुमचे कार्ट रिकामे आहे',
      emptyDesc: 'मेनूमधून पदार्थ किंवा पॅकेज निवडून सुरुवात करा.',
      drawerTitle: 'निवडलेला मेनू',
      selectedItems: 'निवडलेले आयटम',
      guestsForEstimate: 'पाहुणे संख्या',
      estimatedTotal: 'अंदाजे एकूण',
      proceedWhatsapp: 'WhatsApp चौकशी करा',
      fullCart: 'संपूर्ण कार्ट',
      clearMenu: 'साफ करा',
      whatsappEnglishNote: 'टीप: WhatsApp संदेश नेहमी English मध्ये तयार होईल.',
    },
    enquiry: {
      eyebrow: 'WhatsApp चौकशी',
      title: 'कार्यक्रम चौकशी फॉर्म',
      subtitle: 'माहिती भरा — तुमचा संदेश English मध्ये तयार होऊन WhatsApp वर उघडेल.',
      whatsappEnglishNotice: 'स्पष्टतेसाठी WhatsApp संदेश नेहमी English मध्ये पाठवला जातो.',
      sendReminder: 'WhatsApp उघडल्यावर कृपया "Send" बटण दाबा.',
      openWhatsapp: 'WhatsApp वर चौकशी उघडा',
      copyFull: 'संदेश कॉपी करा',
      copied: 'कॉपी झाले!',
      livePreview: 'लाईव्ह WhatsApp पूर्वावलोकन (English)',
      fullName: 'पूर्ण नाव *',
      whatsappNumber: 'WhatsApp नंबर *',
      emailOptional: 'ईमेल (पर्यायी)',
      eventType: 'कार्यक्रमाचा प्रकार *',
      eventDate: 'तारीख *',
      servingTime: 'जेवणाची वेळ *',
      location: 'ठिकाण / हॉल *',
      guestCount: 'पाहुण्यांची संख्या *',
      serviceStyle: 'सेवेची पद्धत *',
      foodPreference: 'अन्न प्रकार *',
      dietaryReqs: 'विशेष आहार (जैन इ.)',
      allergyInfo: 'ॲलर्जी माहिती',
      specialInstructions: 'विशेष सूचना',
    },
    services: {
      eyebrow: 'श्री बालाजी सेवा',
      title: 'केटरिंग सेवा',
      subtitle: 'लग्न, पूजा, वाढदिवस आणि कॉर्पोरेट कार्यक्रमांसाठी परिपूर्ण सेवा.',
      addonsEyebrow: 'अतिरिक्त सुविधा',
      addonsTitle: 'लाईव्ह काउंटर्स आणि मांडणी',
      addonsSubtitle: 'चाट, तंदूर व ब्रास बुफे सेटअप कार्टमध्ये जोडा.',
    },
    gallery: {
      eyebrow: 'छायाचित्रे',
      title: 'गॅलरी',
      subtitle: 'आमच्या पदार्थांची आणि सादरीकरणाची काही झलक.',
    },
    about: {
      eyebrow: 'आमची ओळख',
      title: 'श्री बालाजी केटरर्स बद्दल',
      subtitle: 'अस्सल भारतीय चव, स्वच्छ तयारी आणि विश्वासार्ह सेवा.',
      ethosEyebrow: 'आमचे तत्त्वज्ञान',
      ethosTitle: 'परंपरा आणि आधुनिक नियोजनाचा संगम',
      ethosBody: 'प्रत्येक शुभ सोहळ्यात उत्तम चव आणि सन्मानपूर्वक सेवा देणे हे आमचे ध्येय आहे.',
    },
    contact: {
      eyebrow: 'थेट संपर्क',
      title: 'संपर्क आणि चौकशी',
      subtitle: 'उपलब्धता व कोटेशनसाठी थेट WhatsApp वर संपर्क साधा.',
      fastestEyebrow: 'जलद प्रतिसाद',
      fastestTitle: 'WhatsApp वर चौकशी सुरू करा',
      fastestBody: 'आधी मेनू व पाहुण्यांची संख्या निवडा म्हणजे अचूक कोटेशन देता येईल.',
      chatWhatsapp: 'थेट WhatsApp करा',
      buildFirst: 'आधी मेनू बनवा',
    },
    footer: {
      explore: 'पहा',
      planning: 'नियोजन',
      enquiries: 'संपर्क',
      whatsappBtn: 'WhatsApp वर संदेश पाठवा',
      whatsappNote: 'टीप: अंतिम WhatsApp चौकशी संदेश English मध्ये तयार होतो.',
    },
  },

  te: {
    brandSubtitle: 'శుద్ధమైన & రాజస భారతీయ క్యాటరింగ్',
    nav: {
      home: 'హోమ్',
      menu: 'మెనూ',
      packages: 'ప్యాకేజీలు',
      builder: 'మెనూ రూపొందించండి',
      services: 'సేవలు',
      gallery: 'గ్యాలరీ',
      about: 'మా గురించి',
      contact: 'సంప్రదించండి',
      cart: 'మెనూ కార్ట్',
      enquire: 'విచారణ',
      planMenu: 'మెనూ చేయండి',
      viewCart: 'కార్ట్ చూడండి',
    },
    theme: {
      toLight: 'లైట్ మోడ్ ఆన్ చేయండి',
      toDark: 'డార్క్ మోడ్ ఆన్ చేయండి',
      lightLabel: 'లైట్',
      darkLabel: 'డార్క్',
    },
    hero: {
      eyebrow: 'శ్రీ బాలాజీ క్యాటరర్స్ • వివాహ & శుభకార్యాలు',
      headline: 'ప్రతి వేడుకకు ఒక రాజస విందు',
      subheadline:
        'పెళ్లిళ్లు, పూజలు, పుట్టినరోజులు మరియు కార్పొరేట్ వేడుకలకు అసలైన భారతీయ రుచి మరియు అద్భుతమైన ఆతిథ్యం. మీ మెనూ ఎంచుకోండి, కిలోలలో పరిమాణం లెక్కించి నేరుగా WhatsApp లో కొటేషన్ పొందండి.',
      primaryCta: 'మెనూ చూడండి',
      secondaryCta: 'మీ మెనూ రూపొందించండి',
      stat1Label: 'వంటకాలు',
      stat2Label: 'ప్యాకేజీలు',
      stat3Label: 'కిలో/లీటర్ అంచనా & ₹ కోట్',
      dragHint: '3D రాయల్ థాలి — తిప్పి చూడండి',
      staticHint: 'రాజస విందు దృశ్యం',
      pause: 'ఆపండి',
      rotate: 'తిప్పండి',
    },
    meter: {
      eyebrow: 'కిలోలలో స్మార్ట్ పరిమాణ లెక్కింపు',
      title: 'అతిథుల సంఖ్య ప్రకారం తక్షణ అంచనా',
      subtitle: 'అతిథుల సంఖ్యను ఎంచుకోండి — ప్రతి వంటకం పరిమాణం కిలో/లీటర్లలో ఆటోమేటిక్‌గా మారుతుంది.',
      widgetLabel: 'గెస్ట్ వాల్యూమ్ మీటర్ (అతిథులు)',
      guestsLabel: 'అతిథులు',
      quickSelect: 'త్వరగా ఎంచుకోండి:',
      stepLabel: 'స్టెప్',
      sharingHint: 'ఎక్కువ వంటకాలు ఎంచుకున్నప్పుడు పరిమాణం ఆటోమేటిక్‌గా సర్దుబాటు అవుతుంది',
      launchBuilder: 'పూర్తి మెనూ బిల్డర్ తెరవండి →',
      tiers: {
        intimate: 'కుటుంబ వేడుక',
        signature: 'శుభకార్యం',
        grand: 'గ్రాండ్ రిసెప్షన్',
        royal: 'రాయల్ బాంక్వెట్',
        imperial: 'మహా ఉత్సవం',
      },
    },
    home: {
      dishesEyebrow: 'ప్రత్యేక వంటకాలు',
      dishesTitle: 'ప్రసిద్ధ భారతీయ వంటకాలు',
      dishesSubtitle: 'ప్రతి వంటకం అసలైన ఫోటో మరియు ఒక వ్యక్తికి గ్రామ్/కిలో పరిమాణ ఉదాహరణతో చూడండి.',
      viewAllMenu: 'పూర్తి మెనూ చూడండి',
      pkgEyebrow: 'సిద్ధమైన మెనూలు',
      pkgTitle: 'రాయల్ క్యాటరింగ్ ప్యాకేజీలు',
      pkgSubtitle: 'ప్యాకేజీని ఎంచుకుని మీకు నచ్చిన విధంగా వంటకాలను మార్చుకోండి లేదా చేర్చండి.',
      comparePackages: 'అన్ని 6 ప్యాకేజీలు చూడండి',
      selectPackage: 'ఎంచుకోండి',
      servicesEyebrow: 'ప్రతి వేడుకకు',
      servicesTitle: 'మీ ప్రతి సంతోషానికి',
      servicesSubtitle: 'పెళ్లిళ్లు, గృహప్రవేశాలు, పూజలు, పుట్టినరోజులు మరియు ఆఫీస్ వేడుకలకు ఉత్తమ సేవలు.',
      howEyebrow: 'ఎలా పనిచేస్తుంది',
      howTitle: 'మెనూ ఎంపిక నుండి WhatsApp కొటేషన్ వరకు',
      howSubtitle: 'లాగిన్ అవసరం లేదు — ఎంచుకుని English లో WhatsApp సందేశం పంపండి.',
      startBuilder: 'ఇప్పుడే మెనూ చేయండి',
    },
    menu: {
      eyebrow: 'పూర్తి వంటకాల జాబితా',
      title: 'రాయల్ ఇండియన్ మెనూ',
      subtitle: 'ప్రతి వంటకం దగ్గర ఒక వ్యక్తికి సగటు పరిమాణం (ఉదా: 120 గ్రా/వ్యక్తి = 100 మందికి 12 కిలోలు) చూపబడింది.',
      searchPlaceholder: 'వంటకం వెతకండి (పనీర్ టిక్కా, బిర్యానీ, గులాబ్ జామూన్...)',
      allDiets: 'అన్నీ',
      veg: 'శాఖాహారం',
      nonVeg: 'మాంసాహారం',
      jain: 'జైన్ ఎంపిక*',
      course: 'విభాగం:',
      allCategories: 'అన్ని విభాగాలు',
      region: 'వంటక శైలి:',
      allRegions: 'అన్నీ',
      clearFilters: 'ఫిల్టర్లు తొలగించండి',
      showing: 'చూపుతోంది',
      dishesWord: 'వంటకాలు',
      hintsFor: 'కిలో/లీటర్ అంచనా:',
      confirmNote: '*జైన్ మరియు అలెర్జీ వివరాలను క్యాటరర్‌తో తప్పనిసరిగా నిర్ధారించుకోండి.',
      noResultsTitle: 'వంటకాలు కనబడలేదు',
      noResultsDesc: 'అన్ని వంటకాలను చూడటానికి ఫిల్టర్లు రీసెట్ చేయండి.',
      resetBtn: 'రీసెట్ చేయండి',
      perPersonLabel: 'వ్యక్తికి సగటు',
      estTotalLabel: 'అంచనా పరిమాణం',
      pricingLabel: 'ధర',
      addToMenu: 'చేర్చండి',
      inMenu: 'చేర్చబడింది',
      quoteFallback: 'రేటు అడగండి',
    },
    packages: {
      eyebrow: 'రాయల్ ప్యాకేజీలు',
      title: 'క్యాటరింగ్ ప్యాకేజీలు',
      subtitle: '6 ప్యాకేజీలు — మీ అవసరాన్ని బట్టి వంటకాలు మార్చుకోవచ్చు.',
      choose: 'ప్యాకేజీ ఎంచుకోండి',
      selectedBtn: 'కార్ట్‌లో ఉంది',
      customize: 'మార్పులు చేయండి',
      selectedBadge: 'ఎంచుకున్నారు',
      guestsRange: 'అతిథులు',
      tailorHeading: 'ప్యాకేజీ మార్పులు',
      doneCustomizing: 'పూర్తి',
      proceedWhatsapp: 'WhatsApp విచారణ పంపండి',
    },
    builder: {
      eyebrow: 'సులభమైన 8-దశల ప్లానర్',
      title: 'మీ రాయల్ మెనూ రూపొందించండి',
      subtitle: 'దశలవారీగా మీ వేడుక మెనూను తయారు చేసి WhatsApp లో పంపండి.',
      prev: 'వెనుకకు',
      next: 'తదుపరి దశ',
      finalEnquiry: 'విచారణ ఫారం',
      stepOf: 'దశ',
      stepTitles: ['వేడుక', 'అతిథులు', 'ఆహారం', 'సేవ', 'మెనూ రకం', 'మార్పులు', 'సమీక్ష', 'WhatsApp'],
      readyHeading: 'మీ విచారణ సిద్ధంగా ఉంది!',
      readyDesc: 'తేదీ మరియు వేదిక వివరాలను నమోదు చేయండి — English WhatsApp సందేశం సిద్ధమవుతుంది.',
      openEnquiry: 'విచారణ ఫారం తెరవండి',
      reviewCart: 'కార్ట్ చూడండి',
    },
    cart: {
      eyebrow: 'మెనూ & కిలో అంచనాలు',
      title: 'మీ క్యాటరింగ్ కార్ట్',
      subtitle: 'అతిథుల సంఖ్యను మార్చి కిలో/లీటర్ అంచనాలను చూడండి.',
      emptyTitle: 'మీ కార్ట్ ఖాళీగా ఉంది',
      emptyDesc: 'మెనూ నుండి వంటకాలు లేదా ప్యాకేజీని ఎంచుకోండి.',
      drawerTitle: 'ఎంచుకున్న మెనూ',
      selectedItems: 'ఎంచుకున్నవి',
      guestsForEstimate: 'అతిథుల సంఖ్య',
      estimatedTotal: 'అంచనా మొత్తం',
      proceedWhatsapp: 'WhatsApp విచారణ చేయండి',
      fullCart: 'పూర్తి కార్ట్',
      clearMenu: 'క్లియర్ చేయండి',
      whatsappEnglishNote: 'గమనిక: WhatsApp సందేశం ఎల్లప్పుడూ English లో తయారవుతుంది.',
    },
    enquiry: {
      eyebrow: 'WhatsApp విచారణ',
      title: 'వేడుక విచారణ ఫారం',
      subtitle: 'వివరాలు పూరించండి — సందేశం English లో సిద్ధమై WhatsApp లో తెరుచుకుంటుంది.',
      whatsappEnglishNotice: 'స్పష్టత కోసం WhatsApp సందేశం ఎల్లప్పుడూ English లో పంపబడుతుంది.',
      sendReminder: 'WhatsApp తెరుచుకున్న తర్వాత తప్పక "Send" బటన్ నొక్కండి.',
      openWhatsapp: 'WhatsApp లో తెరవండి',
      copyFull: 'సందేశం కాపీ చేయండి',
      copied: 'కాపీ అయింది!',
      livePreview: 'లైవ్ WhatsApp ప్రివ్యూ (English)',
      fullName: 'పూర్తి పేరు *',
      whatsappNumber: 'WhatsApp నంబర్ *',
      emailOptional: 'ఈమెయిల్ (ఐచ్ఛికం)',
      eventType: 'వేడుక రకం *',
      eventDate: 'తేదీ *',
      servingTime: 'భోజన సమయం *',
      location: 'స్థలం / వేదిక *',
      guestCount: 'అతిథుల సంఖ్య *',
      serviceStyle: 'సేవా విధానం *',
      foodPreference: 'ఆహార ఎంపిక *',
      dietaryReqs: 'ప్రత్యేక ఆహార అవసరాలు (జైన్ మొ.)',
      allergyInfo: 'అలెర్జీ వివరాలు',
      specialInstructions: 'ప్రత్యేక సూచనలు',
    },
    services: {
      eyebrow: 'శ్రీ బాలాజీ సేవలు',
      title: 'క్యాటరింగ్ సేవలు',
      subtitle: 'పెళ్లిళ్లు, పూజలు, పుట్టినరోజులు మరియు కార్పొరేట్ వేడుకలకు పూర్తి సేవలు.',
      addonsEyebrow: 'అదనపు సౌకర్యాలు',
      addonsTitle: 'లైవ్ కౌంటర్లు & ఏర్పాట్లు',
      addonsSubtitle: 'చాట్, తందూర్ మరియు బ్రాస్ బఫే సెటప్ కార్ట్‌లో చేర్చండి.',
    },
    gallery: {
      eyebrow: 'చిత్రాలు',
      title: 'గ్యాలరీ',
      subtitle: 'మా వంటకాలు మరియు ప్రెజెంటేషన్ దృశ్యాలు.',
    },
    about: {
      eyebrow: 'మా పరిచయం',
      title: 'శ్రీ బాలాజీ క్యాటరర్స్ గురించి',
      subtitle: 'అసలైన భారతీయ రుచి, శుభ్రమైన తయారీ మరియు నమ్మకమైన సేవ.',
      ethosEyebrow: 'మా ఆలోచన',
      ethosTitle: 'సంప్రదాయం & ఆధునిక ప్రణాళిక',
      ethosBody: 'ప్రతి శుభకార్యంలో ఉత్తమ రుచి మరియు గౌరవప్రదమైన ఆతిథ్యం అందించడమే మా లక్ష్యం.',
    },
    contact: {
      eyebrow: 'నేరుగా సంప్రదించండి',
      title: 'సంప్రదించండి',
      subtitle: 'అందుబాటు మరియు కొటేషన్ కోసం నేరుగా WhatsApp లో మాట్లాడండి.',
      fastestEyebrow: 'త్వరిత స్పందన',
      fastestTitle: 'WhatsApp లో విచారణ ప్రారంభించండి',
      fastestBody: 'ముందుగా మెనూ మరియు అతిథుల సంఖ్య ఎంచుకుంటే ఖచ్చితమైన కొటేషన్ ఇవ్వడం సులభం.',
      chatWhatsapp: 'నేరుగా WhatsApp చేయండి',
      buildFirst: 'ముందు మెనూ రూపొందించండి',
    },
    footer: {
      explore: 'చూడండి',
      planning: 'ప్రణాళిక',
      enquiries: 'సంప్రదించండి',
      whatsappBtn: 'WhatsApp లో మెసేజ్ చేయండి',
      whatsappNote: 'గమనిక: తుది WhatsApp విచారణ సందేశం English లో రూపొందించబడుతుంది.',
    },
  },
};
