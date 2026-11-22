/* ============================================================
   MC ISTANBUL — Pizzeria & Kebabhaus (Birkenfeld)
   Menu Data (Placeholder Catalog based on Brochure Categories)
   ------------------------------------------------------------
   Urunleri guncellemek icin bu dosyayi duzenlemeniz yeterlidir.
   - Gercek urun fotografi eklediginizde `img: "images/urun.jpg"`
     yazmaniz yeterlidir; bos birakildiginda otomatik kategori
     placeholder gorunumu gosterilir.
   - Diller: de (Almanca - mutfak fisi standardi), en, tr
   ============================================================ */

window.MC_CATEGORIES = [
  {
    id: "drehspiess",
    icon: "🥙",
    accent: "#D62424",
    label: { de: "Drehspieß & Yufka", en: "Kebab & Yufka", tr: "Döner & Dürüm" }
  },
  {
    id: "tuerkische_pizza",
    icon: "🫓",
    accent: "#E06B19",
    label: { de: "Türkische Pizza", en: "Turkish Pizza", tr: "Lahmacun" }
  },
  {
    id: "pizza",
    icon: "🍕",
    accent: "#D62424",
    label: { de: "Pizza", en: "Pizza", tr: "Pizza" }
  },
  {
    id: "falafel_koefte",
    icon: "🧆",
    accent: "#F08C1A",
    label: { de: "Falafel, Köfte & Box", en: "Falafel, Köfte & Box", tr: "Falafel, Köfte & Box" }
  },
  {
    id: "burger_schnitzel",
    icon: "🍔",
    accent: "#C85A17",
    label: { de: "Burger & Schnitzel", en: "Burgers & Schnitzel", tr: "Burger & Şnitzel" }
  },
  {
    id: "pasta_salate",
    icon: "🥗",
    accent: "#218844",
    label: { de: "Pasta & Salate", en: "Pasta & Salads", tr: "Makarna & Salata" }
  },
  {
    id: "getraenke",
    icon: "🥤",
    accent: "#1C6E8C",
    label: { de: "Getränke", en: "Drinks", tr: "İçecekler" }
  }
];

