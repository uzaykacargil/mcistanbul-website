/* ============================================================
   MC ISTANBUL — Frontend Application (DE / EN / TR)
   ============================================================ */

"use strict";

// ─────────────────────────────────────────────
// 1. TRANSLATIONS (DE / EN / TR ONLY)
// ─────────────────────────────────────────────
const i18n = {
  de: {
    "logo-sub": "Pizzeria & Kebabhaus",
    "nav-menu": "Speisekarte",
    "nav-about": "Über uns",
    "nav-location": "Standort",
    "hero-pickup-pill": "Birkenfeld • Nur Selbstabholung per WhatsApp",
    "hero-tagline": "Frisch vom Drehspieß & aus dem Steinofen.\nIhr Kebabhaus in Birkenfeld.",
    "hero-subtext": "Drehspieß-Sandwiches, Yufka, knusprige Pizza, Türkische Pizza, Köfte, Burger & Salate — bequem per WhatsApp vorbestellen und direkt abholen.",
    "hero-cta-order": "🔥 Jetzt Bestellen",
    "hero-cta-location": "📍 Standort & Zeiten",
    "hl-grill-title": "Drehspieß & Steinofen-Pizza",
    "hl-grill-sub": "Täglich frisch in Birkenfeld",
    "hl-wa-title": "Direkt per WhatsApp",
    "hl-wa-sub": "Ohne App & ohne Gebühren",
    "hl-pickup-title": "Schnelle Abholung",
    "hl-pickup-sub": "Am Zimmerbach 1 — ohne Wartezeit",
    "mq-1": "🥙 Drehspieß & Yufka",
    "mq-2": "🍕 Frische Steinofen-Pizza",
    "mq-3": "🫓 Türkische Pizza (Lahmacun)",
    "mq-4": "🧆 Falafel, Köfte & Boxes",
    "mq-5": "🍔 Burger & Schnitzel",
    "mq-6": "🥗 Pasta & Frische Salate",
    "mq-7": "🛍️ Nur Abholung • Birkenfeld",
    "menu-eyebrow": "Pizzeria & Kebabhaus",
    "menu-title": "Speisekarte",
    "menu-subtitle": "Wählen Sie Ihre Lieblingsgerichte und bestellen Sie bequem per WhatsApp zur Abholung in Birkenfeld.",
    "tab-all": "Alle",
    "placeholder-tag": "Platzhalter • Foto folgt",
    "badge-popular": "Beliebt",
    "badge-spicy": "🌶️ Scharf",
    "badge-vegan": "🌱 Vegan",
    "badge-vegetarian": "🧀 Vegetarisch",
    "allergens-prefix": "Allergene",
    "menu-vat": "Alle Preise in Euro (€) inkl. gesetzl. MwSt.",
    "menu-freshly": "Alles wird frisch auf Bestellung zubereitet.",
    "menu-pickup-only": "🛍️ Aktuell nur Selbstabholung (Am Zimmerbach 1, Birkenfeld).",
    "menu-placeholder-notice": "ℹ️ Hinweis: Aktuelle Speisekarte enthält Platzhalter-Produkte & -Bilder — endgültiges Menü folgt in Kürze.",
    "about-eyebrow": "Über MC Istanbul",
    "about-title": "Pizzeria & Kebabhaus in Birkenfeld",
    "about-photo-main": "MC Istanbul Restaurant & Küche",
    "about-photo-hint": "Platzhalter — echtes Foto folgt",
    "about-stat-label": "Frisch & Hausgemacht",
    "about-p1": "Bei MC Istanbul in Birkenfeld genießen Sie saftigen Drehspieß, knusprige Pizza, Türkische Pizza, hausgemachte Köfte, Burger und frische Salate unter einem Dach.",
    "about-p2": "Ob in der Mittagspause oder am Abend — bestellen Sie einfach per WhatsApp vor und holen Sie Ihre Speisen heiß und frisch bei uns Am Zimmerbach 1 ab.",
    "badge-fresh": "🌿 Tägliche Frische",
    "badge-grill": "🍕 Pizza & Kebabhaus",
    "badge-whatsapp": "📲 WhatsApp-Abholung",
    "location-eyebrow": "Besuchen & Abholen",
    "location-title": "Standort & Öffnungszeiten",
    "location-address-label": "Adresse",
    "location-address": "Am Zimmerbach 1, 55765 Birkenfeld",
    "location-phone-label": "Telefon & WhatsApp",
    "location-hours-label": "Öffnungszeiten",
    "location-hours": "Montag: 11:00 – 22:30 Uhr\nDienstag: 11:00 – 22:30 Uhr\nMittwoch: 11:00 – 22:30 Uhr\nDonnerstag: 11:00 – 22:30 Uhr\nFreitag: 11:00 – 22:30 Uhr\nSamstag: Ruhetag (Geschlossen)\nSonntag & Feiertage: 12:00 – 22:30 Uhr",
    "location-directions": "🗺️ Route berechnen",
    "err-name": "Bitte geben Sie Ihren Namen ein.",
    "err-phone": "Bitte geben Sie Ihre Telefonnummer ein.",
    "footer-impressum": "Impressum",
    "footer-datenschutz": "Datenschutz",
    "footer-allergene": "Allergene",
    "footer-kitchen": "🖨️ Küchen-Monitor",
    "footer-rights": "Alle Rechte vorbehalten.",
    "cart-title": "Ihr Warenkorb",
    "cart-empty": "Ihr Warenkorb ist leer.",
    "cart-pickup-tag": "Nur Selbstabholung (Abholung im Laden)",
    "cart-total": "Gesamt",
    "cart-note-label": "Anmerkung für die Küche (optional)",
    "cart-note-placeholder": "Z.B. ohne Zwiebeln, extra scharf, Knoblauchsoße...",
    "cart-closed-note": "Aktuell außerhalb der Bestellzeiten. Bitte versuchen Sie es während unserer Öffnungszeiten erneut.",
    "cart-checkout": "📲 Per WhatsApp bestellen",
    "cart-max-note": "Für größere Bestellungen bitte anrufen.",
    "cart-disclaimer": "Ihre Bestellung wird in WhatsApp vorbereitet und nach dem Absenden direkt an unsere Küche übermittelt.",
    "checkout-title": "Bestellung abschließen",
    "checkout-subtitle": "Bitte füllen Sie Ihre Daten aus, bevor Sie zu WhatsApp weitergeleitet werden.",
    "checkout-err-fields": "Bitte füllen Sie Name und Telefonnummer aus.",
    "checkout-pickup-only-note": "Nur Selbstabholung: Ihre Bestellung wird nach dem Absenden in WhatsApp direkt in unserer Küche gedruckt und frisch vorbereitet.",
    "checkout-prep-note": "Die voraussichtliche Abholzeit teilen wir Ihnen im Anschluss per WhatsApp mit.",
    "checkout-order-type": "Art der Bestellung",
    "checkout-pickup": "🛍️ Abholung",
    "checkout-delivery": "🚗 Lieferung (bald)",
    "checkout-name": "Vor- und Nachname",
    "checkout-name-ph": "Max Mustermann",
    "checkout-phone": "Telefon",
    "checkout-captcha-err": "Bitte bestätigen Sie, dass Sie kein Roboter sind.",
    "checkout-confirm": "📲 Bestätigen & via WhatsApp bestellen",
    "toast-added": "zum Warenkorb hinzugefügt",
    "toast-wa-ready": "WhatsApp geöffnet — bitte dort auf Senden tippen!",
    "qr-opt2": "Speisekarte & Abholung",
    "qr-opt2-sub": "Menü ansehen & per WhatsApp bestellen",
    "qr-insta-sub": "Folgen Sie uns @mcistanbul",
    "qr-opt3": "Google Bewertung",
    "qr-opt3-sub": "Bewerten Sie uns auf Google",
    "impressum-title": "Impressum",
    "datenschutz-title": "Datenschutzerklärung",
    "allergen-title": "Allergene & Zusatzhinweise (EU 1169/2011)",
    "allergen-intro": "Allergene sind gemäß EU-Lebensmittelinformationsverordnung (1169/2011) gekennzeichnet:",
    "allergen-A": "Glutenhaltiges Getreide (Weizen, Gerste, Roggen)",
    "allergen-B": "Krebstiere",
    "allergen-C": "Eier",
    "allergen-D": "Fisch",
    "allergen-E": "Erdnüsse",
    "allergen-F": "Sojabohnen",
    "allergen-G": "Milch / Laktose",
    "allergen-H": "Schalenfrüchte (z. B. Pistazien, Haselnüsse)",
    "allergen-I": "Sellerie",
    "allergen-J": "Senf",
    "allergen-K": "Sesamsamen",
    "allergen-L": "Schwefeldioxid / Sulfite",
    "allergen-M": "Lupinen",
    "allergen-N": "Weichtiere",
    "allergen-note": "⚠️ Bei Allergien oder Unverträglichkeiten informieren Sie uns bitte vor der Bestellung.",
    "impressum-html": `
      <h3>Angaben gemäß &sect; 5 DDG / TMG</h3>
      <p><strong>MC Istanbul — Pizzeria &amp; Kebabhaus</strong><br/>
      Am Zimmerbach 1, 55765 Birkenfeld<br/>
      <em>(Inhaber / Rechtsform &amp; Steuernummer werden vor Live-Gang ergänzt)</em></p>
      <h3>Kontakt</h3>
      <p>Telefon: <span data-cfg="phone">06782 / 98 98 691</span><br/>
      E-Mail: <span data-cfg="email">info@mcistanbul.de</span></p>
      <p class="legal-note">Platzhalter-Impressum für die Testphase. Bitte vor Veröffentlichung alle Pflichtangaben eintragen.</p>
    `,
    "datenschutz-html": `
      <h3>1. Verantwortlicher</h3>
      <p>MC ISTANBUL — Kontaktdaten siehe Impressum.</p>
      <h3>2. WhatsApp-Bestellungen &amp; Küchenbon-Übermittlung</h3>
      <p>Bestellungen erfolgen über WhatsApp Business (Meta WhatsApp Cloud API). Nach dem Absenden Ihrer Bestellung in WhatsApp werden Ihre Bestellangaben (Name, Telefonnummer, ausgewählte Speisen, Anmerkungen) automatisiert an unseren Küchendrucker zur Zubereitung Ihrer Abholbestellung übermittelt.</p>
      <p>Es gelten die Datenschutzrichtlinien von WhatsApp: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener">WhatsApp Privacy Policy</a>.</p>
      <h3>3. Cookies &amp; Lokale Speicherung</h3>
      <p>Diese Website verwendet ausschließlich <code>localStorage</code> zur Speicherung Ihrer Spracheinstellung (DE/EN/TR). Es werden keine Werbe- oder Tracking-Cookies eingesetzt.</p>
      <h3>4. Ihre Rechte (DSGVO)</h3>
      <p>Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer gespeicherten Daten gemäß DSGVO.</p>
    `
  },

  en: {
    "logo-sub": "Pizzeria & Kebabhaus",
    "nav-menu": "Menu",
    "nav-about": "About Us",
    "nav-location": "Location",
    "hero-pickup-pill": "Birkenfeld • Pickup Only via WhatsApp",
    "hero-tagline": "Fresh Kebab & Stone-Oven Pizza.\nYour Kebabhaus in Birkenfeld.",
    "hero-subtext": "Kebab sandwiches, yufka wraps, crispy pizza, Turkish pizza, köfte, burgers & fresh salads — pre-order via WhatsApp and pick up hot.",
    "hero-cta-order": "🔥 Order Now",
    "hero-cta-location": "📍 Location & Hours",
    "hl-grill-title": "Kebab & Stone-Oven Pizza",
    "hl-grill-sub": "Prepared fresh daily in Birkenfeld",
    "hl-wa-title": "Direct via WhatsApp",
    "hl-wa-sub": "No app & zero platform fees",
    "hl-pickup-title": "Fast Pickup",
    "hl-pickup-sub": "Am Zimmerbach 1 — skip the wait",
    "mq-1": "🥙 Kebab & Yufka Wraps",
    "mq-2": "🍕 Fresh Stone-Oven Pizza",
    "mq-3": "🫓 Turkish Pizza (Lahmacun)",
    "mq-4": "🧆 Falafel, Köfte & Boxes",
    "mq-5": "🍔 Burgers & Schnitzel",
    "mq-6": "🥗 Pasta & Fresh Salads",
    "mq-7": "🛍️ Pickup Only • Birkenfeld",
    "menu-eyebrow": "Pizzeria & Kebabhaus",
    "menu-title": "Our Menu",
    "menu-subtitle": "Add your favorite dishes to the cart and order effortlessly via WhatsApp for pickup in Birkenfeld.",
    "tab-all": "All",
    "placeholder-tag": "Placeholder • Photo Coming Soon",
    "badge-popular": "Popular",
    "badge-spicy": "🌶️ Spicy",
    "badge-vegan": "🌱 Vegan",
    "badge-vegetarian": "🧀 Vegetarian",
    "allergens-prefix": "Allergens",
    "menu-vat": "All prices are in Euro (€) including statutory VAT.",
    "menu-freshly": "Everything is freshly prepared to order.",
    "menu-pickup-only": "🛍️ Currently pickup only (Am Zimmerbach 1, Birkenfeld).",
    "menu-placeholder-notice": "ℹ️ Note: Menu currently contains placeholder items & visuals — final dishes and photos will be updated shortly.",
    "about-eyebrow": "About MC Istanbul",
    "about-title": "Pizzeria & Kebabhaus in Birkenfeld",
    "about-photo-main": "MC Istanbul Restaurant & Kitchen",
    "about-photo-hint": "Placeholder — real photo coming soon",
    "about-stat-label": "Fresh & Homemade",
    "about-p1": "At MC Istanbul in Birkenfeld we bring together freshly carved kebab, stone-baked pizza, Turkish pizza, grilled köfte, burgers and crisp salads under one roof.",
    "about-p2": "Whether for lunch or dinner — pre-order effortlessly via WhatsApp and pick up your meal piping hot at Am Zimmerbach 1.",
    "badge-fresh": "🌿 Fresh Daily",
    "badge-grill": "🍕 Pizza & Kebabhaus",
    "badge-whatsapp": "📲 WhatsApp Pickup",
    "location-eyebrow": "Visit & Pick Up",
    "location-title": "Location & Opening Hours",
    "location-address-label": "Address",
    "location-address": "Am Zimmerbach 1, 55765 Birkenfeld",
    "location-phone-label": "Phone & WhatsApp",
    "location-hours-label": "Opening Hours",
    "location-hours": "Monday: 11:00 – 22:30\nTuesday: 11:00 – 22:30\nWednesday: 11:00 – 22:30\nThursday: 11:00 – 22:30\nFriday: 11:00 – 22:30\nSaturday: Closed\nSunday & Holidays: 12:00 – 22:30",
    "location-directions": "🗺️ Get Directions",
    "err-name": "Please enter your name.",
    "err-phone": "Please enter your phone number.",
    "footer-impressum": "Legal Notice",
    "footer-datenschutz": "Privacy Policy",
    "footer-allergene": "Allergens",
    "footer-kitchen": "🖨️ Kitchen Monitor",
    "footer-rights": "All rights reserved.",
    "cart-title": "Your Cart",
    "cart-empty": "Your cart is empty.",
    "cart-pickup-tag": "Pickup Only (In-Store Collection)",
    "cart-total": "Total",
    "cart-note-label": "Kitchen note (optional)",
    "cart-note-placeholder": "e.g. no onions, extra spicy, garlic sauce...",
    "cart-closed-note": "Ordering is currently closed outside opening hours. Please try again during opening hours.",
    "cart-checkout": "📲 Order via WhatsApp",
    "cart-max-note": "For larger quantities please call us.",
    "cart-disclaimer": "Your order opens in WhatsApp and prints straight to our kitchen as soon as you press Send.",
    "checkout-title": "Complete Your Order",
    "checkout-subtitle": "Please fill in your details before continuing to WhatsApp.",
    "checkout-err-fields": "Please fill in your name and phone number.",
    "checkout-pickup-only-note": "Pickup Only: Once you tap Send in WhatsApp, your order prints directly in our kitchen and is prepared fresh.",
    "checkout-prep-note": "We will reply on WhatsApp with your estimated pickup time.",
    "checkout-order-type": "Order Type",
    "checkout-pickup": "🛍️ Pickup",
    "checkout-delivery": "🚗 Delivery (soon)",
    "checkout-name": "Full Name",
    "checkout-name-ph": "John Doe",
    "checkout-phone": "Phone",
    "checkout-captcha-err": "Please confirm you are not a robot.",
    "checkout-confirm": "📲 Confirm & Order via WhatsApp",
    "toast-added": "added to cart",
    "toast-wa-ready": "WhatsApp opened — tap Send to submit your order!",
    "qr-opt2": "Menu & Pickup Order",
    "qr-opt2-sub": "Browse menu & order via WhatsApp",
    "qr-insta-sub": "Follow us @mcistanbul",
    "qr-opt3": "Google Review",
    "qr-opt3-sub": "Rate us on Google",
    "impressum-title": "Legal Notice",
    "datenschutz-title": "Privacy Policy",
    "allergen-title": "Allergens & Info (EU 1169/2011)",
    "allergen-intro": "Allergens are labeled in accordance with EU Regulation 1169/2011:",
    "allergen-A": "Gluten-containing cereals (wheat, barley, rye)",
    "allergen-B": "Crustaceans",
    "allergen-C": "Eggs",
    "allergen-D": "Fish",
    "allergen-E": "Peanuts",
    "allergen-F": "Soybeans",
    "allergen-G": "Milk / Lactose",
    "allergen-H": "Tree nuts (e.g. pistachios, hazelnuts)",
    "allergen-I": "Celery",
    "allergen-J": "Mustard",
    "allergen-K": "Sesame seeds",
    "allergen-L": "Sulphur dioxide / Sulphites",
    "allergen-M": "Lupin",
    "allergen-N": "Molluscs",
    "allergen-note": "⚠️ If you have allergies or intolerances, please inform us before ordering.",
    "impressum-html": `
      <h3>Legal Information (&sect; 5 DDG / TMG)</h3>
      <p><strong>MC Istanbul — Pizzeria &amp; Kebabhaus</strong><br/>
      Am Zimmerbach 1, 55765 Birkenfeld, Germany<br/>
      <em>(Owner / legal entity &amp; tax ID to be completed before launch)</em></p>
      <h3>Contact</h3>
      <p>Phone: <span data-cfg="phone">06782 / 98 98 691</span><br/>
      Email: <span data-cfg="email">info@mcistanbul.de</span></p>
      <p class="legal-note">Placeholder legal notice for testing phase. Complete required German business details before public launch.</p>
    `,
    "datenschutz-html": `
      <h3>1. Data Controller</h3>
      <p>MC ISTANBUL — see Legal Notice for contact details.</p>
      <h3>2. WhatsApp Ordering &amp; Kitchen Ticket Printing</h3>
      <p>Orders are placed via WhatsApp Business (Meta WhatsApp Cloud API). Once you send your order message in WhatsApp, your order details (name, phone number, items, kitchen note) are automatically transmitted to our kitchen ticket printer to prepare your pickup order.</p>
      <p>WhatsApp's privacy policy applies: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener">WhatsApp Privacy Policy</a>.</p>
      <h3>3. Cookies &amp; Local Storage</h3>
      <p>This website only uses <code>localStorage</code> to save your language choice (DE/EN/TR). No marketing or tracking cookies are used.</p>
      <h3>4. Your Rights (GDPR)</h3>
      <p>You have the right to request access, correction, or deletion of your data under GDPR.</p>
    `
  },

  tr: {
    "logo-sub": "Pizzeria & Kebabhaus",
    "nav-menu": "Menü",
    "nav-about": "Hakkımızda",
    "nav-location": "Konum",
    "hero-pickup-pill": "Birkenfeld • Şimdilik Sadece Gel-Al (Abholung)",
    "hero-tagline": "Taze Döner & Taş Fırın Pizza.\nBirkenfeld'in Kebabhaus'u.",
    "hero-subtext": "Ekmek arası döner, yufka dürüm, çıtır pizza, lahmacun, köfte, burger ve taze salatalar — WhatsApp'tan kolayca ön sipariş verin, beklemeden teslim alın.",
    "hero-cta-order": "🔥 Hemen Sipariş Ver",
    "hero-cta-location": "📍 Konum & Saatler",
    "hl-grill-title": "Döner & Taş Fırın Pizza",
    "hl-grill-sub": "Birkenfeld'de her gün taze",
    "hl-wa-title": "Doğrudan WhatsApp'tan",
    "hl-wa-sub": "Uygulamasız & komisyonsuz",
    "hl-pickup-title": "Hızlı Gel-Al (Abholung)",
    "hl-pickup-sub": "Am Zimmerbach 1 — beklemeden alın",
    "mq-1": "🥙 Döner & Yufka Dürüm",
    "mq-2": "🍕 Taş Fırın Pizza",
    "mq-3": "🫓 Çıtır Lahmacun",
    "mq-4": "🧆 Falafel, Köfte & Box",
    "mq-5": "🍔 Burger & Şnitzel",
    "mq-6": "🥗 Makarna & Taze Salata",
    "mq-7": "🛍️ Sadece Gel-Al • Birkenfeld",
    "menu-eyebrow": "Pizzeria & Kebabhaus",
    "menu-title": "Menümüz",
    "menu-subtitle": "Ürünleri sepete ekleyin ve Birkenfeld'den gel-al (Abholung) için WhatsApp üzerinden tek tıkla sipariş verin.",
    "tab-all": "Tümü",
    "placeholder-tag": "Örnek Ürün • Fotoğraf Eklenecek",
    "badge-popular": "Popüler",
    "badge-spicy": "🌶️ Acılı",
    "badge-vegan": "🌱 Vegan",
    "badge-vegetarian": "🧀 Vejetaryen",
    "allergens-prefix": "Alerjenler",
    "menu-vat": "Tüm fiyatlar Euro (€) cinsindendir ve KDV dahildir.",
    "menu-freshly": "Tüm yemeklerimiz sipariş üzerine taze hazırlanır.",
    "menu-pickup-only": "🛍️ Şimdilik yalnızca Gel-Al (Am Zimmerbach 1, Birkenfeld) aktiftir.",
    "menu-placeholder-notice": "ℹ️ Not: Menüde şimdilik örnek (placeholder) ürünler yer almaktadır — nihai ürünler ve fotoğraflar yakında güncellenecektir.",
    "about-eyebrow": "MC Istanbul Hakkında",
    "about-title": "Birkenfeld'de Pizzeria & Kebabhaus",
    "about-photo-main": "MC Istanbul Mekan & Mutfak",
    "about-photo-hint": "Geçici yer tutucu — gerçek fotoğraf eklenecek",
    "about-stat-label": "Taze & Ev Yapımı",
    "about-p1": "Birkenfeld'deki MC Istanbul'da taze döner, çıtır taş fırın pizza, lahmacun, ev yapımı köfte, burger ve günlük taze salataları tek çatı altında sunuyoruz.",
    "about-p2": "İster öğle molasında ister akşam yemeğinde — WhatsApp'tan hızlıca sipariş verin, Am Zimmerbach 1'den sıcağı sıcağına teslim alın.",
    "badge-fresh": "🌿 Günlük Taze Malzeme",
    "badge-grill": "🍕 Pizza & Kebabhaus",
    "badge-whatsapp": "📲 WhatsApp Gel-Al",
    "location-eyebrow": "Ziyaret & Teslim Alma",
    "location-title": "Konum & Çalışma Saatleri",
    "location-address-label": "Adres",
    "location-address": "Am Zimmerbach 1, 55765 Birkenfeld",
    "location-phone-label": "Telefon & WhatsApp",
    "location-hours-label": "Çalışma Saatleri",
    "location-hours": "Pazartesi: 11:00 – 22:30\nSalı: 11:00 – 22:30\nÇarşamba: 11:00 – 22:30\nPerşembe: 11:00 – 22:30\nCuma: 11:00 – 22:30\nCumartesi: Kapalı (Ruhetag)\nPazar & Resmi Tatiller: 12:00 – 22:30",
    "location-directions": "🗺️ Yol Tarifi Al",
    "err-name": "Lütfen adınızı ve soyadınızı girin.",
    "err-phone": "Lütfen telefon numaranızı girin.",
    "footer-impressum": "Künye (Impressum)",
    "footer-datenschutz": "Gizlilik (Datenschutz)",
    "footer-allergene": "Alerjenler",
    "footer-kitchen": "🖨️ Mutfak Ekranı",
    "footer-rights": "Tüm hakları saklıdır.",
    "cart-title": "Sepetiniz",
    "cart-empty": "Sepetiniz şu an boş.",
    "cart-pickup-tag": "Sadece Gel-Al (Abholung)",
    "cart-total": "Toplam",
    "cart-note-label": "Mutfak notu (isteğe bağlı)",
    "cart-note-placeholder": "Örn. soğansız olsun, ekstra acı, sarımsaklı sos...",
    "cart-closed-note": "Şu an sipariş saatleri dışındayız. Lütfen çalışma saatlerimiz içinde tekrar deneyin.",
    "cart-checkout": "📲 WhatsApp ile Sipariş Ver",
    "cart-max-note": "Daha yüksek adetli siparişler için lütfen bizi arayın.",
    "cart-disclaimer": "Siparişiniz WhatsApp'ta hazırlanır; gönder dediğiniz anda doğrudan mutfak yazıcımıza düşer.",
    "checkout-title": "Siparişi Tamamla",
    "checkout-subtitle": "WhatsApp'a geçmeden önce bilgilerinizi doldurun.",
    "checkout-err-fields": "Lütfen ad soyad ve telefon numaranızı girin.",
    "checkout-pickup-only-note": "Sadece Gel-Al (Abholung): WhatsApp'ta gönder tuşuna bastığınızda siparişiniz doğrudan mutfak fişi olarak basılır ve hazırlanmaya başlar.",
    "checkout-prep-note": "Tahmini teslim alma süresi WhatsApp üzerinden size bildirilecektir.",
    "checkout-order-type": "Teslimat Türü",
    "checkout-pickup": "🛍️ Gel-Al (Abholung)",
    "checkout-delivery": "🚗 Paket Servis (yakında)",
    "checkout-name": "Ad Soyad",
    "checkout-name-ph": "Ahmet Yılmaz",
    "checkout-phone": "Telefon",
    "checkout-captcha-err": "Lütfen robot olmadığınızı doğrulayın.",
    "checkout-confirm": "📲 Onayla ve WhatsApp'tan Gönder",
    "toast-added": "sepete eklendi",
    "toast-wa-ready": "WhatsApp açıldı — siparişi tamamlamak için Gönder'e basın!",
    "qr-opt2": "Menü & Gel-Al Sipariş",
    "qr-opt2-sub": "Menüyü incele ve WhatsApp'tan sipariş ver",
    "qr-insta-sub": "Bizi takip edin @mcistanbul",
    "qr-opt3": "Google Değerlendirme",
    "qr-opt3-sub": "Bizi Google'da değerlendirin",
    "impressum-title": "Yasal Künye (Impressum)",
    "datenschutz-title": "Gizlilik Politikası (DSGVO)",
    "allergen-title": "Alerjenler & Bilgilendirme (EU 1169/2011)",
    "allergen-intro": "Alerjenler AB Gıda Bilgilendirme Yönetmeliği (1169/2011) uyarınca harflerle belirtilmiştir:",
    "allergen-A": "Gluten içeren tahıllar (buğday, arpa, çavdar)",
    "allergen-B": "Kabuklular",
    "allergen-C": "Yumurta",
    "allergen-D": "Balık",
    "allergen-E": "Yer fıstığı",
    "allergen-F": "Soya fasulyesi",
    "allergen-G": "Süt / Laktoz",
    "allergen-H": "Sert kabuklu yemişler (Antep fıstığı, fındık vb.)",
    "allergen-I": "Kereviz",
    "allergen-J": "Hardal",
    "allergen-K": "Susam tohumu",
    "allergen-L": "Kükürt dioksit / Sülfitler",
    "allergen-M": "Acı bakla",
    "allergen-N": "Yumuşakçalar",
    "allergen-note": "⚠️ Alerji veya gıda hassasiyetiniz varsa lütfen siparişten önce bize bilgi verin.",
    "impressum-html": `
      <h3>&sect; 5 DDG / TMG Uyarınca Yasal Bilgiler</h3>
      <p><strong>MC Istanbul — Pizzeria &amp; Kebabhaus</strong><br/>
      Am Zimmerbach 1, 55765 Birkenfeld, Almanya<br/>
      <em>(Resmi şirket unvanı, yetkili kişi ve vergi no yayın öncesi eklenecektir)</em></p>
      <h3>İletişim</h3>
      <p>Telefon: <span data-cfg="phone">06782 / 98 98 691</span><br/>
      E-Posta: <span data-cfg="email">info@mcistanbul.de</span></p>
      <p class="legal-note">Test aşaması için geçici künye metnidir. Yayın öncesi Almanya yasal bilgileri tamamlanmalıdır.</p>
    `,
    "datenschutz-html": `
      <h3>1. Veri Sorumlusu</h3>
      <p>MC ISTANBUL — iletişim bilgileri için Künye (Impressum) bölümüne bakınız.</p>
      <h3>2. WhatsApp Siparişleri ve Mutfak Fişi Aktarımı</h3>
      <p>Siparişler WhatsApp Business (Meta WhatsApp Cloud API) üzerinden alınır. WhatsApp'ta sipariş mesajını gönderdiğinizde, gel-al siparişinizin hazırlanabilmesi için adınız, telefon numaranız, seçtiğiniz ürünler ve mutfak notunuz otomatik olarak mutfak fiş yazıcımıza iletilir.</p>
      <p>WhatsApp gizlilik politikası geçerlidir: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener">WhatsApp Privacy Policy</a>.</p>
      <h3>3. Çerezler &amp; Yerel Depolama</h3>
      <p>Bu site yalnızca dil seçiminizi (DE/EN/TR) hatırlamak için <code>localStorage</code> kullanır. Reklam veya takip çerezi kullanılmaz.</p>
      <h3>4. Haklarınız (DSGVO / GDPR)</h3>
      <p>DSGVO kapsamında verileriniz hakkında bilgi alma, düzeltme ve silme hakkına sahipsiniz.</p>
    `
  }
};

