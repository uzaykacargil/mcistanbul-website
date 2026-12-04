/* ============================================================
   MC ISTANBUL — Pizzeria & Kebabhaus (Am Zimmerbach 1, 55765 Birkenfeld)
   Offizielle Speisekarte (1:1 Übernahme inkl. Preise, Größen, Extras,
   Zusatzstoffe 1–13 & Allergene A–N)
   Diller: de (Almanca - mutfak fişi standardı), en, tr
   ============================================================ */

const SOFTDRINK_CHOICES = {
  id: "drink",
  label: { de: "Getränk 0,33l", en: "Drink 0.33l", tr: "İçecek 0,33l" },
  options: [
    { id: "cola", label: { de: "Coca-Cola", en: "Coca-Cola", tr: "Coca-Cola" }, deReceipt: "Coca-Cola 0,33l" },
    { id: "cola_light", label: { de: "Coca-Cola Light", en: "Coca-Cola Light", tr: "Coca-Cola Light" }, deReceipt: "Cola Light 0,33l" },
    { id: "fanta", label: { de: "Fanta", en: "Fanta", tr: "Fanta" }, deReceipt: "Fanta 0,33l" },
    { id: "mezzo", label: { de: "Mezzo Mix", en: "Mezzo Mix", tr: "Mezzo Mix" }, deReceipt: "Mezzo Mix 0,33l" },
    { id: "sprite", label: { de: "Sprite", en: "Sprite", tr: "Sprite" }, deReceipt: "Sprite 0,33l" },
    { id: "wasser", label: { de: "Mineralwasser", en: "Mineral Water", tr: "Su" }, deReceipt: "Wasser 0,33l" }
  ]
};

const SIDE_POMMES_REIS = {
  id: "side",
  label: { de: "Beilage", en: "Side", tr: "Yan Ürün" },
  options: [
    { id: "pommes", label: { de: "mit Pommes", en: "with Fries", tr: "Patates ile" }, deReceipt: "mit Pommes" },
    { id: "reis", label: { de: "mit Reis", en: "with Rice", tr: "Pilav ile" }, deReceipt: "mit Reis" }
  ]
};

const SALAD_DRESSING = {
  id: "dressing",
  label: { de: "Dressing", en: "Dressing", tr: "Sos" },
  options: [
    { id: "essig_oel", label: { de: "Essig & Öl", en: "Vinegar & Oil", tr: "Zeytinyağı & Sirke" }, deReceipt: "Essig & Öl" },
    { id: "cocktail", label: { de: "Cocktailsauce", en: "Cocktail Sauce", tr: "Kokteyl Sos" }, deReceipt: "Cocktailsauce" },
    { id: "knoblauch", label: { de: "Knoblauchsauce", en: "Garlic Sauce", tr: "Sarımsaklı Sos" }, deReceipt: "Knoblauchsauce" },
    { id: "ajvar", label: { de: "Ajvarsauce", en: "Ajvar Sauce", tr: "Ajvar Sos" }, deReceipt: "Ajvarsauce" }
  ]
};

const EXTRA_WEICHKAESE = [
  {
    id: "weichkaese",
    price: 1.00,
    label: { de: "+ Weichkäse (+1,00 €)", en: "+ Soft White Cheese (+1,00 €)", tr: "+ Beyaz Peynir (+1,00 €)" },
    deReceipt: "+ Weichkäse"
  }
];

function pizzaSizes(p26, p30, p40) {
  return [
    { id: "26cm", label: { de: "Klein 26cm", en: "Small 26cm", tr: "Küçük 26cm" }, deReceipt: "Klein 26cm", price: p26 },
    { id: "30cm", label: { de: "Groß 30cm", en: "Large 30cm", tr: "Büyük 30cm" }, deReceipt: "Groß 30cm", price: p30, default: true },
    { id: "40cm", label: { de: "Jumbo 40cm", en: "Jumbo 40cm", tr: "Jumbo 40cm" }, deReceipt: "Jumbo 40cm", price: p40 }
  ];
}

function kleinGrossSizes(pKlein, pGross) {
  return [
    { id: "klein", label: { de: "Klein", en: "Small", tr: "Küçük" }, deReceipt: "Klein", price: pKlein },
    { id: "gross", label: { de: "Groß", en: "Large", tr: "Büyük" }, deReceipt: "Groß", price: pGross, default: true }
  ];
}

window.MC_CATEGORIES = [
  {
    id: "drehspiess",
    icon: "🥙",
    accent: "#D62424",
    banner: "images/categories/drehspiess.jpg",
    label: { de: "Drehspieß", en: "Kebab & Plates", tr: "Döner & İskender" },
    subtitle: {
      de: "Hähnchen-/Putenspieß nach Döner Art gewürzt, mit Sojaeiweiß und Stärke • Weichkäse +1,00 €",
      en: "Seasoned chicken/turkey rotisserie kebab • Soft white cheese +1.00 €",
      tr: "Özel baharatlı tavuk/hindi döner • Ekstra beyaz peynir +1,00 €"
    }
  },
  {
    id: "tuerkische_pizza",
    icon: "🫓",
    accent: "#E06B19",
    banner: "images/categories/tuerkische_pizza.jpg",
    label: { de: "Türkische Pizza", en: "Turkish Pizza", tr: "Lahmacun" },
    subtitle: {
      de: "Frisch gebackene Türkische Pizza mit Salat und Sauce • Weichkäse +1,00 €",
      en: "Freshly baked lahmacun with crisp salad and sauce • Soft white cheese +1.00 €",
      tr: "Taze salata ve sos ile çıtır lahmacun • Ekstra beyaz peynir +1,00 €"
    }
  },
  {
    id: "yufka",
    icon: "🌯",
    accent: "#C85A17",
    banner: "images/categories/yufka.jpg",
    label: { de: "Yufka", en: "Yufka Wraps", tr: "Yufka Dürüm" },
    subtitle: {
      de: "Frisch gerollte Yufka-Fladen mit Salat und Sauce • Weichkäse +1,00 €",
      en: "Freshly rolled thin flatbread wraps with salad and sauce • Soft white cheese +1.00 €",
      tr: "Taze lavaş ekmeğinde salata ve soslu dürüm • Ekstra beyaz peynir +1,00 €"
    }
  },
  {
    id: "falafel_boerek",
    icon: "🧆",
    accent: "#D97706",
    banner: "images/categories/falafel_boerek.jpg",
    label: { de: "Falafel, Börek & Nuggets", en: "Falafel, Börek & Wings", tr: "Falafel, Börek & Nugget" },
    subtitle: {
      de: "Knuspriger Börek, Kichererbsen-Falafel, Chicken Nuggets & Chicken Wings",
      en: "Crispy cheese börek, chickpea falafel, chicken nuggets & wings",
      tr: "Çıtır sigara böreği, falafel, tavuk nugget ve tavuk kanat tabakları"
    }
  },
  {
    id: "menues",
    icon: "🍟",
    accent: "#D62424",
    banner: "images/categories/menues.jpg",
    label: { de: "Spar-Menüs & Kiddy Box", en: "Combo Meals & Kids", tr: "Menüler & Çocuk Menüsü" },
    subtitle: {
      de: "Komplett-Menüs inklusive knusprigen Pommes und Getränk",
      en: "Value combo meals served with crispy fries and drink",
      tr: "Patates kızartması ve içecek dahil avantajlı menüler"
    }
  },
  {
    id: "pizza",
    icon: "🍕",
    accent: "#D62424",
    banner: "images/categories/pizza.jpg",
    label: { de: "Pizza", en: "Pizza", tr: "Pizza" },
    subtitle: {
      de: "Alle Pizzen mit Tomatensoße und Käse (Klein 26cm • Groß 30cm • Jumbo 40cm) — auch als 60×40cm Party-Pizza telefonisch bestellbar",
      en: "All pizzas with tomato sauce and cheese (Small 26cm • Large 30cm • Jumbo 40cm) — 60×40cm party trays available by phone",
      tr: "Tüm pizzalar domates sosu ve kaşar peynirlidir (Küçük 26cm • Büyük 30cm • Jumbo 40cm) — 60×40cm tepsi pizza için arayınız"
    }
  },
  {
    id: "salate",
    icon: "🥗",
    accent: "#16A34A",
    banner: "images/categories/salate.jpg",
    label: { de: "Salate", en: "Salads", tr: "Salatalar" },
    subtitle: {
      de: "Alle Salate mit Essig & Öl, Cocktailsauce, Knoblauchsauce oder Ajvarsauce",
      en: "All salads served with vinegar & oil, cocktail, garlic or ajvar dressing",
      tr: "Tüm salatalar zeytinyağı-sirke, kokteyl, sarımsaklı veya ajvar sos seçeneğiyle"
    }
  },
  {
    id: "schnitzel",
    icon: "🥩",
    accent: "#B45309",
    banner: "images/categories/schnitzel.jpg",
    label: { de: "Schnitzel", en: "Schnitzel", tr: "Şnitzel" },
    subtitle: {
      de: "Alle Schnitzel aus Putenfleisch mit Pommes und Salat (außer Schnitzel Tasche)",
      en: "Crispy breaded turkey schnitzels served with fries and salad",
      tr: "Hindi etinden çıtır şnitzeller — patates kızartması ve salata ile"
    }
  },
  {
    id: "nudelgerichte",
    icon: "🍝",
    accent: "#DC2626",
    banner: "images/categories/nudelgerichte.jpg",
    label: { de: "Nudelgerichte", en: "Pasta", tr: "Makarnalar" },
    subtitle: {
      de: "Frisch gekochte Rigatoni, Spaghetti und Tortellini",
      en: "Classic Italian-style rigatoni, spaghetti and tortellini",
      tr: "Taze hazırlanan Rigatoni, Spaghetti ve Tortellini çeşitleri"
    }
  },
  {
    id: "ueberbacken",
    icon: "🧀",
    accent: "#EA580C",
    banner: "images/categories/ueberbacken.jpg",
    label: { de: "Überbackene Nudeln", en: "Baked Pasta al Forno", tr: "Fırın Makarnalar" },
    subtitle: {
      de: "Al Forno — im Ofen mit Käse goldbraun überbacken",
      en: "Al Forno — oven-baked pasta gratinated with melted cheese",
      tr: "Al Forno — fırında bol peynirle kızartılmış makarnalar"
    }
  },
  {
    id: "burger",
    icon: "🍔",
    accent: "#C2410C",
    banner: "images/categories/burger.jpg",
    label: { de: "Burger & Baklava", en: "Burgers & Baklava", tr: "Burger & Baklava" },
    subtitle: {
      de: "Hamburger, Cheeseburger, Chickenburger (einzeln oder als Menü mit Pommes & 0,33l Softdrink) + Baklava",
      en: "Burgers & double burgers (single or meal with fries & 0.33l drink) + sweet baklava",
      tr: "Tekli veya patates + 0,33l içecekli burger menüleri ve çıtır baklava"
    }
  },
  {
    id: "grill",
    icon: "🔥",
    accent: "#B91C1C",
    banner: "images/categories/grill.jpg",
    label: { de: "Grillspezialitäten", en: "Grill Specialties", tr: "Izgara Çeşitleri" },
    subtitle: {
      de: "Herzhafte Köfte & Hähnchenspieße mit Pommes oder Reis & Salat",
      en: "Grilled köfte meatballs & chicken skewers with fries or rice & salad",
      tr: "Izgara köfte ve tavuk şiş çeşitleri — patates veya pilav ve salata ile"
    }
  },
  {
    id: "boxes",
    icon: "🥡",
    accent: "#D97706",
    banner: "images/categories/boxes.jpg",
    label: { de: "Boxes to Go", en: "Boxes to Go", tr: "Kutu Lezzetler (Box)" },
    subtitle: {
      de: "Praktisch zum Mitnehmen — heiß & knusprig mit Pommes und Soße nach Wahl",
      en: "Hot & crispy takeaway snack boxes with fries and sauce of choice",
      tr: "Pratik kutuda sıcak çıtır lezzetler — patates kızartması ve sos ile"
    }
  },
  {
    id: "getraenke",
    icon: "🥤",
    accent: "#0284C7",
    banner: "images/categories/getraenke.jpg",
    label: { de: "Getränke", en: "Drinks", tr: "İçecekler" },
    subtitle: {
      de: "Alle Preise bei Pfandflaschen/-dosen zzgl. 0,25 € Pfand",
      en: "Deposit bottles/cans subject to +0.25 € Pfand",
      tr: "Depozitolu şişe/kutularda +0,25 € Pfand uygulanır"
    }
  }
];