window.MC_MENU_ITEMS = [
  // ── 1. DREHSPIESS & YUFKA ─────────────────────
  {
    id: 1,
    category: "drehspiess",
    name: {
      de: "1. Großes Drehspieß Sandwich",
      en: "1. Large Kebab Sandwich",
      tr: "1. Büyük Ekmek Arası Döner"
    },
    desc: {
      de: "Hähnchen-/Putenspieß nach Döner Art, frischer Salat aus der Theke und hausgemachte Soße",
      en: "Seasoned chicken/turkey rotisserie kebab, fresh counter salad and homemade sauce",
      tr: "Özel baharatlı tavuk/hindi döner, taze tezgah salatası ve ev yapımı sos ile"
    },
    price: 7.00,
    img: "",
    allergens: ["A", "F", "G", "I", "J"],
    badges: ["popular"]
  },
  {
    id: 2,
    category: "drehspiess",
    name: {
      de: "2. Drehspießrolle (Yufka)",
      en: "2. Kebab Roll (Yufka Wrap)",
      tr: "2. Döner Dürüm (Yufka)"
    },
    desc: {
      de: "Frisch gerollt im dünnen Yufka-Fladen mit Drehspießfleisch, Salat und Soße nach Wahl",
      en: "Freshly rolled thin flatbread filled with rotisserie meat, crisp salad and sauce",
      tr: "Taze ince lavaşta döner eti, salata ve seçeceğiniz sos ile"
    },
    price: 7.50,
    img: "",
    allergens: ["A", "F", "G", "I", "J"],
    badges: ["popular"]
  },
  {
    id: 3,
    category: "drehspiess",
    name: {
      de: "3. Großer Drehspießteller",
      en: "3. Large Kebab Plate",
      tr: "3. Büyük Döner Tabağı"
    },
    desc: {
      de: "Drehspießfleisch mit Pommes oder Reis, gemischtem Salat und Soße",
      en: "Generous rotisserie meat served with fries or rice, mixed salad and sauce",
      tr: "Bol porsiyon döner, patates kızartması veya pilav, salata ve sos ile"
    },
    price: 12.50,
    img: "",
    allergens: ["A", "F", "G", "I", "J"],
    badges: []
  },
  {
    id: 4,
    category: "drehspiess",
    name: {
      de: "4. Großes Vegetarisches Sandwich",
      en: "4. Large Vegetarian Sandwich",
      tr: "4. Büyük Vejetaryen Sandviç"
    },
    desc: {
      de: "Knuspriges Brot mit Weichkäse, frischem Salat aus der Theke und Soße",
      en: "Toasted flatbread filled with white cheese, fresh counter salad and sauce",
      tr: "Beyaz peynir, taze mevsim salatası ve sos ile sıcak pide ekmeğinde"
    },
    price: 7.00,
    img: "",
    allergens: ["A", "G", "K"],
    badges: ["vegetarian"]
  },

  // ── 2. TÜRKISCHE PIZZA (LAHMACUN) ─────────────
  {
    id: 5,
    category: "tuerkische_pizza",
    name: {
      de: "5. Türkische Pizza mit Drehspießfleisch",
      en: "5. Turkish Pizza with Kebab Meat",
      tr: "5. Dönerli Lahmacun"
    },
    desc: {
      de: "Grundbelag Rinderhackfleisch & Tomatensauce, gefüllt mit Drehspießfleisch, Salat und Soße",
      en: "Spiced minced beef & tomato base rolled with rotisserie kebab meat, salad and sauce",
      tr: "Dana kıymalı çıtır lahmacun içine yaprak döner, taze salata ve sos ile"
    },
    price: 8.00,
    img: "",
    allergens: ["A", "F", "G", "I", "J"],
    badges: ["popular"]
  },
  {
    id: 6,
    category: "tuerkische_pizza",
    name: {
      de: "6. Türkische Pizza mit Drehspieß & Weichkäse",
      en: "6. Turkish Pizza with Kebab & Feta",
      tr: "6. Dönerli & Beyaz Peynirli Lahmacun"
    },
    desc: {
      de: "Frische Türkische Pizza mit Drehspießfleisch, Weichkäse, Salat und Soße",
      en: "Fresh Turkish pizza filled with kebab meat, soft white cheese, salad and sauce",
      tr: "Yaprak döner, beyaz peynir, salata ve sos dolgulu lahmacun"
    },
    price: 9.00,
    img: "",
    allergens: ["A", "F", "G", "I", "J"],
    badges: []
  },
  {
    id: 7,
    category: "tuerkische_pizza",
    name: {
      de: "7. Türkische Pizza mit Salat",
      en: "7. Classic Turkish Pizza with Salad",
      tr: "7. Salatalı Klasik Lahmacun"
    },
    desc: {
      de: "Knusprige Türkische Pizza mit frischem Salat aus der Theke und Soße",
      en: "Crispy lahmacun rolled with fresh counter salad and homemade sauce",
      tr: "Taze salata ve ev yapımı sos ile klasik çıtır lahmacun"
    },
    price: 6.50,
    img: "",
    allergens: ["A", "G"],
    badges: []
  },

  // ── 3. PIZZA ──────────────────────────────────
  {
    id: 8,
    category: "pizza",
    name: {
      de: "8. Pizza Margherita (30 cm)",
      en: "8. Pizza Margherita (30 cm)",
      tr: "8. Pizza Margherita (30 cm)"
    },
    desc: {
      de: "Klassisch mit aromatischer Tomatensauce und geschmolzenem Käse",
      en: "Classic stone-baked pizza with rich tomato sauce and melted cheese",
      tr: "Özel domates sosu ve erimiş peynir ile klasik taş fırın pizza"
    },
    price: 8.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 9,
    category: "pizza",
    name: {
      de: "9. Pizza Istanbul (30 cm)",
      en: "9. Pizza Istanbul (30 cm)",
      tr: "9. Pizza İstanbul (30 cm)"
    },
    desc: {
      de: "Mit Drehspießfleisch, Zwiebeln, Peperoni und hausgemachter Knoblauchsauce",
      en: "Topped with kebab meat, onions, mild peppers and homemade garlic sauce",
      tr: "Döner eti, soğan, biber ve ev yapımı sarımsaklı sos ile"
    },
    price: 11.50,
    img: "",
    allergens: ["A", "C", "G", "M"],
    badges: ["popular"]
  },
  {
    id: 10,
    category: "pizza",
    name: {
      de: "10. Pizza Birkenfeld (30 cm)",
      en: "10. Pizza Birkenfeld (30 cm)",
      tr: "10. Pizza Birkenfeld (30 cm)"
    },
    desc: {
      de: "Mit Drehspießfleisch, fr. Champignons, Zwiebeln, scharfen Peperoni und Paprika",
      en: "Kebab meat, fresh mushrooms, onions, hot chili peppers and bell peppers",
      tr: "Döner eti, taze mantar, soğan, acı biber ve kapya biber ile"
    },
    price: 11.50,
    img: "",
    allergens: ["A", "C", "G", "M"],
    badges: ["spicy"]
  },
  {
    id: 11,
    category: "pizza",
    name: {
      de: "11. Pizza Sucuk (30 cm)",
      en: "11. Pizza Sucuk (30 cm)",
      tr: "11. Sucuklu Pizza (30 cm)"
    },
    desc: {
      de: "Mit würziger türkischer Knoblauchwurst (Sucuk), Tomatensauce und Käse",
      en: "Topped with spiced Turkish beef garlic sausage (sucuk), tomato sauce and cheese",
      tr: "Özel baharatlı dana sucuk, domates sosu ve bol kaşar ile"
    },
    price: 9.50,
    img: "",
    allergens: ["A", "C", "G"],
    badges: []
  },

  // ── 4. FALAFEL, KÖFTE & BOXES TO GO ──────────
  {
    id: 12,
    category: "falafel_koefte",
    name: {
      de: "12. Falafel Sandwich",
      en: "12. Falafel Sandwich",
      tr: "12. Falafel Sandviç"
    },
    desc: {
      de: "Knusprige Kichererbsennuggets mit frischem Salat aus der Theke und Soße",
      en: "Crispy chickpea falafel with fresh counter salad and sauce in warm bread",
      tr: "Çıtır nohut köfteleri, taze salata ve sos ile sıcak ekmek arasında"
    },
    price: 7.00,
    img: "",
    allergens: ["A", "C", "F", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 13,
    category: "falafel_koefte",
    name: {
      de: "13. Köfteteller (9 Stk.)",
      en: "13. Grilled Köfte Plate (9 pcs)",
      tr: "13. Izgara Köfte Tabağı (9 Adet)"
    },
    desc: {
      de: "Saftige Rindfleisch-Köfte mit Pommes oder Reis, Salat und Soße",
      en: "Juicy grilled minced beef köfte served with fries or rice, salad and sauce",
      tr: "Dana etinden ızgara köfte, patates veya pilav, salata ve sos ile"
    },
    price: 14.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 14,
    category: "falafel_koefte",
    name: {
      de: "14. Drehspieß Box",
      en: "14. Kebab Box To Go",
      tr: "14. Döner Box"
    },
    desc: {
      de: "Drehspießfleisch mit knusprigen Pommes und Soße nach Wahl — ideal zum Mitnehmen",
      en: "Rotisserie kebab meat layered with crispy fries and sauce — ideal for pickup",
      tr: "Çıtır patates kızartması, yaprak döner ve seçtiğiniz sos kutuda"
    },
    price: 7.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 15,
    category: "falafel_koefte",
    name: {
      de: "15. Chicken Nuggets Teller (8 Stk.)",
      en: "15. Chicken Nuggets Plate (8 pcs)",
      tr: "15. Tavuk Nugget Tabağı (8 Adet)"
    },
    desc: {
      de: "8 knusprige Chicken Nuggets mit Pommes oder Reis, Salat und Soße",
      en: "8 crispy chicken nuggets served with fries or rice, salad and dip",
      tr: "8 adet çıtır tavuk nugget, patates veya pilav, salata ve sos"
    },
    price: 12.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: []
  },

  // ── 5. BURGER & SCHNITZEL ─────────────────────
  {
    id: 16,
    category: "burger_schnitzel",
    name: {
      de: "16. Cheeseburger Menü",
      en: "16. Cheeseburger Meal",
      tr: "16. Cheeseburger Menü"
    },
    desc: {
      de: "Rinderhackfleisch-Cheeseburger mit Salat, Tomaten, Zwiebeln, Pommes und Softdrink 0,33l",
      en: "Beef cheeseburger with salad, tomatoes, onions, crispy fries and 0.33l soft drink",
      tr: "Dana köfteli cheeseburger, patates kızartması ve 330 ml soğuk içecek ile"
    },
    price: 9.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 17,
    category: "burger_schnitzel",
    name: {
      de: "17. Double Cheeseburger",
      en: "17. Double Cheeseburger",
      tr: "17. Double Cheeseburger"
    },
    desc: {
      de: "Doppeltes Rindfleisch-Patty mit geschmolzenem Käse, Salat, Tomaten und Zwiebeln",
      en: "Double grilled beef patty with melted cheese, lettuce, tomatoes and onions",
      tr: "Çift kat dana köfte, erimiş cheddar peyniri, salata, domates ve soğan"
    },
    price: 8.50,
    img: "",
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 18,
    category: "burger_schnitzel",
    name: {
      de: "18. Schnitzel Wiener Art (Pute)",
      en: "18. Turkey Schnitzel Wiener Style",
      tr: "18. Hindi Şnitzel (Viyana Usulü)"
    },
    desc: {
      de: "Knusprig paniertes Putenschnitzel serviert mit Pommes und frischem Beilagensalat",
      en: "Crispy breaded turkey schnitzel served with fries and fresh side salad",
      tr: "Çıtır panelenmiş hindi şnitzel, patates kızartması ve taze salata ile"
    },
    price: 11.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 19,
    category: "burger_schnitzel",
    name: {
      de: "19. Rahmschnitzel (Pute)",
      en: "19. Cream Sauce Schnitzel (Turkey)",
      tr: "19. Kremalı Soslu Hindi Şnitzel"
    },
    desc: {
      de: "Putenschnitzel mit cremiger Rahmsauce, Pommes und Beilagensalat",
      en: "Breaded turkey schnitzel topped with creamy sauce, fries and side salad",
      tr: "Özel kremalı sos eşliğinde hindi şnitzel, patates kızartması ve salata"
    },
    price: 13.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: []
  },

  // ── 6. PASTA & SALATE ─────────────────────────
  {
    id: 20,
    category: "pasta_salate",
    name: {
      de: "20. Rigatoni Bolognese al Forno",
      en: "20. Baked Rigatoni Bolognese",
      tr: "20. Fırında Kıymalı Rigatoni"
    },
    desc: {
      de: "Mit würziger Hackfleischsauce und Käse im Ofen goldbraun überbacken",
      en: "Oven-baked rigatoni pasta in rich minced beef bolognese sauce topped with melted cheese",
      tr: "Bolonez soslu ve fırında kaşar peyniri ile gratine edilmiş rigatoni makarna"
    },
    price: 10.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 21,
    category: "pasta_salate",
    name: {
      de: "21. Salat Istanbul",
      en: "21. Istanbul Salad",
      tr: "21. İstanbul Salatası"
    },
    desc: {
      de: "Grüner Salat, Drehspießfleisch, Weichkäse, Tomaten, Gurken, Mais und Knoblauchsauce",
      en: "Crisp green salad, kebab meat, white cheese, tomatoes, cucumbers, corn and garlic dressing",
      tr: "Yeşil salata, yaprak döner, beyaz peynir, domates, salatalık, mısır ve sarımsaklı sos"
    },
    price: 9.00,
    img: "",
    allergens: ["A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 22,
    category: "pasta_salate",
    name: {
      de: "22. Gemischter Salat",
      en: "22. Mixed Fresh Salad",
      tr: "22. Mevsim Salatası"
    },
    desc: {
      de: "Grüner Salat, Gurken, Tomaten, Zwiebeln und Krautsalat mit Dressing nach Wahl",
      en: "Fresh green salad, cucumbers, tomatoes, onions and coleslaw with dressing of choice",
      tr: "Yeşil salata, salatalık, domates, soğan, lahana ve seçeceğiniz sos ile"
    },
    price: 6.50,
    img: "",
    allergens: ["G"],
    badges: ["vegetarian"]
  },

  // ── 7. GETRÄNKE ───────────────────────────────
  {
    id: 23,
    category: "getraenke",
    name: {
      de: "23. Ayran (0,25l)",
      en: "23. Ayran (0.25l)",
      tr: "23. Ayran (250 ml)"
    },
    desc: {
      de: "Gekühltes türkisches Joghurtgetränk",
      en: "Chilled traditional Turkish yogurt drink",
      tr: "Buz gibi serinletici geleneksel ayran"
    },
    price: 2.00,
    img: "",
    allergens: ["G"],
    badges: ["popular", "vegetarian"]
  },
  {
    id: 24,
    category: "getraenke",
    name: {
      de: "24. Coca-Cola / Fanta / Sprite (0,33l)",
      en: "24. Coca-Cola / Fanta / Sprite (0.33l)",
      tr: "24. Coca-Cola / Fanta / Sprite (330 ml)"
    },
    desc: {
      de: "Inkl. 0,25 € Pfand (Sorte bitte in der Anmerkung angeben)",
      en: "Incl. €0.25 deposit (please specify drink choice in notes)",
      tr: "0,25 € depozito dahil (tercihinizi notta belirtebilirsiniz)"
    },
    price: 2.50,
    img: "",
    allergens: [],
    badges: ["vegan"]
  },
  {
    id: 25,
    category: "getraenke",
    name: {
      de: "25. Mineralwasser (0,33l)",
      en: "25. Mineral Water (0.33l)",
      tr: "25. Su / Maden Suyu (330 ml)"
    },
    desc: {
      de: "Erfrischend gekühlt (inkl. Pfand)",
      en: "Chilled mineral water (incl. deposit)",
      tr: "Soğuk içme suyu veya sodalı su"
    },
    price: 2.50,
    img: "",
    allergens: [],
    badges: ["vegan"]
  }
];