// ─────────────────────────────────────────────
// 2. APP STATE & RUNTIME SERVER CONFIG
// ─────────────────────────────────────────────
const SUPPORTED_LANGS = ["de", "en", "tr"];
const MAX_ITEM_QTY = 9;
const ORDER_TIMEZONE = "Europe/Berlin";

// Brochure opening hours (Mo–Fr 11:00–22:30, Sa Ruhetag, So 12:00–22:30)
const WEEKLY_SCHEDULE = {
  Mon: [11 * 60, 22 * 60 + 30],
  Tue: [11 * 60, 22 * 60 + 30],
  Wed: [11 * 60, 22 * 60 + 30],
  Thu: [11 * 60, 22 * 60 + 30],
  Fri: [11 * 60, 22 * 60 + 30],
  Sat: null, // Samstag Ruhetag
  Sun: [12 * 60, 22 * 60 + 30]
};

let serverConfig = {
  restaurantName: "MC Istanbul",
  whatsappNumber: "4967829898691",
  phone: "06782 / 98 98 691",
  email: "info@mcistanbul.de",
  allowOrdersAnytime: true,
  recaptchaSiteKey: ""
};

let cart = [];
let currentLang = "de";
let currentCategory = "all";
let checkoutRecaptchaWidgetId = null;