window.MC_MENU_ITEMS = [
  // ═════════════════════════════════════════════════════════════
  // 1. DREHSPIESS (01–05, 18)
  // ═════════════════════════════════════════════════════════════
  {
    id: 1,
    code: "01",
    category: "drehspiess",
    name: {
      de: "01. Drehspieß Sandwich",
      en: "01. Kebab Sandwich",
      tr: "01. Ekmek Arası Döner"
    },
    desc: {
      de: "Drehspießfleisch, Salat und Sauce",
      en: "Rotisserie kebab meat, fresh salad and sauce",
      tr: "Döner eti, taze salata ve sos"
    },
    price: 7.50,
    sizes: kleinGrossSizes(6.50, 7.50),
    extras: EXTRA_WEICHKAESE,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["popular"]
  },
  {
    id: 2,
    code: "02",
    category: "drehspiess",
    name: {
      de: "02. Vegetarisches Sandwich",
      en: "02. Vegetarian Sandwich",
      tr: "02. Vejetaryen Sandviç"
    },
    desc: {
      de: "Salat aus der Theke und Sauce",
      en: "Fresh counter salad and sauce in warm bread",
      tr: "Taze tezgah salatası ve sos ile"
    },
    price: 6.50,
    sizes: kleinGrossSizes(5.50, 6.50),
    extras: EXTRA_WEICHKAESE,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["vegetarian"]
  },
  {
    id: 3,
    code: "03",
    category: "drehspiess",
    name: {
      de: "03. Mega Drehspieß Sandwich",
      en: "03. Mega Kebab Sandwich",
      tr: "03. Mega Ekmek Arası Döner"
    },
    desc: {
      de: "Extragroße Portion Drehspießfleisch, Salat und Sauce",
      en: "Extra-large portion of rotisserie kebab meat, salad and sauce",
      tr: "Ekstra bol döner eti, taze salata ve sos"
    },
    price: 12.00,
    extras: EXTRA_WEICHKAESE,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: []
  },
  {
    id: 4,
    code: "04",
    category: "drehspiess",
    name: {
      de: "04. Drehspieß Überbacken",
      en: "04. Oven-Baked Kebab Gratin",
      tr: "04. Fırında Kaşarlı İskender / Döner"
    },
    desc: {
      de: "Brotstücke, Tomatensoße mit Käse überbacken, Knoblauchsoße",
      en: "Bread cubes, tomato sauce baked with melted cheese and garlic sauce",
      tr: "Küp pide ekmeği, domates sosu, fırında erimiş kaşar ve sarımsaklı sos"
    },
    price: 11.00,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: []
  },
  {
    id: 5,
    code: "05",
    category: "drehspiess",
    name: {
      de: "05. Gemüse Drehspieß Sandwich",
      en: "05. Vegetable Kebab Sandwich",
      tr: "05. Sebzeli Ekmek Arası Döner"
    },
    desc: {
      de: "Drehspießfleisch, Paprika, Aubergine, Karotte, Kartoffel und Sauce",
      en: "Kebab meat, bell pepper, eggplant, carrot, potato and sauce",
      tr: "Döner eti, biber, patlıcan, havuç, patates ve sos ile"
    },
    price: 8.50,
    sizes: kleinGrossSizes(7.50, 8.50),
    extras: EXTRA_WEICHKAESE,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["new", "popular"]
  },
  {
    id: 18,
    code: "18",
    category: "drehspiess",
    name: {
      de: "18. Drehspießteller",
      en: "18. Kebab Plate",
      tr: "18. Döner Tabağı"
    },
    desc: {
      de: "Drehspießfleisch mit Pommes oder Reis, Salat und Sauce",
      en: "Rotisserie kebab meat served with fries or rice, salad and sauce",
      tr: "Patates kızartması veya pilav, salata ve sos ile döner tabağı"
    },
    price: 13.50,
    sizes: kleinGrossSizes(11.00, 13.50),
    choice: SIDE_POMMES_REIS,
    extras: EXTRA_WEICHKAESE,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["popular"]
  },

  // ═════════════════════════════════════════════════════════════
  // 2. TÜRKISCHE PIZZA (10, 12)
  // ═════════════════════════════════════════════════════════════
  {
    id: 10,
    code: "10",
    category: "tuerkische_pizza",
    name: {
      de: "10. Türkische Pizza mit Drehspießfleisch",
      en: "10. Turkish Pizza with Kebab Meat",
      tr: "10. Dönerli Lahmacun"
    },
    desc: {
      de: "Drehspießfleisch, Salat, Sauce",
      en: "Filled with rotisserie kebab meat, fresh salad and sauce",
      tr: "Döner eti, taze salata ve sos ile dürüm lahmacun"
    },
    price: 8.50,
    extras: EXTRA_WEICHKAESE,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["popular"]
  },
  {
    id: 12,
    code: "12",
    category: "tuerkische_pizza",
    name: {
      de: "12. Türkische Pizza mit Salat",
      en: "12. Turkish Pizza with Salad",
      tr: "12. Salatalı Lahmacun"
    },
    desc: {
      de: "Salat aus der Theke und Sauce",
      en: "Rolled with fresh counter salad and sauce",
      tr: "Taze tezgah salatası ve sos ile klasik lahmacun"
    },
    price: 7.00,
    extras: EXTRA_WEICHKAESE,
    allergens: ["A", "G"],
    badges: []
  },

  // ═════════════════════════════════════════════════════════════
  // 3. YUFKA (14, 16)
  // ═════════════════════════════════════════════════════════════
  {
    id: 14,
    code: "14",
    category: "yufka",
    name: {
      de: "14. Drehspießfleischrolle / Yufka",
      en: "14. Kebab Yufka Wrap",
      tr: "14. Döner Dürüm (Yufka)"
    },
    desc: {
      de: "Drehspießfleisch, Salat, Sauce",
      en: "Thin flatbread wrap with rotisserie kebab meat, salad and sauce",
      tr: "Taze yufka lavaşta döner eti, salata ve sos"
    },
    price: 8.00,
    extras: EXTRA_WEICHKAESE,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["popular"]
  },
  {
    id: 16,
    code: "16",
    category: "yufka",
    name: {
      de: "16. Vegetarische Rolle / Yufka",
      en: "16. Vegetarian Yufka Wrap",
      tr: "16. Vejetaryen Yufka Dürüm"
    },
    desc: {
      de: "Salat aus der Theke und Sauce",
      en: "Thin flatbread wrap filled with fresh counter salad and sauce",
      tr: "Taze salata ve sos dolgulu vejetaryen dürüm"
    },
    price: 7.00,
    extras: EXTRA_WEICHKAESE,
    allergens: ["A", "G"],
    badges: ["vegetarian"]
  },

  // ═════════════════════════════════════════════════════════════
  // 4. FALAFEL, BÖREK, NUGGETS, WINGS (21–25)
  // ═════════════════════════════════════════════════════════════
  {
    id: 21,
    code: "21",
    category: "falafel_boerek",
    name: {
      de: "21. Börek (5 Stück)",
      en: "21. Cheese Börek (5 pcs)",
      tr: "21. Sigara Böreği (5 Adet)"
    },
    desc: {
      de: "Knuspriger Blätterteig, Käse & Petersilie (jedes weitere Stück 1,00 € mehr)",
      en: "Crispy phyllo pastry rolls with cheese & parsley (each extra piece +1.00 €)",
      tr: "Peynirli ve maydanozlu çıtır börek (her ek adet +1,00 €)"
    },
    price: 4.00,
    allergens: ["A", "C", "G", "K"],
    badges: ["vegetarian"]
  },
  {
    id: 22,
    code: "22",
    category: "falafel_boerek",
    name: {
      de: "22. Falafel Sandwich",
      en: "22. Falafel Sandwich",
      tr: "22. Falafel Sandviç"
    },
    desc: {
      de: "Kichererbsennuggets, Salat aus der Theke und Sauce",
      en: "Crispy chickpea falafel, fresh counter salad and sauce",
      tr: "Çıtır nohut falafel, taze salata ve sos ile ekmek arası"
    },
    price: 7.50,
    allergens: ["A", "C", "F", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 23,
    code: "23",
    category: "falafel_boerek",
    name: {
      de: "23. Falafel Teller",
      en: "23. Falafel Plate",
      tr: "23. Falafel Tabağı"
    },
    desc: {
      de: "Kichererbsennuggets, Pommes oder Reis, Salat und Sauce",
      en: "Chickpea falafel served with fries or rice, salad and sauce",
      tr: "Çıtır falafel, patates veya pilav, salata ve sos ile"
    },
    price: 12.50,
    choice: SIDE_POMMES_REIS,
    allergens: ["A", "C", "F", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 24,
    code: "24",
    category: "falafel_boerek",
    name: {
      de: "24. Chicken Nuggets Teller",
      en: "24. Chicken Nuggets Plate (8 pcs)",
      tr: "24. Chicken Nuggets Tabağı (8 Adet)"
    },
    desc: {
      de: "8 Chicken Nuggets, Pommes oder Reis, Salat und Sauce",
      en: "8 crispy chicken nuggets with fries or rice, salad and sauce",
      tr: "8 adet tavuk nugget, patates veya pilav, salata ve sos ile"
    },
    price: 12.50,
    choice: SIDE_POMMES_REIS,
    allergens: ["A", "C", "F", "G"],
    badges: []
  },
  {
    id: 25,
    code: "25",
    category: "falafel_boerek",
    name: {
      de: "25. Chicken Wings Teller",
      en: "25. Chicken Wings Plate (8 pcs)",
      tr: "25. Tavuk Kanat Tabağı (8 Adet)"
    },
    desc: {
      de: "8 Chicken Wings, Pommes oder Reis, Salat und Sauce",
      en: "8 seasoned chicken wings with fries or rice, salad and sauce",
      tr: "8 adet kızarmış tavuk kanat, patates veya pilav, salata ve sos ile"
    },
    price: 12.50,
    choice: SIDE_POMMES_REIS,
    allergens: ["A", "C", "F", "G"],
    badges: []
  },

  // ═════════════════════════════════════════════════════════════
  // 5. SPAR-MENÜS & KIDDY BOX
  // ═════════════════════════════════════════════════════════════
  {
    id: 101,
    code: "M1",
    category: "menues",
    name: {
      de: "Menü 1 — Großes Drehspieß Sandwich Menü",
      en: "Menu 1 — Large Kebab Sandwich Meal",
      tr: "Menü 1 — Büyük Döner Sandviç Menü"
    },
    desc: {
      de: "Großes Drehspieß Sandwich mit Pommes und Softdrink 0,33l",
      en: "Large kebab sandwich served with fries and 0.33l soft drink",
      tr: "Büyük ekmek arası döner, patates kızartması ve 0,33l içecek"
    },
    price: 12.00,
    choice: SOFTDRINK_CHOICES,
    allergens: ["1", "4", "10", "13", "A", "F", "G", "H", "I"],
    badges: ["popular"]
  },
  {
    id: 102,
    code: "M2",
    category: "menues",
    name: {
      de: "Menü 2 — Kleines Drehspieß Sandwich Menü",
      en: "Menu 2 — Small Kebab Sandwich Meal",
      tr: "Menü 2 — Küçük Döner Sandviç Menü"
    },
    desc: {
      de: "Kleines Drehspieß Sandwich mit Pommes und Softdrink 0,33l",
      en: "Small kebab sandwich served with fries and 0.33l soft drink",
      tr: "Küçük ekmek arası döner, patates kızartması ve 0,33l içecek"
    },
    price: 11.00,
    choice: SOFTDRINK_CHOICES,
    allergens: ["1", "4", "10", "13", "A", "F", "G", "H", "I"],
    badges: []
  },
  {
    id: 103,
    code: "M3",
    category: "menues",
    name: {
      de: "Menü 3 — Drehspießrolle (Yufka) Menü",
      en: "Menu 3 — Kebab Yufka Wrap Meal",
      tr: "Menü 3 — Yufka Dürüm Menü"
    },
    desc: {
      de: "Mit Drehspießrolle, Pommes und Softdrink 0,33l",
      en: "Kebab yufka wrap served with fries and 0.33l soft drink",
      tr: "Döner dürüm (yufka), patates kızartması ve 0,33l içecek"
    },
    price: 12.50,
    choice: SOFTDRINK_CHOICES,
    allergens: ["1", "4", "10", "13", "A", "F", "G", "H", "I"],
    badges: ["popular"]
  },
  {
    id: 104,
    code: "M4",
    category: "menues",
    name: {
      de: "Menü 4 — Türkische Pizza Menü",
      en: "Menu 4 — Turkish Pizza Meal",
      tr: "Menü 4 — Lahmacun Menü"
    },
    desc: {
      de: "Türkische Pizza (mit Drehspießfleisch) mit Pommes und Softdrink 0,33l",
      en: "Turkish pizza with kebab meat, crispy fries and 0.33l soft drink",
      tr: "Dönerli lahmacun, patates kızartması ve 0,33l içecek"
    },
    price: 13.00,
    choice: SOFTDRINK_CHOICES,
    allergens: ["1", "4", "10", "13", "A", "F", "G", "H", "I"],
    badges: []
  },
  {
    id: 105,
    code: "KB",
    category: "menues",
    name: {
      de: "Kiddy Box",
      en: "Kiddy Box (Kids Meal)",
      tr: "Kiddy Box (Çocuk Menüsü)"
    },
    desc: {
      de: "Chicken Nuggets mit Pommes und Capri-Sonne",
      en: "Crispy chicken nuggets with fries and Capri-Sun juice pouch",
      tr: "Çıtır tavuk nugget, patates kızartması ve Capri-Sonne meyve suyu"
    },
    price: 9.00,
    allergens: ["A", "C", "F", "G"],
    badges: []
  },

  // ═════════════════════════════════════════════════════════════
  // 6. PIZZA (26–48C) — Klein 26cm | Groß 30cm | Jumbo 40cm
  // ═════════════════════════════════════════════════════════════
  {
    id: 26,
    code: "26",
    category: "pizza",
    name: { de: "26. Pizza Margherita", en: "26. Pizza Margherita", tr: "26. Pizza Margherita" },
    desc: {
      de: "Mit Tomatensoße und Käse",
      en: "Classic tomato sauce and melted cheese",
      tr: "Domates sosu ve kaşar peyniri ile"
    },
    price: 9.00,
    sizes: pizzaSizes(8.00, 9.00, 15.50),
    allergens: ["2", "A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 27,
    code: "27",
    category: "pizza",
    name: { de: "27. Pizza Salami", en: "27. Pizza Salami", tr: "27. Salamlı Pizza" },
    desc: { de: "Mit Salami", en: "With salami", tr: "Salam ile" },
    price: 10.00,
    sizes: pizzaSizes(8.50, 10.00, 17.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 28,
    code: "28",
    category: "pizza",
    name: { de: "28. Pizza Funghi", en: "28. Pizza Funghi", tr: "28. Mantarlı Pizza (Funghi)" },
    desc: { de: "Mit Champignons", en: "With fresh mushrooms", tr: "Taze mantar ile" },
    price: 10.00,
    sizes: pizzaSizes(8.50, 10.00, 17.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 29,
    code: "29",
    category: "pizza",
    name: { de: "29. Pizza Schinken", en: "29. Pizza Ham", tr: "29. Jambonlu Pizza (Schinken)" },
    desc: { de: "Mit Schinken", en: "With ham", tr: "Jambon ile" },
    price: 10.00,
    sizes: pizzaSizes(8.50, 10.00, 17.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },
  {
    id: 30,
    code: "30",
    category: "pizza",
    name: { de: "30. Pizza Peperoniwurst", en: "30. Pizza Pepperoni Sausage", tr: "30. Peperoni Sucuklu Pizza" },
    desc: { de: "Mit Peperoniwurst", en: "With spicy pepperoni sausage", tr: "Peperoni sosis/sucuk ile" },
    price: 10.00,
    sizes: pizzaSizes(8.50, 10.00, 17.50),
    allergens: ["1", "A", "C", "G"],
    badges: []
  },
  {
    id: 31,
    code: "31",
    category: "pizza",
    name: { de: "31. Pizza Hawaii", en: "31. Pizza Hawaii", tr: "31. Pizza Hawaii" },
    desc: { de: "Mit Schinken und Ananas", en: "With ham and pineapple", tr: "Jambon ve ananas ile" },
    price: 10.50,
    sizes: pizzaSizes(9.00, 10.50, 19.00),
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },
  {
    id: 32,
    code: "32",
    category: "pizza",
    name: { de: "32. Pizza Tonno", en: "32. Pizza Tonno (Tuna)", tr: "32. Ton Balıklı Pizza (Tonno)" },
    desc: { de: "Mit Thunfisch und Zwiebeln", en: "With tuna and onions", tr: "Ton balığı ve soğan ile" },
    price: 11.00,
    sizes: pizzaSizes(9.50, 11.00, 19.50),
    allergens: ["1", "A", "C", "G", "D"],
    badges: []
  },
  {
    id: 33,
    code: "33",
    category: "pizza",
    name: { de: "33. Pizza Mozzarella", en: "33. Pizza Mozzarella", tr: "33. Mozzarella Pizza" },
    desc: { de: "Mit Mozzarella-Käse und frischen Tomaten", en: "With mozzarella cheese and fresh tomatoes", tr: "Mozzarella peyniri ve taze domates ile" },
    price: 10.50,
    sizes: pizzaSizes(9.00, 10.50, 19.00),
    allergens: ["2", "A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 34,
    code: "34",
    category: "pizza",
    name: { de: "34. Pizza Spinat", en: "34. Pizza Spinach", tr: "34. Ispanaklı Pizza" },
    desc: { de: "Mit Spinat", en: "With spinach", tr: "Ispanak ile" },
    price: 10.50,
    sizes: pizzaSizes(9.00, 10.50, 19.00),
    allergens: ["2", "A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 35,
    code: "35",
    category: "pizza",
    name: { de: "35. Pizza Diavolo", en: "35. Pizza Diavolo", tr: "35. Pizza Diavolo (Acılı)" },
    desc: { de: "Mit Paprika, Zwiebeln, grünen Peperoni, Paprikawurst", en: "With bell pepper, onions, green chili peppers, paprika sausage", tr: "Biber, soğan, yeşil biber ve baharatlı sosis ile" },
    price: 11.50,
    sizes: pizzaSizes(9.50, 11.50, 20.50),
    allergens: ["1", "A", "C", "G", "M"],
    badges: ["spicy"]
  },
  {
    id: 36,
    code: "36",
    category: "pizza",
    name: { de: "36. Pizza Scampi", en: "36. Pizza Scampi", tr: "36. Karidesli Pizza (Scampi)" },
    desc: { de: "Mit Scampi und Knoblauch", en: "With prawns and garlic", tr: "Karides ve sarımsak ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "2", "A", "C", "G", "M", "B"],
    badges: []
  },
  {
    id: 37,
    code: "37",
    category: "pizza",
    name: { de: "37. Pizza Frutti de Mare", en: "37. Pizza Frutti di Mare", tr: "37. Deniz Ürünlü Pizza" },
    desc: { de: "Mit Meeresfrüchten", en: "With mixed seafood", tr: "Karışık deniz ürünleri ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 21.50),
    allergens: ["1", "A", "C", "G", "M", "B", "D", "N"],
    badges: []
  },
  {
    id: 38,
    code: "38",
    category: "pizza",
    name: { de: "38. Pizza Speziale", en: "38. Pizza Speziale", tr: "38. Karışık Özel Pizza" },
    desc: { de: "Mit Peperoniwurst, Salami, Schinken, Champignons und Paprika", en: "With pepperoni sausage, salami, ham, mushrooms and bell pepper", tr: "Peperoni, salam, jambon, mantar ve biber ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "A", "C", "G"],
    badges: []
  },
  {
    id: 39,
    code: "39",
    category: "pizza",
    name: { de: "39. Pizza Istanbul", en: "39. Pizza Istanbul", tr: "39. Pizza İstanbul" },
    desc: { de: "Mit Drehspießfleisch, Zwiebeln, Peperoni und Knoblauchsoße", en: "With kebab meat, onions, peppers and garlic sauce", tr: "Döner eti, soğan, biber ve sarımsaklı sos ile" },
    price: 12.50,
    sizes: pizzaSizes(10.50, 12.50, 21.50),
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["popular"]
  },
  {
    id: 40,
    code: "40",
    category: "pizza",
    name: { de: "40. Pizza Vegetarisch", en: "40. Pizza Vegetarian", tr: "40. Sebzeli Vejetaryen Pizza" },
    desc: { de: "Mit Broccoli, Spinat, Mais, Paprika und Zwiebeln", en: "With broccoli, spinach, corn, bell pepper and onions", tr: "Brokoli, ıspanak, mısır, biber ve soğan ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 140,
    code: "40A",
    category: "pizza",
    name: { de: "40A. Pizza Aras", en: "40A. Pizza Aras", tr: "40A. Pizza Aras" },
    desc: { de: "Mit Aubergine, Zwiebel und Paprika", en: "With eggplant, onion and bell pepper", tr: "Patlıcan, soğan ve biber ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 41,
    code: "41",
    category: "pizza",
    name: { de: "41. Pizza Quattro Formaggi", en: "41. Pizza Quattro Formaggi", tr: "41. Dört Peynirli Pizza" },
    desc: { de: "Mit Gouda, Mozzarella, Weichkäse und Gorgonzola", en: "With Gouda, mozzarella, white cheese and Gorgonzola", tr: "Gouda, mozzarella, beyaz peynir ve gorgonzola ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 42,
    code: "42",
    category: "pizza",
    name: { de: "42. Pizza Liberty", en: "42. Pizza Liberty", tr: "42. Pizza Liberty" },
    desc: { de: "Mit Zwiebeln, Ei und Sahnesauce", en: "With onions, egg and cream sauce", tr: "Soğan, yumurta ve kremalı sos ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },
  {
    id: 142,
    code: "42A",
    category: "pizza",
    name: { de: "42A. Pizza Beermann", en: "42A. Pizza Beermann", tr: "42A. Pizza Beermann" },
    desc: { de: "Mit Schinken, Peperoni, Drehspießfleisch, Ei, Cocktail-/Chilisoße", en: "With ham, peppers, kebab meat, egg and cocktail/chili sauce", tr: "Jambon, biber, döner eti, yumurta ve kokteyl/acı sos ile" },
    price: 14.00,
    sizes: pizzaSizes(11.50, 14.00, 22.50),
    allergens: ["1", "2", "4", "A", "F", "G", "H", "I", "C"],
    badges: []
  },
  {
    id: 43,
    code: "43",
    category: "pizza",
    name: { de: "43. Pizza Fantasia", en: "43. Pizza Fantasia", tr: "43. Pizza Fantasia" },
    desc: { de: "Mit Salami, Schinken, fr. Champignons, Paprika, Oliven", en: "With salami, ham, fresh mushrooms, bell pepper and olives", tr: "Salam, jambon, taze mantar, biber ve zeytin ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },
  {
    id: 143,
    code: "43A",
    category: "pizza",
    name: { de: "43A. Pizza Birkenfeld", en: "43A. Pizza Birkenfeld", tr: "43A. Pizza Birkenfeld" },
    desc: { de: "Mit Drehspießfleisch, Champignons, Zwiebeln, Peperoni (scharf) und Paprika", en: "With kebab meat, mushrooms, onions, hot chili peppers and bell pepper", tr: "Döner eti, mantar, soğan, acı biber ve tatlı biber ile" },
    price: 12.50,
    sizes: pizzaSizes(10.50, 12.50, 21.50),
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["popular", "spicy"]
  },
  {
    id: 243,
    code: "43B",
    category: "pizza",
    name: { de: "43B. Pizza BBQ Texas", en: "43B. Pizza BBQ Texas", tr: "43B. Pizza BBQ Texas" },
    desc: { de: "Mit Schinken, Paprikawurst, Mais, Champignons und BBQ-Sauce", en: "With ham, paprika sausage, corn, mushrooms and BBQ sauce", tr: "Jambon, baharatlı sosis, mısır, mantar ve barbekü sos ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },
  {
    id: 44,
    code: "44",
    category: "pizza",
    name: { de: "44. Pizza Ali Baba", en: "44. Pizza Ali Baba", tr: "44. Pizza Ali Baba" },
    desc: { de: "Mit Knoblauchwurst, Champignons, Paprika, Peperoni und Zwiebeln", en: "With Turkish garlic sausage (sucuk), mushrooms, bell pepper, chili peppers and onions", tr: "Sucuk, mantar, biber, peperoni ve soğan ile" },
    price: 12.50,
    sizes: pizzaSizes(10.50, 12.50, 21.50),
    allergens: ["1", "2", "A", "C", "G", "M"],
    badges: []
  },
  {
    id: 45,
    code: "45",
    category: "pizza",
    name: { de: "45. Pizza Chicken", en: "45. Pizza Chicken", tr: "45. Tavuklu Pizza" },
    desc: { de: "Mit Hähnchenbrustfilet, Mais und Zwiebeln", en: "With chicken breast fillet, sweet corn and onions", tr: "Tavuk göğüs fileto, mısır ve soğan ile" },
    price: 12.50,
    sizes: pizzaSizes(10.50, 12.50, 21.50),
    allergens: ["1", "A", "C", "G", "M"],
    badges: []
  },
  {
    id: 46,
    code: "46",
    category: "pizza",
    name: { de: "46. Pizza Mamma", en: "46. Pizza Mamma", tr: "46. Pizza Mamma" },
    desc: { de: "Mit Salami und fr. Champignons", en: "With salami and fresh mushrooms", tr: "Salam ve taze mantar ile" },
    price: 11.00,
    sizes: pizzaSizes(9.50, 11.00, 19.00),
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },
  {
    id: 47,
    code: "47",
    category: "pizza",
    name: { de: "47. Pizza Amore", en: "47. Pizza Amore", tr: "47. Pizza Amore" },
    desc: { de: "Mit Drehspießfleisch, Zwiebeln, Peperoni, Knoblauchsoße, Krautsalat, Eisbergsalat", en: "With kebab meat, onions, peppers, garlic sauce, coleslaw and iceberg lettuce", tr: "Döner eti, soğan, biber, sarımsaklı sos, lahana ve göbek salata ile" },
    price: 13.00,
    sizes: pizzaSizes(11.00, 13.00, 22.50),
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: []
  },
  {
    id: 147,
    code: "47A",
    category: "pizza",
    name: { de: "47A. Pizza Sucuk", en: "47A. Pizza Sucuk", tr: "47A. Sucuklu Pizza" },
    desc: { de: "Mit Knoblauchwurst", en: "With Turkish garlic sausage (sucuk)", tr: "Baharatlı Türk sucuğu ile" },
    price: 10.50,
    sizes: pizzaSizes(9.00, 10.50, 19.00),
    allergens: ["1", "2", "A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 247,
    code: "47B",
    category: "pizza",
    name: { de: "47B. Pizza Bolognese", en: "47B. Pizza Bolognese", tr: "47B. Bolonez Soslu Pizza" },
    desc: { de: "Mit Salami, Schinken, Bolognesesoße", en: "With salami, ham and Bolognese meat sauce", tr: "Salam, jambon ve kıymalı bolonez sos ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 19.00),
    allergens: ["1", "2", "A", "C", "G", "M"],
    badges: []
  },
  {
    id: 48,
    code: "48",
    category: "pizza",
    name: { de: "48. Pizza Piccolo", en: "48. Pizza Piccolo", tr: "48. Pizza Piccolo" },
    desc: { de: "Mit Salami, Schinken, fr. Champignons, Paprika und Zwiebeln", en: "With salami, ham, fresh mushrooms, bell pepper and onions", tr: "Salam, jambon, taze mantar, biber ve soğan ile" },
    price: 12.00,
    sizes: pizzaSizes(10.00, 12.00, 20.50),
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },
  {
    id: 148,
    code: "48A",
    category: "pizza",
    name: { de: "48A. Pizza Calzone (30cm)", en: "48A. Pizza Calzone (30cm)", tr: "48A. Kapalı Pizza Calzone (30cm)" },
    desc: { de: "Mit Salami, Schinken, Paprikawurst und frischen Champignons", en: "Folded pizza with salami, ham, paprika sausage and fresh mushrooms", tr: "Salam, jambon, baharatlı sosis ve taze mantar dolgulu kapalı pizza" },
    price: 12.50,
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },
  {
    id: 248,
    code: "48B",
    category: "pizza",
    name: { de: "48B. Pizza Drehspieß Calzone (30cm)", en: "48B. Kebab Calzone (30cm)", tr: "48B. Dönerli Kapalı Calzone (30cm)" },
    desc: { de: "Mit Drehspießfleisch, Zwiebeln und frischen Champignons", en: "Folded pizza filled with kebab meat, onions and fresh mushrooms", tr: "Döner eti, soğan ve taze mantar dolgulu kapalı pizza" },
    price: 12.50,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: []
  },
  {
    id: 348,
    code: "48C",
    category: "pizza",
    name: { de: "48C. Pizzabrötchen", en: "48C. Pizza Rolls", tr: "48C. Peynirli Pizza Ekmekçikleri" },
    desc: { de: "Mit Tomatensoße und Käse (Extra Belag +1,00 €)", en: "Baked pizza rolls with tomato sauce and cheese (extra topping +1.00 €)", tr: "Domates sosu ve kaşar peynirli fırın ekmekçikleri (ekstra malzeme +1,00 €)" },
    price: 9.00,
    extras: [
      {
        id: "extrabelag_pb",
        price: 1.00,
        label: { de: "+ Extra Belag (+1,00 €)", en: "+ Extra Topping (+1,00 €)", tr: "+ Ekstra Malzeme (+1,00 €)" },
        deReceipt: "+ Extra Belag"
      }
    ],
    allergens: ["1", "2", "A", "C", "G"],
    badges: []
  },

  // ═════════════════════════════════════════════════════════════
  // 7. SALATE (49–53)
  // ═════════════════════════════════════════════════════════════
  {
    id: 49,
    code: "49",
    category: "salate",
    name: { de: "49. Gemischter Salat", en: "49. Mixed Salad", tr: "49. Karışık Mevsim Salatası" },
    desc: { de: "Grüner Salat, Gurken, Tomaten, Zwiebeln, Krautsalat", en: "Green lettuce, cucumbers, tomatoes, onions and coleslaw", tr: "Yeşil salata, salatalık, domates, soğan ve lahana salatası" },
    price: 7.00,
    choice: SALAD_DRESSING,
    allergens: ["2", "A", "C", "G", "M"],
    badges: ["vegetarian"]
  },
  {
    id: 50,
    code: "50",
    category: "salate",
    name: { de: "50. Salat Ali Baba", en: "50. Salad Ali Baba", tr: "50. Ali Baba Salatası" },
    desc: { de: "Grüner Salat, Weichkäse, Tomaten, Gurken, Mais, Oliven und Zwiebeln", en: "Green lettuce, white cheese, tomatoes, cucumbers, corn, olives and onions", tr: "Yeşil salata, beyaz peynir, domates, salatalık, mısır, zeytin ve soğan" },
    price: 8.00,
    choice: SALAD_DRESSING,
    allergens: ["2", "A", "C", "G", "M"],
    badges: ["vegetarian"]
  },
  {
    id: 51,
    code: "51",
    category: "salate",
    name: { de: "51. Italienischer Salat", en: "51. Italian Salad", tr: "51. İtalyan Salatası" },
    desc: { de: "Grüner Salat, Schinken, Ei, Käse, Tomaten, Gurken und Zwiebeln", en: "Green lettuce, ham, egg, cheese, tomatoes, cucumbers and onions", tr: "Yeşil salata, jambon, yumurta, peynir, domates, salatalık ve soğan" },
    price: 8.50,
    choice: SALAD_DRESSING,
    allergens: ["2", "A", "C", "G", "M"],
    badges: []
  },
  {
    id: 52,
    code: "52",
    category: "salate",
    name: { de: "52. Thunfischsalat", en: "52. Tuna Salad", tr: "52. Ton Balıklı Salata" },
    desc: { de: "Grüner Salat, Thunfisch, Käse, Tomaten, Gurken, Zwiebeln", en: "Green lettuce, tuna, cheese, tomatoes, cucumbers and onions", tr: "Yeşil salata, ton balığı, peynir, domates, salatalık ve soğan" },
    price: 8.50,
    choice: SALAD_DRESSING,
    allergens: ["2", "A", "C", "G", "M", "D"],
    badges: []
  },
  {
    id: 53,
    code: "53",
    category: "salate",
    name: { de: "53. Salat Istanbul", en: "53. Salad Istanbul", tr: "53. İstanbul Salatası (Dönerli)" },
    desc: { de: "Grüner Salat, Drehspießfleisch, Weichkäse, Tomaten, Gurken, Mais und Zwiebeln", en: "Green lettuce, kebab meat, white cheese, tomatoes, cucumbers, corn and onions", tr: "Yeşil salata, döner eti, beyaz peynir, domates, salatalık, mısır ve soğan" },
    price: 9.50,
    choice: SALAD_DRESSING,
    allergens: ["4", "A", "F", "G", "H", "I"],
    badges: ["popular"]
  },

  // ═════════════════════════════════════════════════════════════
  // 8. SCHNITZEL (54–57A) — aus Putenfleisch mit Pommes & Salat
  // ═════════════════════════════════════════════════════════════
  {
    id: 54,
    code: "54",
    category: "schnitzel",
    name: { de: "54. Schnitzel Wiener Art", en: "54. Turkey Schnitzel Wiener Style", tr: "54. Hindi Şnitzel (Viyana Usulü)" },
    desc: { de: "Aus Putenfleisch mit Pommes und Salat", en: "Crispy breaded turkey schnitzel with fries and salad", tr: "Çıtır hindi şnitzel, patates kızartması ve salata ile" },
    price: 11.50,
    allergens: ["A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 154,
    code: "54A",
    category: "schnitzel",
    name: { de: "54A. Schnitzel Tasche", en: "54A. Schnitzel Sandwich", tr: "54A. Ekmek Arası Şnitzel" },
    desc: { de: "Mit Salat, Zwiebeln, Tomaten, Ketchup, Mayonnaise oder Sauce", en: "With lettuce, onions, tomatoes, ketchup, mayonnaise or sauce", tr: "Salata, soğan, domates, ketçap, mayonez veya sos ile" },
    price: 9.00,
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 55,
    code: "55",
    category: "schnitzel",
    name: { de: "55. Schnitzel mit Rahmsauce", en: "55. Cream Sauce Schnitzel", tr: "55. Kremalı Soslu Şnitzel" },
    desc: { de: "Mit Rahmsauce, Pommes und Salat", en: "Turkey schnitzel with creamy sauce, fries and salad", tr: "Krema soslu hindi şnitzel, patates ve salata ile" },
    price: 13.50,
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 56,
    code: "56",
    category: "schnitzel",
    name: { de: "56. Jägerschnitzel", en: "56. Jägerschnitzel (Mushroom Sauce)", tr: "56. Avcı Usulü Mantar Soslu Şnitzel" },
    desc: { de: "Mit Jägersauce, Pommes und Salat", en: "Turkey schnitzel with mushroom hunter's sauce, fries and salad", tr: "Mantar soslu hindi şnitzel, patates ve salata ile" },
    price: 13.50,
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 57,
    code: "57",
    category: "schnitzel",
    name: { de: "57. Paprikaschnitzel", en: "57. Paprika Schnitzel", tr: "57. Biber Soslu Şnitzel" },
    desc: { de: "Mit Paprikasauce, Pommes und Salat", en: "Turkey schnitzel with bell pepper sauce, fries and salad", tr: "Paprika biber soslu hindi şnitzel, patates ve salata ile" },
    price: 13.50,
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 157,
    code: "57A",
    category: "schnitzel",
    name: { de: "57A. Schnitzel Hawaii", en: "57A. Schnitzel Hawaii", tr: "57A. Şnitzel Hawaii" },
    desc: { de: "Mit Schinken, Ananas, Sahnesauce und Käse überbacken, dazu Pommes und Salat", en: "Baked with ham, pineapple, cream sauce and cheese, served with fries and salad", tr: "Jambon, ananas, krema sos ve fırında erimiş peynir ile — patates ve salata dahil" },
    price: 13.50,
    allergens: ["A", "C", "G"],
    badges: []
  },

  // ═════════════════════════════════════════════════════════════
  // 9. NUDELGERICHTE (58–62)
  // ═════════════════════════════════════════════════════════════
  {
    id: 58,
    code: "58",
    category: "nudelgerichte",
    name: { de: "58. Rigatoni Bolognese", en: "58. Rigatoni Bolognese", tr: "58. Rigatoni Bolonez" },
    desc: { de: "Mit Hackfleischsauce", en: "With minced meat tomato sauce", tr: "Kıymalı bolonez sos ile" },
    price: 9.00,
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 59,
    code: "59",
    category: "nudelgerichte",
    name: { de: "59. Rigatoni Napoli", en: "59. Rigatoni Napoli", tr: "59. Rigatoni Napoli" },
    desc: { de: "Mit Tomatensoße", en: "With classic tomato sauce", tr: "Domates sosu ile" },
    price: 8.50,
    allergens: ["A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 60,
    code: "60",
    category: "nudelgerichte",
    name: { de: "60. Spaghetti Bolognese", en: "60. Spaghetti Bolognese", tr: "60. Spaghetti Bolonez" },
    desc: { de: "Mit Hackfleischsauce", en: "With minced meat tomato sauce", tr: "Kıymalı bolonez sos ile" },
    price: 9.00,
    allergens: ["A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 61,
    code: "61",
    category: "nudelgerichte",
    name: { de: "61. Spaghetti Napoli", en: "61. Spaghetti Napoli", tr: "61. Spaghetti Napoli" },
    desc: { de: "Mit Tomatensoße", en: "With classic tomato sauce", tr: "Domates sosu ile" },
    price: 8.50,
    allergens: ["A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 62,
    code: "62",
    category: "nudelgerichte",
    name: { de: "62. Tortellini", en: "62. Tortellini", tr: "62. Tortellini" },
    desc: { de: "Mit Schinken, Ei, Käse, Sahnesauce", en: "With ham, egg, cheese and cream sauce", tr: "Jambon, yumurta, peynir ve kremalı sos ile" },
    price: 11.00,
    allergens: ["A", "C", "G"],
    badges: []
  },

  // ═════════════════════════════════════════════════════════════
  // 10. ÜBERBACKENE NUDELGERICHTE (63–66)
  // ═════════════════════════════════════════════════════════════
  {
    id: 63,
    code: "63",
    category: "ueberbacken",
    name: { de: "63. Rigatoni Bolognese al Forno", en: "63. Rigatoni Bolognese al Forno", tr: "63. Fırında Rigatoni Bolonez" },
    desc: { de: "Mit Hackfleischsauce und Käse überbacken", en: "Oven-baked with minced meat sauce and melted cheese", tr: "Kıymalı sos ve fırında erimiş kaşar peyniri ile" },
    price: 10.00,
    allergens: ["A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 64,
    code: "64",
    category: "ueberbacken",
    name: { de: "64. Rigatoni Napoli al Forno", en: "64. Rigatoni Napoli al Forno", tr: "64. Fırında Rigatoni Napoli" },
    desc: { de: "Mit Tomatensoße und Käse überbacken", en: "Oven-baked with tomato sauce and melted cheese", tr: "Domates sosu ve fırında erimiş kaşar peyniri ile" },
    price: 9.50,
    allergens: ["A", "C", "G"],
    badges: ["vegetarian"]
  },
  {
    id: 65,
    code: "65",
    category: "ueberbacken",
    name: { de: "65. Spaghetti Bolognese al Forno", en: "65. Spaghetti Bolognese al Forno", tr: "65. Fırında Spaghetti Bolonez" },
    desc: { de: "Mit Hackfleischsoße und Käse überbacken", en: "Oven-baked with minced meat sauce and melted cheese", tr: "Kıymalı sos ve fırında erimiş kaşar peyniri ile" },
    price: 10.00,
    allergens: ["A", "C", "G"],
    badges: []
  },
  {
    id: 66,
    code: "66",
    category: "ueberbacken",
    name: { de: "66. Spaghetti Napoli al Forno", en: "66. Spaghetti Napoli al Forno", tr: "66. Fırında Spaghetti Napoli" },
    desc: { de: "Mit Tomatensoße und Käse überbacken", en: "Oven-baked with tomato sauce and melted cheese", tr: "Domates sosu ve fırında erimiş kaşar peyniri ile" },
    price: 9.50,
    allergens: ["A", "C", "G"],
    badges: ["vegetarian"]
  },

  // ═════════════════════════════════════════════════════════════
  // 11. HAMBURGER / CHEESE / CHICKENBURGER + BAKLAVA (67–74B)
  // ═════════════════════════════════════════════════════════════
  {
    id: 67,
    code: "67",
    category: "burger",
    name: { de: "67. Hamburger", en: "67. Hamburger", tr: "67. Hamburger" },
    desc: { de: "Mit Salat, Tomaten & Zwiebeln", en: "With lettuce, tomatoes & onions", tr: "Salata, domates ve soğan ile" },
    price: 6.00,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 167,
    code: "67A",
    category: "burger",
    name: { de: "67A. Chickenburger", en: "67A. Chickenburger", tr: "67A. Tavuk Burger" },
    desc: { de: "Mit Salat, Tomaten, Zwiebeln, Chicken", en: "With lettuce, tomatoes, onions & crispy chicken", tr: "Salata, domates, soğan ve çıtır tavuk ile" },
    price: 6.00,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 68,
    code: "68",
    category: "burger",
    name: { de: "68. Cheeseburger", en: "68. Cheeseburger", tr: "68. Cheeseburger" },
    desc: { de: "Mit Salat, Tomaten, Zwiebeln & Käse", en: "With lettuce, tomatoes, onions & cheese", tr: "Salata, domates, soğan ve peynir ile" },
    price: 6.50,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 168,
    code: "68B",
    category: "burger",
    name: { de: "68B. Chili Cheese Burger", en: "68B. Chili Cheese Burger", tr: "68B. Acılı Chili Cheese Burger" },
    desc: { de: "Mit Salat, Tomaten, Zwiebeln, Käse & Chilisoße", en: "With lettuce, tomatoes, onions, cheese & chili sauce", tr: "Salata, domates, soğan, peynir ve acı chili sos ile" },
    price: 6.50,
    allergens: ["A", "C", "G", "K"],
    badges: ["spicy"]
  },
  {
    id: 69,
    code: "69",
    category: "burger",
    name: { de: "69. Hamburger Menü", en: "69. Hamburger Meal", tr: "69. Hamburger Menü" },
    desc: { de: "Hamburger mit Pommes & Softdrink 0,33l", en: "Hamburger with fries & 0.33l soft drink", tr: "Hamburger, patates kızartması ve 0,33l içecek" },
    price: 10.50,
    choice: SOFTDRINK_CHOICES,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 70,
    code: "70",
    category: "burger",
    name: { de: "70. Cheeseburger Menü", en: "70. Cheeseburger Meal", tr: "70. Cheeseburger Menü" },
    desc: { de: "Cheeseburger mit Pommes & Softdrink 0,33l", en: "Cheeseburger with fries & 0.33l soft drink", tr: "Cheeseburger, patates kızartması ve 0,33l içecek" },
    price: 11.00,
    choice: SOFTDRINK_CHOICES,
    allergens: ["A", "C", "G", "K"],
    badges: ["popular"]
  },
  {
    id: 170,
    code: "70A",
    category: "burger",
    name: { de: "70A. Chickenburger Menü", en: "70A. Chickenburger Meal", tr: "70A. Chickenburger Menü" },
    desc: { de: "Chickenburger mit Pommes & Softdrink 0,33l", en: "Chickenburger with fries & 0.33l soft drink", tr: "Tavuk burger, patates kızartması ve 0,33l içecek" },
    price: 10.50,
    choice: SOFTDRINK_CHOICES,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 270,
    code: "70B",
    category: "burger",
    name: { de: "70B. Chili Burger Menü", en: "70B. Chili Burger Meal", tr: "70B. Acılı Chili Burger Menü" },
    desc: { de: "Chili Burger mit Pommes & Softdrink 0,33l", en: "Chili burger with fries & 0.33l soft drink", tr: "Chili burger, patates kızartması ve 0,33l içecek" },
    price: 11.00,
    choice: SOFTDRINK_CHOICES,
    allergens: ["A", "C", "G", "K"],
    badges: ["spicy"]
  },
  {
    id: 71,
    code: "71",
    category: "burger",
    name: { de: "71. Double Hamburger", en: "71. Double Hamburger", tr: "71. Double Hamburger" },
    desc: { de: "Doppelter Hamburger mit Salat, Tomaten & Zwiebeln", en: "Double hamburger with lettuce, tomatoes & onions", tr: "Çift köfteli hamburger, salata, domates ve soğan ile" },
    price: 8.00,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 72,
    code: "72",
    category: "burger",
    name: { de: "72. Double Cheeseburger", en: "72. Double Cheeseburger", tr: "72. Double Cheeseburger" },
    desc: { de: "Doppelter Cheeseburger mit Salat, Tomaten, Zwiebeln & Käse", en: "Double cheeseburger with lettuce, tomatoes, onions & cheese", tr: "Çift köfteli cheeseburger, salata, domates, soğan ve peynir" },
    price: 9.00,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 172,
    code: "72A",
    category: "burger",
    name: { de: "72A. Double Chickenburger", en: "72A. Double Chickenburger", tr: "72A. Double Chickenburger" },
    desc: { de: "Doppelter Chickenburger mit Salat, Tomaten, Zwiebeln & Chicken", en: "Double chickenburger with lettuce, tomatoes, onions & chicken", tr: "Çift kat çıtır tavuklu burger, salata, domates ve soğan" },
    price: 8.00,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 73,
    code: "73",
    category: "burger",
    name: { de: "73. Double Hamburger Menü", en: "73. Double Hamburger Meal", tr: "73. Double Hamburger Menü" },
    desc: { de: "Doppelter Hamburger mit Pommes & Softdrink 0,33l", en: "Double hamburger with fries & 0.33l soft drink", tr: "Double hamburger, patates kızartması ve 0,33l içecek" },
    price: 12.00,
    choice: SOFTDRINK_CHOICES,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 74,
    code: "74",
    category: "burger",
    name: { de: "74. Double Cheeseburger Menü", en: "74. Double Cheeseburger Meal", tr: "74. Double Cheeseburger Menü" },
    desc: { de: "Doppelter Cheeseburger mit Pommes & Softdrink 0,33l", en: "Double cheeseburger with fries & 0.33l soft drink", tr: "Double cheeseburger, patates kızartması ve 0,33l içecek" },
    price: 13.00,
    choice: SOFTDRINK_CHOICES,
    allergens: ["A", "C", "G", "K"],
    badges: ["popular"]
  },
  {
    id: 174,
    code: "74A",
    category: "burger",
    name: { de: "74A. Double Chickenburger Menü", en: "74A. Double Chickenburger Meal", tr: "74A. Double Chickenburger Menü" },
    desc: { de: "Doppelter Chickenburger mit Pommes & Softdrink 0,33l", en: "Double chickenburger with fries & 0.33l soft drink", tr: "Double tavuk burger, patates kızartması ve 0,33l içecek" },
    price: 12.00,
    choice: SOFTDRINK_CHOICES,
    allergens: ["A", "C", "G", "K"],
    badges: []
  },
  {
    id: 274,
    code: "74B",
    category: "burger",
    name: { de: "74B. Baklava (2 Stück)", en: "74B. Baklava (2 pcs)", tr: "74B. Baklava (2 Adet)" },
    desc: { de: "Süßgebäck aus Blätterteig", en: "Sweet layered phyllo pastry with nuts & syrup", tr: "Şerbetli çıtır el açması baklava" },
    price: 3.00,
    allergens: ["A", "G", "E", "M"],
    badges: ["vegetarian"]
  },

  // ═════════════════════════════════════════════════════════════
  // 12. GRILLSPEZIALITÄTEN (75–76A)
  // ═════════════════════════════════════════════════════════════
  {
    id: 75,
    code: "75",
    category: "grill",
    name: { de: "75. Köfte Teller", en: "75. Grilled Köfte Plate", tr: "75. Izgara Köfte Tabağı" },
    desc: { de: "Mit Pommes, Salat und Sauce", en: "Seasoned grilled meatballs with fries, salad and sauce", tr: "Patates kızartması, salata ve sos ile ızgara köfte" },
    price: 14.00,
    allergens: ["5", "A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 175,
    code: "75A",
    category: "grill",
    name: { de: "75A. Köfte Sandwich", en: "75A. Grilled Köfte Sandwich", tr: "75A. Ekmek Arası Köfte" },
    desc: { de: "Mit Pommes, Salat und Sauce", en: "Grilled meatballs in bread with fries, salad and sauce", tr: "Patates, salata ve sos ile ekmek arası ızgara köfte" },
    price: 8.50,
    allergens: ["5", "A", "C", "G"],
    badges: []
  },
  {
    id: 76,
    code: "76",
    category: "grill",
    name: { de: "76. Hähnchen Spieß (4 Stück)", en: "76. Chicken Skewers Plate (4 pcs)", tr: "76. Tavuk Şiş Tabağı (4 Adet)" },
    desc: { de: "Mit Pommes oder Reis & Salat", en: "4 grilled chicken skewers with fries or rice & salad", tr: "4 adet ızgara tavuk şiş — patates veya pilav ve salata ile" },
    price: 14.00,
    choice: SIDE_POMMES_REIS,
    allergens: ["A", "C", "G"],
    badges: ["popular"]
  },
  {
    id: 176,
    code: "76A",
    category: "grill",
    name: { de: "76A. Hähnchen Spieß Sandwich", en: "76A. Chicken Skewer Sandwich", tr: "76A. Ekmek Arası Tavuk Şiş" },
    desc: { de: "Mit Pommes & Salat", en: "Grilled chicken skewer sandwich with fries & salad", tr: "Patates ve salata ile ekmek arası tavuk şiş" },
    price: 8.00,
    allergens: ["A", "C", "G"],
    badges: []
  },

  // ═════════════════════════════════════════════════════════════
  // 13. BOXES TO GO
  // ═════════════════════════════════════════════════════════════
  {
    id: 801,
    code: "",
    category: "boxes",
    name: { de: "Calamaris Box", en: "Calamaris Box", tr: "Kalamar Box" },
    desc: { de: "5 St., Pommes und Soße nach Wahl", en: "5 crispy calamari rings, fries and sauce of choice", tr: "5 adet çıtır kalamar, patates kızartması ve sos" },
    price: 7.50,
    allergens: ["A", "C", "G", "N"],
    badges: []
  },
  {
    id: 802,
    code: "",
    category: "boxes",
    name: { de: "Nuggets Box", en: "Nuggets Box", tr: "Nuggets Box" },
    desc: { de: "5 St., Pommes und Soße nach Wahl", en: "5 chicken nuggets, fries and sauce of choice", tr: "5 adet tavuk nugget, patates kızartması ve sos" },
    price: 7.50,
    allergens: ["A", "C", "G", "F"],
    badges: []
  },
  {
    id: 803,
    code: "",
    category: "boxes",
    name: { de: "Chicken Wings Box", en: "Chicken Wings Box", tr: "Chicken Wings Box" },
    desc: { de: "5 St., Pommes und Soße nach Wahl", en: "5 chicken wings, fries and sauce of choice", tr: "5 adet tavuk kanat, patates kızartması ve sos" },
    price: 7.50,
    allergens: ["A", "C", "G", "F"],
    badges: []
  },
  {
    id: 804,
    code: "",
    category: "boxes",
    name: { de: "Drehspieß Box", en: "Kebab Box", tr: "Döner Box" },
    desc: { de: "Mit Drehspießfleisch, Pommes und Soße", en: "Rotisserie kebab meat over fries with sauce", tr: "Döner eti, patates kızartması ve sos" },
    price: 7.50,
    allergens: ["A", "C", "G", "F", "H", "I"],
    badges: ["popular"]
  },
  {
    id: 805,
    code: "",
    category: "boxes",
    name: { de: "Falafel Box", en: "Falafel Box", tr: "Falafel Box" },
    desc: { de: "5 St., Pommes und Soße nach Wahl", en: "5 crispy falafel balls, fries and sauce of choice", tr: "5 adet çıtır falafel, patates kızartması ve sos" },
    price: 7.50,
    allergens: ["A", "C", "G", "F"],
    badges: ["vegetarian"]
  },
  {
    id: 806,
    code: "",
    category: "boxes",
    name: { de: "Pommes Box", en: "French Fries Box", tr: "Patates Kızartması (Pommes Box)" },
    desc: { de: "Knusprige Pommes frites in der Box", en: "Crispy golden french fries", tr: "Kutuda sıcak çıtır patates kızartması" },
    price: 4.00,
    sizes: kleinGrossSizes(3.00, 4.00),
    allergens: [],
    badges: ["vegan"]
  },

  // ═════════════════════════════════════════════════════════════
  // 14. GETRÄNKE (zzgl. 0,25 € Pfand)
  // ═════════════════════════════════════════════════════════════
  {
    id: 901,
    code: "",
    category: "getraenke",
    name: {
      de: "Softdrink / Mineralwasser",
      en: "Soft Drink / Mineral Water",
      tr: "Meşrubat / Su"
    },
    desc: {
      de: "Coca-Cola, Coca-Cola Light, Fanta, Mezzo Mix, Sprite oder Mineralwasser (zzgl. 0,25 € Pfand)",
      en: "Coca-Cola, Cola Light, Fanta, Mezzo Mix, Sprite or Mineral Water (+0.25 € deposit)",
      tr: "Coca-Cola, Cola Light, Fanta, Mezzo Mix, Sprite veya Su (+0,25 € depozito)"
    },
    price: 2.50,
    sizes: [
      { id: "033l", label: { de: "0,33 L", en: "0.33 L", tr: "0,33 L" }, deReceipt: "0,33L", price: 2.50, default: true },
      { id: "1l", label: { de: "1,0 L", en: "1.0 L", tr: "1,0 L" }, deReceipt: "1,0L", price: 3.50 }
    ],
    choice: {
      id: "sorte",
      label: { de: "Sorte", en: "Flavor", tr: "Çeşit" },
      options: [
        { id: "cola", label: { de: "Coca-Cola", en: "Coca-Cola", tr: "Coca-Cola" }, deReceipt: "Coca-Cola" },
        { id: "cola_light", label: { de: "Coca-Cola Light", en: "Coca-Cola Light", tr: "Coca-Cola Light" }, deReceipt: "Coca-Cola Light" },
        { id: "fanta", label: { de: "Fanta", en: "Fanta", tr: "Fanta" }, deReceipt: "Fanta" },
        { id: "mezzo", label: { de: "Mezzo Mix", en: "Mezzo Mix", tr: "Mezzo Mix" }, deReceipt: "Mezzo Mix" },
        { id: "sprite", label: { de: "Sprite", en: "Sprite", tr: "Sprite" }, deReceipt: "Sprite" },
        { id: "wasser", label: { de: "Mineralwasser", en: "Mineral Water", tr: "Mineralwasser" }, deReceipt: "Mineralwasser" }
      ]
    },
    allergens: ["1", "10", "13"],
    badges: []
  },
  {
    id: 902,
    code: "",
    category: "getraenke",
    name: { de: "Ayran (0,25L)", en: "Ayran Yogurt Drink (0.25L)", tr: "Ayran (0,25L)" },
    desc: { de: "Erfrischendes türkisches Joghurtgetränk (0,25L)", en: "Traditional chilled Turkish yogurt drink (0.25L)", tr: "Soğuk geleneksel ayran (0,25L)" },
    price: 1.50,
    allergens: ["G"],
    badges: ["popular"]
  },
  {
    id: 903,
    code: "",
    category: "getraenke",
    name: { de: "Bier / Mixery / Radler / Malzbier (0,33L)", en: "Beer / Mixery / Radler / Malt Beer (0.33L)", tr: "Bira / Mixery / Radler / Malt İçecek (0,33L)" },
    desc: { de: "0,33L Flasche (zzgl. Pfand)", en: "0.33L bottle (+ deposit)", tr: "0,33L şişe (+ depozito)" },
    price: 3.00,
    choice: {
      id: "bier_sorte",
      label: { de: "Sorte", en: "Type", tr: "Çeşit" },
      options: [
        { id: "bier", label: { de: "Bier", en: "Beer", tr: "Bier" }, deReceipt: "Bier 0,33L" },
        { id: "mixery", label: { de: "Mixery", en: "Mixery", tr: "Mixery" }, deReceipt: "Mixery 0,33L" },
        { id: "radler", label: { de: "Radler", en: "Radler", tr: "Radler" }, deReceipt: "Radler 0,33L" },
        { id: "malzbier", label: { de: "Malzbier", en: "Malt Beer (Non-Alc.)", tr: "Malzbier (Alkolsüz)" }, deReceipt: "Malzbier 0,33L" }
      ]
    },
    allergens: ["A2", "8", "10"],
    badges: []
  },
  {
    id: 904,
    code: "",
    category: "getraenke",
    name: { de: "Red Bull 0,25L / Monster Energy 0,5L", en: "Red Bull 0.25L / Monster Energy 0.5L", tr: "Red Bull 0,25L / Monster Energy 0,5L" },
    desc: { de: "Energy Drink gekühlt (zzgl. 0,25 € Pfand)", en: "Chilled energy drink (+0.25 € deposit)", tr: "Soğuk enerji içeceği (+0,25 € depozito)" },
    price: 3.00,
    choice: {
      id: "energy_sorte",
      label: { de: "Sorte", en: "Drink", tr: "Çeşit" },
      options: [
        { id: "redbull", label: { de: "Red Bull (0,25L)", en: "Red Bull (0.25L)", tr: "Red Bull (0,25L)" }, deReceipt: "Red Bull 0,25L" },
        { id: "monster", label: { de: "Monster Energy (0,5L)", en: "Monster Energy (0.5L)", tr: "Monster Energy (0,5L)" }, deReceipt: "Monster Energy 0,5L" }
      ]
    },
    allergens: ["1", "10", "12"],
    badges: []
  }
];

// ═════════════════════════════════════════════════════════════
// OFFIZIELLE LIEFERSERVICE-GEBIETE & FAHRTKOSTEN
// Lieferzeiten: 12:00 – 22:00 Uhr (Samstag Ruhetag)
// ═════════════════════════════════════════════════════════════
window.MC_DELIVERY_ZONES = [
  {
    id: "zone1",
    minOrder: 16.00,
    fee: 2.00,
    groupLabel: {
      de: "Zone 1 — ab 16,00 € (+2,00 € Fahrtkosten)",
      en: "Zone 1 — min. 16.00 € (+2.00 € delivery fee)",
      tr: "Bölge 1 — min. 16,00 € (+2,00 € yol ücreti)"
    },
    areaSummary: "Birkenfeld & Umweltcampus",
    towns: ["Birkenfeld", "Umweltcampus Birkenfeld"]
  },
  {
    id: "zone2",
    minOrder: 20.00,
    fee: 3.00,
    groupLabel: {
      de: "Zone 2 — ab 20,00 € (+3,00 € Fahrtkosten)",
      en: "Zone 2 — min. 20.00 € (+3.00 € delivery fee)",
      tr: "Bölge 2 — min. 20,00 € (+3,00 € yol ücreti)"
    },
    areaSummary: "Brücken, Buhlenberg, Rimsberg, Schmißberg, Elchweiler, Ellenberg, Dienstweiler, Gollenberg, Dambach",
    towns: [
      "Brücken",
      "Buhlenberg",
      "Rimsberg",
      "Schmißberg",
      "Elchweiler",
      "Ellenberg",
      "Dienstweiler",
      "Gollenberg",
      "Dambach"
    ]
  },
  {
    id: "zone3",
    minOrder: 24.00,
    fee: 4.00,
    groupLabel: {
      de: "Zone 3 — ab 24,00 € (+4,00 € Fahrtkosten)",
      en: "Zone 3 — min. 24.00 € (+4.00 € delivery fee)",
      tr: "Bölge 3 — min. 24,00 € (+4,00 € yol ücreti)"
    },
    areaSummary: "Niederhambach, Achtelsbach, Nohen, Niederbrombach, Oberhambach, Hoppstädten-Weiersbach, Neubrücke, Ellweiler, Rinzenberg, Abentheuer",
    towns: [
      "Niederhambach",
      "Achtelsbach",
      "Nohen",
      "Niederbrombach",
      "Oberhambach",
      "Hoppstädten-Weiersbach",
      "Neubrücke",
      "Ellweiler",
      "Rinzenberg",
      "Abentheuer"
    ]
  },
  {
    id: "zone4",
    minOrder: 38.00,
    fee: 4.00,
    groupLabel: {
      de: "Zone 4 — ab 38,00 € (+4,00 € Fahrtkosten)",
      en: "Zone 4 — min. 38.00 € (+4.00 € delivery fee)",
      tr: "Bölge 4 — min. 38,00 € (+4,00 € yol ücreti)"
    },
    areaSummary: "Meckenbach, Gimbweiler, Kronweiler, Schwollen, Oberbrombach, Hattgenstein, Heimbach, Wilzenberg-Hußweiler",
    towns: [
      "Meckenbach",
      "Gimbweiler",
      "Kronweiler",
      "Schwollen",
      "Oberbrombach",
      "Hattgenstein",
      "Heimbach",
      "Wilzenberg-Hußweiler"
    ]
  }
];