// ─────────────────────────────────────────────
// 3. UTILITIES
// ─────────────────────────────────────────────
function fmtEur(num) {
  return `${Number(num || 0).toFixed(2).replace(".", ",")} €`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key]) || i18n.de[key] || key;
}

function showToast(text, durationMs = 2800) {
  let toast = document.getElementById("add-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "add-toast";
    toast.className = "add-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.remove("add-toast--show");
  void toast.offsetWidth;
  toast.classList.add("add-toast--show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("add-toast--show"), durationMs);
}

// ─────────────────────────────────────────────
// 4. LOAD BACKEND PUBLIC CONFIG
// ─────────────────────────────────────────────
async function loadServerConfig() {
  try {
    const resp = await fetch("/api/config");
    if (!resp.ok) return;
    const cfg = await resp.json();
    serverConfig = { ...serverConfig, ...cfg };
    applyConfigToDom();
    updateOrderingAvailability();
    if (serverConfig.recaptchaSiteKey) {
      loadRecaptchaScript(serverConfig.recaptchaSiteKey);
    }
  } catch {
    // Static / offline preview fallback works seamlessly with defaults
  }
}

function applyConfigToDom() {
  const telHref = `tel:${serverConfig.phone.replace(/\s+/g, "")}`;
  const mailHref = `mailto:${serverConfig.email}`;
  ["location-phone-link", "footer-phone-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.href = telHref;
      el.textContent = serverConfig.phone;
    }
  });
  const emailEl = document.getElementById("footer-email-link");
  if (emailEl) {
    emailEl.href = mailHref;
    emailEl.textContent = serverConfig.email;
  }
  document.querySelectorAll('[data-cfg="phone"]').forEach((el) => { el.textContent = serverConfig.phone; });
  document.querySelectorAll('[data-cfg="email"]').forEach((el) => { el.textContent = serverConfig.email; });
}

function loadRecaptchaScript(siteKey) {
  const box = document.getElementById("checkout-captcha-box");
  if (box) box.hidden = false;
  window.onMcRecaptchaLoad = () => {
    const target = document.getElementById("checkout-recaptcha");
    if (target && typeof grecaptcha !== "undefined") {
      checkoutRecaptchaWidgetId = grecaptcha.render(target, { sitekey: siteKey });
    }
  };
  const s = document.createElement("script");
  s.src = "https://www.google.com/recaptcha/api.js?onload=onMcRecaptchaLoad&render=explicit";
  s.async = true;
  s.defer = true;
  document.head.appendChild(s);
}

// ─────────────────────────────────────────────
// 5. LANGUAGE ENGINE (DE / EN / TR)
// ─────────────────────────────────────────────
function applyLang(lang) {
  currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "de";
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = val;
    } else if (val.includes("\n")) {
      el.innerHTML = escapeHtml(val).replace(/\n/g, "<br/>");
    } else {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });

  renderLegalModals();
  renderMenuTabs();
  renderMenu(currentCategory);
  renderCart();
  updateOrderingAvailability();
}

function renderLegalModals() {
  const imp = document.getElementById("impressum-content");
  const dat = document.getElementById("datenschutz-content");
  if (imp) imp.innerHTML = t("impressum-html");
  if (dat) dat.innerHTML = t("datenschutz-html");
  applyConfigToDom();
}

function initLanguageDropdowns() {
  const saved = localStorage.getItem("mcistanbul-lang");
  const browser = (navigator.language || "").split("-")[0].toLowerCase();
  currentLang = SUPPORTED_LANGS.includes(saved)
    ? saved
    : SUPPORTED_LANGS.includes(browser)
    ? browser
    : "de";

  const instances = [
    { root: "lang-dropdown", trigger: "lang-trigger", menu: "lang-menu" },
    { root: "qr-lang-dropdown", trigger: "qr-lang-trigger", menu: "qr-lang-menu" }
  ]
    .map((ids) => ({
      root: document.getElementById(ids.root),
      trigger: document.getElementById(ids.trigger),
      menu: document.getElementById(ids.menu)
    }))
    .filter((i) => i.root && i.trigger && i.menu);

  function syncAllDropdownUIs(lang) {
    for (const inst of instances) {
      const activeOpt = inst.menu.querySelector(`.lang-option[data-value="${lang}"]`);
      if (activeOpt) {
        const flagImg = activeOpt.querySelector(".lang-flag");
        if (flagImg) inst.trigger.querySelector(".lang-flag").src = flagImg.getAttribute("src");
        inst.trigger.querySelector(".lang-code").textContent = lang.toUpperCase();
      }
      inst.menu.querySelectorAll(".lang-option").forEach((opt) => {
        opt.setAttribute("aria-selected", opt.dataset.value === lang ? "true" : "false");
      });
    }
  }

  for (const inst of instances) {
    inst.trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !inst.root.classList.contains("active");
      inst.root.classList.toggle("active", willOpen);
      inst.trigger.setAttribute("aria-expanded", String(willOpen));
    });

    inst.menu.querySelectorAll(".lang-option").forEach((opt) => {
      const choose = () => {
        const val = opt.dataset.value;
        localStorage.setItem("mcistanbul-lang", val);
        applyLang(val);
        syncAllDropdownUIs(val);
        inst.root.classList.remove("active");
        inst.trigger.setAttribute("aria-expanded", "false");
        inst.trigger.focus();
      };
      opt.addEventListener("click", choose);
      opt.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          choose();
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!inst.root.contains(e.target)) {
        inst.root.classList.remove("active");
        inst.trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  applyLang(currentLang);
  syncAllDropdownUIs(currentLang);
}

// ─────────────────────────────────────────────
// 6. MENU RENDERING
// ─────────────────────────────────────────────
function getCategoryMeta(catId) {
  return (window.MC_CATEGORIES || []).find((c) => c.id === catId) || {
    id: catId,
    icon: "🍽️",
    accent: "#C42E1B",
    label: { de: catId, en: catId, tr: catId }
  };
}

function renderMenuTabs() {
  const tabsEl = document.getElementById("menu-tabs");
  if (!tabsEl) return;
  const cats = window.MC_CATEGORIES || [];
  const allBtn = `
    <button type="button" class="tab-btn ${currentCategory === "all" ? "active" : ""}"
            role="tab" data-category="all" aria-selected="${currentCategory === "all"}">
      ${escapeHtml(t("tab-all"))}
    </button>`;
  const catBtns = cats
    .map((c) => {
      const active = currentCategory === c.id;
      const label = c.label[currentLang] || c.label.de;
      return `
        <button type="button" class="tab-btn ${active ? "active" : ""}"
                role="tab" data-category="${escapeHtml(c.id)}" aria-selected="${active}">
          ${c.icon} ${escapeHtml(label)}
        </button>`;
    })
    .join("");
  tabsEl.innerHTML = allBtn + catBtns;

  tabsEl.onclick = (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    currentCategory = btn.dataset.category;
    renderMenuTabs();
    renderMenu(currentCategory);
  };
}

function renderBadge(badgeCode) {
  if (badgeCode === "popular") return `<span class="badge-pill badge-pill--popular">★ ${escapeHtml(t("badge-popular"))}</span>`;
  if (badgeCode === "spicy") return `<span class="badge-pill badge-pill--spicy">${escapeHtml(t("badge-spicy"))}</span>`;
  if (badgeCode === "vegan") return `<span class="badge-pill badge-pill--vegan">${escapeHtml(t("badge-vegan"))}</span>`;
  if (badgeCode === "vegetarian") return `<span class="badge-pill">${escapeHtml(t("badge-vegetarian"))}</span>`;
  return `<span class="badge-pill">${escapeHtml(badgeCode)}</span>`;
}

function renderMenu(category) {
  currentCategory = category;
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const items = (window.MC_MENU_ITEMS || []).filter(
    (item) => category === "all" || item.category === category
  );

  grid.innerHTML = items
    .map((item) => {
      const catMeta = getCategoryMeta(item.category);
      const name = item.name[currentLang] || item.name.de;
      const desc = item.desc[currentLang] || item.desc.de;
      const visualHtml = item.img
        ? `<img src="${escapeHtml(item.img)}" alt="${escapeHtml(name)}" loading="lazy" />`
        : `<div class="placeholder-art" style="--cat-accent:${escapeHtml(catMeta.accent)}">
             <span class="placeholder-emoji" aria-hidden="true">${catMeta.icon}</span>
             <span class="placeholder-tag">${escapeHtml(t("placeholder-tag"))}</span>
           </div>`;

      return `
        <article class="menu-card" data-id="${item.id}" data-category="${escapeHtml(item.category)}">
          <div class="menu-card-visual">
            ${visualHtml}
            ${item.badges?.length ? `<div class="menu-card-badges">${item.badges.map(renderBadge).join("")}</div>` : ""}
          </div>
          <div class="menu-card-body">
            <h3 class="menu-card-name">${escapeHtml(name)}</h3>
            <p class="menu-card-desc">${escapeHtml(desc)}</p>
            ${item.allergens?.length ? `<p class="menu-card-allergens">${escapeHtml(t("allergens-prefix"))}: ${escapeHtml(item.allergens.join(", "))}</p>` : ""}
            <div class="menu-card-footer">
              <span class="menu-card-price">${fmtEur(item.price)}</span>
              <button type="button" class="add-to-cart-btn" data-id="${item.id}" aria-label="${escapeHtml(name)} +">+</button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  grid.onclick = (e) => {
    const btn = e.target.closest(".add-to-cart-btn");
    if (btn) addToCart(parseInt(btn.dataset.id, 10));
  };
}

// ─────────────────────────────────────────────
// 7. CART LOGIC & DRAWER
// ─────────────────────────────────────────────
function addToCart(itemId) {
  const item = (window.MC_MENU_ITEMS || []).find((i) => i.id === itemId);
  if (!item) return;
  const existing = cart.find((c) => c.item.id === itemId);
  if (existing) {
    if (existing.quantity >= MAX_ITEM_QTY) {
      showToast(t("cart-max-note"));
      return;
    }
    existing.quantity += 1;
  } else {
    cart.push({ item, quantity: 1 });
  }
  renderCart();
  updateCartBadge();

  const cartBtn = document.getElementById("cart-open-btn");
  if (cartBtn) {
    cartBtn.classList.remove("cart-pulse");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("cart-pulse");
  }
  showToast(`${item.name[currentLang] || item.name.de} — ${t("toast-added")}`);
}

function updateQty(itemId, delta) {
  const entry = cart.find((c) => c.item.id === itemId);
  if (!entry) return;
  if (delta > 0 && entry.quantity >= MAX_ITEM_QTY) {
    showToast(t("cart-max-note"));
    return;
  }
  entry.quantity += delta;
  if (entry.quantity <= 0) {
    cart = cart.filter((c) => c.item.id !== itemId);
  }
  renderCart();
  updateCartBadge();
}

function removeFromCart(itemId) {
  cart = cart.filter((c) => c.item.id !== itemId);
  renderCart();
  updateCartBadge();
}

function cartTotal() {
  return cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;
  const totalQty = cart.reduce((sum, c) => sum + c.quantity, 0);
  badge.textContent = String(totalQty);
  badge.classList.toggle("visible", totalQty > 0);
}

function renderCart() {
  const itemsEl = document.getElementById("cart-items");
  const emptyMsg = document.getElementById("cart-empty-msg");
  const footerEl = document.getElementById("cart-footer");
  const totalEl = document.getElementById("cart-total-price");
  if (!itemsEl || !emptyMsg || !footerEl || !totalEl) return;

  itemsEl.querySelectorAll(".cart-item").forEach((el) => el.remove());

  if (cart.length === 0) {
    emptyMsg.hidden = false;
    footerEl.hidden = true;
    return;
  }

  emptyMsg.hidden = true;
  footerEl.hidden = false;
  totalEl.textContent = fmtEur(cartTotal());

  for (const { item, quantity } of cart) {
    const catMeta = getCategoryMeta(item.category);
    const name = item.name[currentLang] || item.name.de;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.dataset.id = String(item.id);
    row.innerHTML = `
      <div class="cart-item-icon">${item.img ? `<img src="${escapeHtml(item.img)}" alt="" />` : catMeta.icon}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${escapeHtml(name)}</p>
        <p class="cart-item-price">${fmtEur(item.price * quantity)}</p>
      </div>
      <div class="cart-item-controls">
        <button type="button" class="qty-btn" data-delta="-1" aria-label="Menge verringern">−</button>
        <span class="qty-display">${quantity}</span>
        <button type="button" class="qty-btn" data-delta="1" aria-label="Menge erhöhen">+</button>
      </div>
      <button type="button" class="cart-item-remove" aria-label="Entfernen">✕</button>
    `;
    itemsEl.appendChild(row);
  }
}

function openCart() {
  updateOrderingAvailability();
  document.getElementById("cart-drawer")?.classList.add("open");
  document.getElementById("cart-drawer")?.setAttribute("aria-hidden", "false");
  document.getElementById("cart-overlay")?.classList.add("active");
  document.getElementById("cart-overlay")?.setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.getElementById("cart-drawer")?.classList.remove("open");
  document.getElementById("cart-drawer")?.setAttribute("aria-hidden", "true");
  document.getElementById("cart-overlay")?.classList.remove("active");
  document.getElementById("cart-overlay")?.setAttribute("aria-hidden", "true");
}

// ─────────────────────────────────────────────
// 8. ORDERING HOURS (Europe/Berlin)
// ─────────────────────────────────────────────
function isOrderingOpen() {
  if (serverConfig.allowOrdersAnytime) return true;
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: ORDER_TIMEZONE,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type)?.value || "";
    const day = get("weekday");
    const minutes = (parseInt(get("hour"), 10) % 24) * 60 + (parseInt(get("minute"), 10) || 0);
    const range = WEEKLY_SCHEDULE[day];
    if (!range) return false;
    return minutes >= range[0] && minutes < range[1];
  } catch {
    return true;
  }
}

function updateOrderingAvailability() {
  const open = isOrderingOpen();
  ["checkout-btn", "checkout-confirm-btn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.disabled = !open;
  });
  const banner = document.getElementById("cart-closed-banner");
  if (banner) banner.hidden = open;
  return open;
}

// ─────────────────────────────────────────────
// 9. NATIVE <dialog> MODALS + SAFARI closedby FALLBACK
// ─────────────────────────────────────────────
function openDialog(id) {
  const dialog = document.getElementById(id);
  if (!dialog || dialog.open) return;
  dialog.returnValue = "";
  dialog.showModal();
}

function closeDialog(id) {
  const dialog = document.getElementById(id);
  if (dialog && dialog.open) dialog.close();
}

function initNativeDialogs() {
  // Close buttons inside dialogs
  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => closeDialog(btn.dataset.closeDialog));
  });

  // Reset returnValue cleanly on every close
  document.querySelectorAll("dialog.native-dialog").forEach((dialog) => {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
  });

  // Progressive fallback for browsers without <dialog closedby="any"> (e.g. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }
}

// ─────────────────────────────────────────────
// 10. CHECKOUT -> DRAFT API -> WHATSAPP DEEP LINK
// ─────────────────────────────────────────────
function renderCheckoutSummary() {
  const summaryEl = document.getElementById("checkout-summary");
  if (!summaryEl) return;
  summaryEl.innerHTML =
    cart
      .map(({ item, quantity }) => {
        const name = item.name[currentLang] || item.name.de;
        return `<div class="checkout-summary-row">
          <span>${quantity}x ${escapeHtml(name)}</span>
          <span>${fmtEur(item.price * quantity)}</span>
        </div>`;
      })
      .join("") +
    `<div class="checkout-summary-total">
      <span>${escapeHtml(t("cart-total").toUpperCase())}</span>
      <strong>${fmtEur(cartTotal())}</strong>
    </div>`;
}

function openCheckoutDialog() {
  if (cart.length === 0 || !updateOrderingAvailability()) return;
  renderCheckoutSummary();
  const form = document.getElementById("checkout-verify-form");
  if (form) form.reset();
  document.getElementById("checkout-error-banner")?.setAttribute("hidden", "");
  document.getElementById("captcha-error")?.setAttribute("hidden", "");

  if (checkoutRecaptchaWidgetId !== null && typeof grecaptcha !== "undefined") {
    try { grecaptcha.reset(checkoutRecaptchaWidgetId); } catch {}
  }

  // Carry over note from cart drawer
  const cartNote = document.getElementById("cart-note")?.value || "";
  const modalNote = document.getElementById("cart-note-modal");
  if (modalNote && cartNote) modalNote.value = cartNote;

  openDialog("checkout-dialog");
}

function buildFallbackWhatsAppUrl(name, phone, note) {
  let msg = `*${serverConfig.restaurantName} Bestellung*\n`;
  msg += `-------------------\n`;
  cart.forEach(({ item, quantity }) => {
    msg += `${quantity}x ${item.name.de} - ${fmtEur(item.price * quantity)}\n`;
  });
  msg += `-------------------\n`;
  msg += `*GESAMT: ${fmtEur(cartTotal())}*\n`;
  msg += `Art: Abholung\n`;
  msg += `Kunde: ${name}\n`;
  msg += `Telefon: ${phone}\n`;
  if (note) msg += `\nAnmerkung: ${note}`;
  return `https://wa.me/${serverConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();
  if (!updateOrderingAvailability()) return;

  const form = e.currentTarget;
  const banner = document.getElementById("checkout-error-banner");
  const captchaErr = document.getElementById("captcha-error");
  banner?.setAttribute("hidden", "");
  captchaErr?.setAttribute("hidden", "");

  if (!form.checkValidity()) {
    form.reportValidity();
    banner?.removeAttribute("hidden");
    const firstInvalid = form.querySelector(":invalid");
    firstInvalid?.focus();
    return;
  }

  if (serverConfig.recaptchaSiteKey && typeof grecaptcha !== "undefined") {
    const token = grecaptcha.getResponse(checkoutRecaptchaWidgetId);
    if (!token) {
      captchaErr?.removeAttribute("hidden");
      return;
    }
  }

  const name = document.getElementById("order-name").value.trim();
  const phone = document.getElementById("order-phone").value.trim();
  const note = document.getElementById("cart-note-modal").value.trim();
  const confirmBtn = document.getElementById("checkout-confirm-btn");
  confirmBtn.disabled = true;

  // Open window synchronously during user gesture so mobile/Safari popup blockers never block WhatsApp
  const waWin = window.open("about:blank", "_blank");
  if (waWin) waWin.opener = null;

  let targetUrl = buildFallbackWhatsAppUrl(name, phone, note);
  let createdOrderNo = null;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const resp = await fetch("/api/orders/draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        name,
        phone,
        note,
        items: cart.map(({ item, quantity }) => ({
          id: item.id,
          name: item.name.de, // Kitchen always receives German item titles
          quantity,
          price: item.price
        }))
      })
    });
    clearTimeout(timeoutId);
    if (resp.ok) {
      const data = await resp.json();
      if (data.waUrl) targetUrl = data.waUrl;
      createdOrderNo = data.orderNumber || null;
    }
  } catch {
    // Graceful client-side fallback if server is cold-starting
  } finally {
    confirmBtn.disabled = false;
  }

  closeDialog("checkout-dialog");
  closeCart();

  if (waWin && !waWin.closed) {
    waWin.location.href = targetUrl;
  } else {
    window.location.href = targetUrl;
  }

  const msg = createdOrderNo
    ? `#${createdOrderNo} — ${t("toast-wa-ready")}`
    : t("toast-wa-ready");
  showToast(msg, 4500);
}

// ─────────────────────────────────────────────
// 11. ACCESSIBLE POST-INTERACTION VALIDATION SYNC
// ─────────────────────────────────────────────
function initAccessibleValidation() {
  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.className = "visually-hidden";
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute("aria-label")}: `);
    });
    return copy.textContent.replace(/\s+/g, " ").trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 400);
  };

  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncField = (el, announce = false) => {
    if (!el.matches?.("input, select, textarea")) return;
    let invalid = false;
    if (supportsUserInvalid) {
      invalid = el.matches(":user-invalid");
    } else {
      const state = dirtyState.get(el);
      invalid = Boolean(state?.hasBlurred && !el.validity.valid);
      el.classList.toggle("user-invalid-fallback", invalid);
    }

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute("aria-invalid", "true");
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = "";
      }
    }
  };

  document.querySelectorAll("input, select, textarea").forEach((el) => {
    if (!el.hasAttribute("aria-invalid")) el.setAttribute("aria-invalid", "false");
  });

  document.addEventListener("blur", (e) => {
    if (!supportsUserInvalid && e.target.matches?.("input, select, textarea")) {
      const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      s.hasBlurred = true;
      dirtyState.set(e.target, s);
    }
    syncField(e.target, true);
  }, true);

  document.addEventListener("input", (e) => {
    if (!supportsUserInvalid && e.target.matches?.("input, select, textarea")) {
      const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      s.hasInteracted = true;
      dirtyState.set(e.target, s);
    }
    if (e.target.hasAttribute?.("aria-invalid")) syncField(e.target);
  });

  document.addEventListener("change", (e) => syncField(e.target, true), true);

  document.addEventListener("invalid", (e) => {
    if (!supportsUserInvalid) dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
    announced.add(e.target);
    syncField(e.target);
  }, true);

  document.addEventListener("reset", (e) => {
    setTimeout(() => {
      [...(e.target.elements || [])].forEach((el) => {
        dirtyState.delete(el);
        el.classList.remove("user-invalid-fallback");
        syncField(el);
      });
    });
  }, true);
}

// ─────────────────────────────────────────────
// 12. DIRECTIONS, NAV & INIT
// ─────────────────────────────────────────────
// Exact GPS coordinates of Mc Istanbul Kebap (https://maps.app.goo.gl/s4GoNVEaKb1ygJVU6)
const DEST_COORDS = "49.6468231,7.1659082";

function handleDirections() {
  const dest = encodeURIComponent(DEST_COORDS);
  const fallback = `https://www.google.com/maps/dir/?api=1&destination=${dest}&travelmode=driving`;
  const win = window.open(fallback, "_blank", "noopener");
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const url = `https://www.google.com/maps/dir/${pos.coords.latitude},${pos.coords.longitude}/${dest}`;
        if (win && !win.closed) win.location.href = url;
      },
      () => {},
      { timeout: 5000 }
    );
  }
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".animate-fade-up").forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguageDropdowns();
  initNativeDialogs();
  initAccessibleValidation();
  initScrollAnimations();
  loadServerConfig();

  // Cart drawer bindings
  document.getElementById("cart-open-btn")?.addEventListener("click", openCart);
  document.getElementById("cart-close-btn")?.addEventListener("click", closeCart);
  document.getElementById("cart-overlay")?.addEventListener("click", closeCart);
  document.getElementById("cart-items")?.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest(".qty-btn");
    const removeBtn = e.target.closest(".cart-item-remove");
    const row = e.target.closest(".cart-item");
    if (!row) return;
    const id = parseInt(row.dataset.id, 10);
    if (qtyBtn) updateQty(id, parseInt(qtyBtn.dataset.delta, 10));
    else if (removeBtn) removeFromCart(id);
  });

  // Escape closes cart drawer (native <dialog> handles its own Escape!)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  // Checkout
  document.getElementById("checkout-btn")?.addEventListener("click", openCheckoutDialog);
  document.getElementById("checkout-verify-form")?.addEventListener("submit", handleCheckoutSubmit);

  // Legal dialogs
  document.getElementById("open-impressum")?.addEventListener("click", () => openDialog("impressum-dialog"));
  document.getElementById("open-datenschutz-footer")?.addEventListener("click", () => openDialog("datenschutz-dialog"));
  document.getElementById("open-allergene")?.addEventListener("click", () => openDialog("allergene-dialog"));

  // QR dialog card clicks close dialog
  document.querySelectorAll("#qr-dialog .qr-option-card, #qr-logo-link").forEach((el) => {
    el.addEventListener("click", () => closeDialog("qr-dialog"));
  });

  // Auto-open QR Hub on ?qr or #qr
  if (window.location.search.includes("qr") || window.location.hash.includes("qr")) {
    setTimeout(() => openDialog("qr-dialog"), 150);
  }

  // Directions
  document.getElementById("directions-btn")?.addEventListener("click", handleDirections);

  // Navbar scroll
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });

  // Mobile hamburger
  const hamburger = document.getElementById("hamburger-btn");
  const mobileNav = document.getElementById("mobile-nav");
  hamburger?.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("open");
    mobileNav?.classList.toggle("open", isOpen);
    mobileNav?.setAttribute("aria-hidden", String(!isOpen));
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
  mobileNav?.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger?.classList.remove("open");
      mobileNav?.classList.remove("open");
      mobileNav?.setAttribute("aria-hidden", "true");
      hamburger?.setAttribute("aria-expanded", "false");
    });
  });

  // Periodic ordering availability refresh
  updateOrderingAvailability();
  setInterval(updateOrderingAvailability, 30000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateOrderingAvailability();
  });
});
