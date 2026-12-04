/* ============================================================
   MC ISTANBUL — Frontend Application (DE / EN / TR)
   Supports 14 Category Photo Banners, Multi-Size Pizzas & Kebabs,
   Side/Drink/Dressing Choices, +Weichkäse Extras & Exact Allergens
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
    "hero-pickup-pill": "Birkenfeld • Abholung & Lieferservice",
    "hero-tagline": "Frisch vom Drehspieß & aus dem Steinofen.",
    "hero-cta-order": "🔥 Jetzt Bestellen",
    "hero-cta-location": "📍 Standort & Zeiten",
    "hl-grill-title": "Drehspieß & Pizza",
    "hl-grill-sub": "Täglich frisch in Birkenfeld",
    "hl-wa-title": "Direkt per WhatsApp",
    "hl-wa-sub": "Ohne App & ohne Gebühren",
    "hl-pickup-title": "Abholung & Lieferung",
    "hl-pickup-sub": "Lieferservice 12:00 – 22:00 Uhr",
    "mq-1": "🥙 Drehspieß & Gemüse-Döner NEU",
    "mq-2": "🍕 Pizza 26cm • 30cm • Jumbo 40cm",
    "mq-3": "🫓 Türkische Pizza & Yufka",
    "mq-4": "🥩 Putenschnitzel & Pasta al Forno",
    "mq-5": "🍔 Burger, Spar-Menüs & Boxes",
    "mq-6": "🚗 Lieferservice 12:00 – 22:00 Uhr",
    "mq-7": "🛍️ Am Zimmerbach 1 • Birkenfeld",
    "menu-eyebrow": "Offizielle Speisekarte",
    "menu-title": "Unsere Speisekarte",
    "menu-subtitle": "Wählen Sie Größe, Beilage oder Getränk direkt beim Gericht und bestellen Sie bequem per WhatsApp zur Abholung oder Lieferung.",
    "tab-all": "Alle Kategorien",
    "badge-new": "NEU",
    "badge-popular": "Beliebt",
    "badge-spicy": "🌶️ Scharf",
    "badge-vegan": "🌱 Vegan",
    "badge-vegetarian": "🧀 Vegetarisch",
    "allergens-prefix": "Allergene/Zusatzst.",
    "pizza-extra-info": "🍕 Extra Belag: Klein +0,50 € • Groß +1,00 € • Jumbo +1,50 €  |  Extra Fleischbelag: Klein +1,00 € • Groß +1,50 € • Jumbo +2,00 € (bitte im Küchenhinweis angeben)",
    "menu-vat": "Alle Preise in Euro (€) inkl. gesetzl. MwSt. Vorbehaltlich Druck- & Schreibfehler.",
    "menu-freshly": "Alles wird frisch auf Bestellung zubereitet.",
    "menu-pickup-only": "🛍️ Abholung im Laden oder 🚗 Lieferservice (12:00 – 22:00 Uhr, ab 16,00 €).",
    "menu-allergen-link": "ℹ️ Zusatzstoffe (1–13) & Allergene (A–N) anzeigen",
    "about-eyebrow": "Über MC Istanbul",
    "about-title": "Pizzeria & Kebabhaus in Birkenfeld",
    "about-stat-label": "Frisch & Hausgemacht",
    "about-p1": "Bei MC Istanbul in Birkenfeld genießen Sie saftigen Drehspieß (jetzt auch als Gemüse-Drehspieß!), knusprige Pizza in drei Größen, Türkische Pizza, Yufka, Schnitzel, Pasta al Forno, hausgemachte Köfte, Burger und frische Salate.",
    "about-p2": "Ob in der Mittagspause oder am Abend — bestellen Sie einfach per WhatsApp zur schnellen Abholung Am Zimmerbach 1 oder bequem mit unserem Express-Lieferservice.",
    "badge-fresh": "🌿 Tägliche Frische",
    "badge-grill": "🍕 Pizza & Kebabhaus",
    "badge-whatsapp": "🚗 Abholung & Lieferung",
    "location-eyebrow": "Standort & Lieferservice",
    "location-title": "Standort, Zeiten & Liefergebiete",
    "location-address-label": "Adresse",
    "location-address": "Am Zimmerbach 1, 55765 Birkenfeld",
    "location-phone-label": "Telefon & WhatsApp",
    "location-hours-label": "Öffnungszeiten",
    "location-hours": "Montag – Freitag: 11:00 – 22:30 Uhr\nSamstag: Ruhetag (Geschlossen)\nSonntag & Feiertage: 12:00 – 22:30 Uhr",
    "location-delivery-hours": "🚗 Lieferzeiten: 12:00 – 22:00 Uhr (außer Samstag)",
    "location-delivery-label": "Lieferservice & Fahrtkosten",
    "location-directions": "🗺️ Route berechnen",
    "err-name": "Bitte geben Sie Ihren Namen ein.",
    "err-phone": "Bitte geben Sie Ihre Telefonnummer ein.",
    "err-town": "Bitte wählen Sie Ihren Lieferort aus.",
    "err-address": "Bitte geben Sie Ihre Lieferadresse (Straße & Hausnummer) ein.",
    "footer-impressum": "Impressum",
    "footer-datenschutz": "Datenschutz",
    "footer-allergene": "Allergene & Zusatzstoffe",
    "footer-rights": "Alle Rechte vorbehalten.",
    "cart-title": "Ihr Warenkorb",
    "cart-empty": "Ihr Warenkorb ist leer.",
    "cart-pickup-tag": "🛍️ Selbstabholung — Am Zimmerbach 1, Birkenfeld",
    "cart-delivery-tag": "🚗 Lieferung (12:00 – 22:00 Uhr) • Fahrtkosten je nach Ort (+2,00 – 4,00 €)",
    "cart-total": "Gesamt",
    "cart-note-label": "Anmerkung für die Küche (optional)",
    "cart-note-placeholder": "Z.B. ohne Zwiebeln, scharf, Extra Belag, Knoblauchsoße...",
    "cart-closed-note": "Aktuell außerhalb der Bestellzeiten. Bitte versuchen Sie es während unserer Öffnungszeiten erneut.",
    "cart-checkout": "📲 Per WhatsApp bestellen",
    "cart-max-note": "Für größere Bestellungen bitte anrufen.",
    "cart-disclaimer": "Ihre Bestellung wird in WhatsApp vorbereitet und nach dem Absenden direkt an unsere Küche übermittelt.",
    "checkout-title": "Bestellung abschließen",
    "checkout-subtitle": "Bitte füllen Sie Ihre Daten aus, bevor Sie zu WhatsApp weitergeleitet werden.",
    "checkout-err-fields": "Bitte füllen Sie alle Pflichtfelder aus.",
    "checkout-pickup-only-note": "Selbstabholung: Ihre Bestellung wird nach dem Absenden in WhatsApp direkt in unserer Küche gedruckt und frisch vorbereitet.",
    "checkout-prep-note": "Die voraussichtliche Abholzeit teilen wir Ihnen bei Bedarf kurz per WhatsApp mit.",
    "checkout-delivery-note": "Lieferservice (12:00 – 22:00 Uhr): Nach dem Absenden in WhatsApp wird Ihre Bestellung inkl. Lieferadresse direkt an unsere Küche übermittelt.",
    "checkout-delivery-prep-note": "Fahrtkosten werden je nach Lieferort automatisch dazugerechnet. Barzahlung bei Lieferung.",
    "checkout-order-type": "Art der Bestellung",
    "checkout-pickup": "🛍️ Abholung",
    "checkout-delivery": "🚗 Lieferung",
    "checkout-town": "Lieferort / Gebiet",
    "checkout-town-placeholder": "Bitte Lieferort wählen...",
    "checkout-address": "Straße, Hausnummer & Etage",
    "checkout-address-ph": "z.B. Hauptstraße 12, 1. OG (Klingel: Mustermann)",
    "checkout-subtotal": "Zwischensumme",
    "checkout-delivery-fee": "Fahrtkosten",
    "checkout-fee-pending": "je nach Ort (+2,00 – 4,00 €)",
    "delivery-min-prefix": "ab",
    "delivery-fee-suffix": "Fahrtkosten",
    "delivery-zone-ok": "✓ {town}: Mindestbestellwert ({min}) erreicht • Fahrtkosten +{fee}",
    "delivery-zone-warn": "⚠️ Mindestbestellwert für {town}: {min} (es fehlen noch {missing}) • Fahrtkosten +{fee}",
    "delivery-zone-add-more": "← Weitere Speisen hinzufügen",
    "delivery-min-err": "Mindestbestellwert für {town} beträgt {min} (aktuell {current} — es fehlen noch {missing}).",
    "delivery-closed-err": "Unser Lieferservice ist täglich (außer Samstag) von 12:00 bis 22:00 Uhr erreichbar.",
    "checkout-name": "Vor- und Nachname",
    "checkout-name-ph": "Max Mustermann",
    "checkout-phone": "Telefon",
    "checkout-captcha-err": "Bitte bestätigen Sie, dass Sie kein Roboter sind.",
    "checkout-confirm": "📲 Bestätigen & via WhatsApp bestellen",
    "toast-added": "zum Warenkorb hinzugefügt",
    "toast-wa-ready": "WhatsApp geöffnet — bitte dort auf Senden tippen!",
    "qr-opt2": "Speisekarte & Bestellung",
    "qr-opt2-sub": "Menü ansehen & per WhatsApp bestellen",
    "qr-insta-sub": "Folgen Sie uns @mcistanbul",
    "qr-opt3": "Google Bewertung",
    "qr-opt3-sub": "Bewerten Sie uns auf Google",
    "impressum-title": "Impressum",
    "datenschutz-title": "Datenschutzerklärung",
    "allergen-title": "Zusatzstoffe (1–13) & Allergene (A–N)",
    "impressum-html": `
      <h3>Angaben gemäß &sect; 5 DDG</h3>
      <p><strong>MC Istanbul — Pizzeria &amp; Kebabhaus</strong><br/>
      Inhaber: A. Karaca<br/>
      Am Zimmerbach 1<br/>
      55765 Birkenfeld, Deutschland</p>
      <h3>Kontakt</h3>
      <p>Telefon: <span data-cfg="phone">06782 / 98 98 691</span><br/>
      Mobil: 0160 / 7648839<br/>
      E-Mail: <span data-cfg="email">info@mcistanbulkebap.de</span></p>
      <h3>Verantwortlich für den Inhalt</h3>
      <p>A. Karaca, Am Zimmerbach 1, 55765 Birkenfeld</p>
    `,
    "datenschutz-html": `
      <h3>1. Verantwortlicher</h3>
      <p>MC Istanbul — Pizzeria &amp; Kebabhaus, Inhaber A. Karaca, Am Zimmerbach 1, 55765 Birkenfeld (Kontaktdaten siehe Impressum).</p>
      <h3>2. WhatsApp-Bestellungen &amp; Küchenbon-Übermittlung</h3>
      <p>Bestellungen erfolgen über WhatsApp. Nach dem Absenden Ihrer Bestellung in WhatsApp werden Ihre Bestellangaben (Name, Telefonnummer, ggf. Lieferadresse, ausgewählte Speisen, Anmerkungen) ausschließlich zur Zubereitung und Lieferung Ihrer Bestellung an unseren Küchendrucker übermittelt.</p>
      <p>Es gelten ergänzend die Datenschutzrichtlinien von WhatsApp: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener">WhatsApp Privacy Policy</a>.</p>
      <h3>3. Cookies &amp; Lokale Speicherung</h3>
      <p>Diese Website verwendet ausschließlich <code>localStorage</code> zur Speicherung Ihrer Spracheinstellung (DE/EN/TR). Es werden keine Werbe- oder Tracking-Cookies eingesetzt.</p>
      <h3>4. Ihre Rechte (DSGVO)</h3>
      <p>Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer gespeicherten Daten gemäß DSGVO.</p>
    `,
    "allergene-html": `
      <h3>Allergene (A–N) laut Speisekarte</h3>
      <div class="allergen-table">
        <div class="allergen-row"><span class="allergen-code">A</span><span>Glutenhaltiges Getreide (Weizen) &bull; <strong>A2:</strong> Gerste</span></div>
        <div class="allergen-row"><span class="allergen-code">B</span><span>Krebstiere und Krebserzeugnisse</span></div>
        <div class="allergen-row"><span class="allergen-code">C</span><span>Eier und Eiererzeugnisse</span></div>
        <div class="allergen-row"><span class="allergen-code">D</span><span>Fisch und Fischerzeugnisse</span></div>
        <div class="allergen-row"><span class="allergen-code">E</span><span>Erdnüsse und Erdnusserzeugnisse</span></div>
        <div class="allergen-row"><span class="allergen-code">F</span><span>Soja und Sojaerzeugnisse</span></div>
        <div class="allergen-row"><span class="allergen-code">G</span><span>Milch und Milcherzeugnisse (einschließlich Laktose)</span></div>
        <div class="allergen-row"><span class="allergen-code">H</span><span>Sellerie und Sellerieerzeugnisse</span></div>
        <div class="allergen-row"><span class="allergen-code">I</span><span>Senf und Senferzeugnisse</span></div>
        <div class="allergen-row"><span class="allergen-code">K</span><span>Sesamsamen und Sesamsamenerzeugnisse</span></div>
        <div class="allergen-row"><span class="allergen-code">L</span><span>Schwefeldioxid und Sulfite (&gt;10 mg/kg SO₂) / Lupinen</span></div>
        <div class="allergen-row"><span class="allergen-code">M</span><span>Schalenfrüchte (Nüsse)</span></div>
        <div class="allergen-row"><span class="allergen-code">N</span><span>Weichtiere und Weichtiererzeugnisse</span></div>
      </div>
      <h3>Zusatzstoffe (1–13) laut Speisekarte</h3>
      <div class="allergen-table">
        <div class="allergen-row"><span class="allergen-code">1</span><span>Farbstoff</span></div>
        <div class="allergen-row"><span class="allergen-code">2</span><span>Konservierungsstoff</span></div>
        <div class="allergen-row"><span class="allergen-code">3</span><span>Antioxidationsmittel</span></div>
        <div class="allergen-row"><span class="allergen-code">4</span><span>Geschmacksverstärker</span></div>
        <div class="allergen-row"><span class="allergen-code">5</span><span>geschwefelt</span></div>
        <div class="allergen-row"><span class="allergen-code">6</span><span>geschwärzt</span></div>
        <div class="allergen-row"><span class="allergen-code">7</span><span>gewachst</span></div>
        <div class="allergen-row"><span class="allergen-code">8</span><span>Süßungsmittel</span></div>
        <div class="allergen-row"><span class="allergen-code">9</span><span>Phosphat</span></div>
        <div class="allergen-row"><span class="allergen-code">10</span><span>koffeinhaltig</span></div>
        <div class="allergen-row"><span class="allergen-code">11</span><span>chininhaltig</span></div>
        <div class="allergen-row"><span class="allergen-code">12</span><span>Taurin</span></div>
        <div class="allergen-row"><span class="allergen-code">13</span><span>enthält eine Phenylalaninquelle</span></div>
      </div>
      <h3>Zutatenhinweis Drehspieß</h3>
      <p style="font-size:0.82rem;">Hähnchen-/Putenspieß nach Döner Art gewürzt: 60% Hähnchenfleisch, 24% Putenfleisch, Trinkwasser, Sojaprotein, Speisesalz, Joghurt, Kartoffelstärke, modifizierte Stärke, Rapsöl, Weizenmehl, Kräuter, Gewürze (mit Senf und Sellerie), Dextrose, Glukosesirup, Laktose, Maltodextrin, Erbsenmehl, Gewürzextrakte, Hefeextrakt, Milchweiß, Zucker, Würze, Aromen, Geschmacksverstärker (E621), Säureregulator (E262, E331, E500), Stabilisator (E450, E451, E460), Verdickungsmittel (E407).</p>
      <p class="legal-note">⚠️ Bei Allergien oder Unverträglichkeiten informieren Sie uns bitte vor der Bestellung.</p>
    `
  },

  en: {
    "logo-sub": "Pizzeria & Kebabhaus",
    "nav-menu": "Menu",
    "nav-about": "About Us",
    "nav-location": "Location",
    "hero-pickup-pill": "Birkenfeld • Pickup & Delivery",
    "hero-tagline": "Fresh Kebab & Stone-Oven Pizza.",
    "hero-cta-order": "🔥 Order Now",
    "hero-cta-location": "📍 Location & Hours",
    "hl-grill-title": "Kebab & Pizza",
    "hl-grill-sub": "Prepared fresh daily in Birkenfeld",
    "hl-wa-title": "Direct via WhatsApp",
    "hl-wa-sub": "No app & zero platform fees",
    "hl-pickup-title": "Pickup & Delivery",
    "hl-pickup-sub": "Delivery 12:00 – 22:00",
    "mq-1": "🥙 Kebab & Veggie Kebab NEW",
    "mq-2": "🍕 Pizza 26cm • 30cm • Jumbo 40cm",
    "mq-3": "🫓 Turkish Pizza & Yufka",
    "mq-4": "🥩 Turkey Schnitzel & Baked Pasta",
    "mq-5": "🍔 Burgers, Combo Meals & Boxes",
    "mq-6": "🚗 Delivery Service 12:00 – 22:00",
    "mq-7": "🛍️ Am Zimmerbach 1 • Birkenfeld",
    "menu-eyebrow": "Official Menu",
    "menu-title": "Our Menu",
    "menu-subtitle": "Choose size, side dish or drink directly on any item and order via WhatsApp for pickup or delivery.",
    "tab-all": "All Categories",
    "badge-new": "NEW",
    "badge-popular": "Popular",
    "badge-spicy": "🌶️ Spicy",
    "badge-vegan": "🌱 Vegan",
    "badge-vegetarian": "🧀 Vegetarian",
    "allergens-prefix": "Allergens/Add.",
    "pizza-extra-info": "🍕 Extra Topping: Small +0.50 € • Large +1.00 € • Jumbo +1.50 €  |  Extra Meat: Small +1.00 € • Large +1.50 € • Jumbo +2.00 € (specify in kitchen note)",
    "menu-vat": "All prices in Euro (€) incl. statutory VAT. Subject to printing errors.",
    "menu-freshly": "Everything is freshly prepared to order.",
    "menu-pickup-only": "🛍️ In-store pickup or 🚗 Delivery (12:00 – 22:00, min. order from 16.00 €).",
    "menu-allergen-link": "ℹ️ View Additives (1–13) & Allergens (A–N)",
    "about-eyebrow": "About MC Istanbul",
    "about-title": "Pizzeria & Kebabhaus in Birkenfeld",
    "about-stat-label": "Fresh & Homemade",
    "about-p1": "At MC Istanbul in Birkenfeld we bring together freshly carved kebab (including our new roasted vegetable kebab!), stone-baked pizza in three sizes, Turkish pizza, yufka wraps, turkey schnitzel, baked pasta, grilled köfte, burgers and crisp salads.",
    "about-p2": "Whether for lunch or dinner — order effortlessly via WhatsApp for quick pickup at Am Zimmerbach 1 or straight to your door with our express delivery service.",
    "badge-fresh": "🌿 Fresh Daily",
    "badge-grill": "🍕 Pizza & Kebabhaus",
    "badge-whatsapp": "🚗 Pickup & Delivery",
    "location-eyebrow": "Location & Delivery",
    "location-title": "Location, Hours & Delivery Zones",
    "location-address-label": "Address",
    "location-address": "Am Zimmerbach 1, 55765 Birkenfeld",
    "location-phone-label": "Phone & WhatsApp",
    "location-hours-label": "Opening Hours",
    "location-hours": "Monday – Friday: 11:00 – 22:30\nSaturday: Closed (Rest Day)\nSunday & Holidays: 12:00 – 22:30",
    "location-delivery-hours": "🚗 Delivery Hours: 12:00 – 22:00 (except Saturday)",
    "location-delivery-label": "Delivery Service & Fees",
    "location-directions": "🗺️ Get Directions",
    "err-name": "Please enter your name.",
    "err-phone": "Please enter your phone number.",
    "err-town": "Please select your delivery town / area.",
    "err-address": "Please enter your delivery address (street & house number).",
    "footer-impressum": "Legal Notice",
    "footer-datenschutz": "Privacy Policy",
    "footer-allergene": "Allergens & Additives",
    "footer-rights": "All rights reserved.",
    "cart-title": "Your Cart",
    "cart-empty": "Your cart is empty.",
    "cart-pickup-tag": "🛍️ In-Store Pickup — Am Zimmerbach 1, Birkenfeld",
    "cart-delivery-tag": "🚗 Delivery (12:00 – 22:00) • Delivery fee depends on town (+2.00 – 4.00 €)",
    "cart-total": "Total",
    "cart-note-label": "Kitchen note (optional)",
    "cart-note-placeholder": "e.g. no onions, extra spicy, extra topping, garlic sauce...",
    "cart-closed-note": "Ordering is currently closed outside opening hours. Please try again during opening hours.",
    "cart-checkout": "📲 Order via WhatsApp",
    "cart-max-note": "For larger quantities please call us.",
    "cart-disclaimer": "Your order opens in WhatsApp and prints straight to our kitchen as soon as you press Send.",
    "checkout-title": "Complete Your Order",
    "checkout-subtitle": "Please fill in your details before continuing to WhatsApp.",
    "checkout-err-fields": "Please fill in all required fields.",
    "checkout-pickup-only-note": "Pickup: Once you tap Send in WhatsApp, your order prints directly in our kitchen and is prepared fresh.",
    "checkout-prep-note": "We will notify you on WhatsApp if needed with your pickup time.",
    "checkout-delivery-note": "Delivery (12:00 – 22:00): Once you tap Send in WhatsApp, your order and delivery address print directly in our kitchen.",
    "checkout-delivery-prep-note": "The delivery fee for your area is added automatically. Cash on delivery.",
    "checkout-order-type": "Order Type",
    "checkout-pickup": "🛍️ Pickup",
    "checkout-delivery": "🚗 Delivery",
    "checkout-town": "Delivery Town / Area",
    "checkout-town-placeholder": "Select your town...",
    "checkout-address": "Street, House No. & Floor",
    "checkout-address-ph": "e.g. Hauptstraße 12, 1st floor (Bell: Smith)",
    "checkout-subtotal": "Subtotal",
    "checkout-delivery-fee": "Delivery Fee",
    "checkout-fee-pending": "by area (+2.00 – 4.00 €)",
    "delivery-min-prefix": "min.",
    "delivery-fee-suffix": "delivery fee",
    "delivery-zone-ok": "✓ {town}: Minimum order ({min}) met • Delivery fee +{fee}",
    "delivery-zone-warn": "⚠️ Minimum order for {town}: {min} ({missing} more needed) • Delivery fee +{fee}",
    "delivery-zone-add-more": "← Add more items",
    "delivery-min-err": "Minimum order for {town} is {min} (currently {current} — {missing} more needed).",
    "delivery-closed-err": "Delivery is available from 12:00 to 22:00 (closed Saturdays).",
    "checkout-name": "Full Name",
    "checkout-name-ph": "John Doe",
    "checkout-phone": "Phone",
    "checkout-captcha-err": "Please confirm you are not a robot.",
    "checkout-confirm": "📲 Confirm & Order via WhatsApp",
    "toast-added": "added to cart",
    "toast-wa-ready": "WhatsApp opened — tap Send to submit your order!",
    "qr-opt2": "Menu & Order",
    "qr-opt2-sub": "Browse menu & order via WhatsApp",
    "qr-insta-sub": "Follow us @mcistanbul",
    "qr-opt3": "Google Review",
    "qr-opt3-sub": "Rate us on Google",
    "impressum-title": "Legal Notice",
    "datenschutz-title": "Privacy Policy",
    "allergen-title": "Additives (1–13) & Allergens (A–N)",
    "impressum-html": `
      <h3>Legal Information (&sect; 5 DDG)</h3>
      <p><strong>MC Istanbul — Pizzeria &amp; Kebabhaus</strong><br/>
      Owner: A. Karaca<br/>
      Am Zimmerbach 1<br/>
      55765 Birkenfeld, Germany</p>
      <h3>Contact</h3>
      <p>Phone: <span data-cfg="phone">06782 / 98 98 691</span><br/>
      Mobile: 0160 / 7648839<br/>
      Email: <span data-cfg="email">info@mcistanbulkebap.de</span></p>
    `,
    "datenschutz-html": `
      <h3>1. Data Controller</h3>
      <p>MC Istanbul — Pizzeria &amp; Kebabhaus, Owner A. Karaca, Am Zimmerbach 1, 55765 Birkenfeld, Germany.</p>
      <h3>2. WhatsApp Ordering &amp; Kitchen Ticket Printing</h3>
      <p>Orders are placed via WhatsApp. Once you send your order message in WhatsApp, your order details (name, phone number, delivery address if applicable, selected dishes, kitchen note) are transmitted to our kitchen receipt printer solely to prepare and deliver your order.</p>
      <p>WhatsApp's privacy policy applies: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener">WhatsApp Privacy Policy</a>.</p>
      <h3>3. Cookies &amp; Local Storage</h3>
      <p>This website only uses <code>localStorage</code> to save your language choice (DE/EN/TR). No marketing or tracking cookies are used.</p>
      <h3>4. Your Rights (GDPR)</h3>
      <p>You have the right to request access, correction, or deletion of your data under GDPR.</p>
    `,
    "allergene-html": `
      <h3>Allergens (A–N) as Listed on Menu</h3>
      <div class="allergen-table">
        <div class="allergen-row"><span class="allergen-code">A</span><span>Gluten-containing cereals (wheat) &bull; <strong>A2:</strong> barley</span></div>
        <div class="allergen-row"><span class="allergen-code">B</span><span>Crustaceans and crustacean products</span></div>
        <div class="allergen-row"><span class="allergen-code">C</span><span>Eggs and egg products</span></div>
        <div class="allergen-row"><span class="allergen-code">D</span><span>Fish and fish products</span></div>
        <div class="allergen-row"><span class="allergen-code">E</span><span>Peanuts and peanut products</span></div>
        <div class="allergen-row"><span class="allergen-code">F</span><span>Soybeans and soy products</span></div>
        <div class="allergen-row"><span class="allergen-code">G</span><span>Milk and dairy products (including lactose)</span></div>
        <div class="allergen-row"><span class="allergen-code">H</span><span>Celery and celery products</span></div>
        <div class="allergen-row"><span class="allergen-code">I</span><span>Mustard and mustard products</span></div>
        <div class="allergen-row"><span class="allergen-code">K</span><span>Sesame seeds and sesame products</span></div>
        <div class="allergen-row"><span class="allergen-code">L</span><span>Sulphur dioxide and sulphites (&gt;10 mg/kg SO₂) / Lupin</span></div>
        <div class="allergen-row"><span class="allergen-code">M</span><span>Tree nuts</span></div>
        <div class="allergen-row"><span class="allergen-code">N</span><span>Molluscs and mollusc products</span></div>
      </div>
      <h3>Additives (1–13) as Listed on Menu</h3>
      <div class="allergen-table">
        <div class="allergen-row"><span class="allergen-code">1</span><span>Food coloring (Farbstoff)</span></div>
        <div class="allergen-row"><span class="allergen-code">2</span><span>Preservative (Konservierungsstoff)</span></div>
        <div class="allergen-row"><span class="allergen-code">3</span><span>Antioxidant (Antioxidationsmittel)</span></div>
        <div class="allergen-row"><span class="allergen-code">4</span><span>Flavor enhancer (Geschmacksverstärker)</span></div>
        <div class="allergen-row"><span class="allergen-code">5</span><span>Sulphured (geschwefelt)</span></div>
        <div class="allergen-row"><span class="allergen-code">6</span><span>Blackened (geschwärzt)</span></div>
        <div class="allergen-row"><span class="allergen-code">7</span><span>Waxed (gewachst)</span></div>
        <div class="allergen-row"><span class="allergen-code">8</span><span>Sweetener (Süßungsmittel)</span></div>
        <div class="allergen-row"><span class="allergen-code">9</span><span>Phosphate</span></div>
        <div class="allergen-row"><span class="allergen-code">10</span><span>Contains caffeine</span></div>
        <div class="allergen-row"><span class="allergen-code">11</span><span>Contains quinine</span></div>
        <div class="allergen-row"><span class="allergen-code">12</span><span>Contains taurine</span></div>
        <div class="allergen-row"><span class="allergen-code">13</span><span>Contains a source of phenylalanine</span></div>
      </div>
      <h3>Rotisserie Kebab Ingredients</h3>
      <p style="font-size:0.82rem;">Seasoned chicken/turkey rotisserie kebab: 60% chicken meat, 24% turkey meat, water, soy protein, salt, yogurt, potato starch, modified starch, rapeseed oil, wheat flour, herbs, spices (containing mustard and celery), flavor enhancer (E621), acidity regulators (E262, E331, E500), stabilizers (E450, E451, E460), thickener (E407).</p>
      <p class="legal-note">⚠️ If you have allergies or intolerances, please inform us before ordering.</p>
    `
  },

  tr: {
    "logo-sub": "Pizzeria & Kebabhaus",
    "nav-menu": "Menü",
    "nav-about": "Hakkımızda",
    "nav-location": "Konum",
    "hero-pickup-pill": "Birkenfeld • Gel-Al & Paket Servis",
    "hero-tagline": "Taze Döner & Taş Fırın Pizza.",
    "hero-cta-order": "🔥 Hemen Sipariş Ver",
    "hero-cta-location": "📍 Konum & Saatler",
    "hl-grill-title": "Döner & Pizza",
    "hl-grill-sub": "Birkenfeld'de her gün taze",
    "hl-wa-title": "Doğrudan WhatsApp'tan",
    "hl-wa-sub": "Uygulamasız & komisyonsuz",
    "hl-pickup-title": "Gel-Al & Paket Servis",
    "hl-pickup-sub": "Paket servis 12:00 – 22:00",
    "mq-1": "🥙 Döner & Sebzeli Döner YENİ",
    "mq-2": "🍕 Pizza 26cm • 30cm • Jumbo 40cm",
    "mq-3": "🫓 Lahmacun & Yufka Dürüm",
    "mq-4": "🥩 Hindi Şnitzel & Fırın Makarna",
    "mq-5": "🍔 Burger, Menüler & Box",
    "mq-6": "🚗 Paket Servis 12:00 – 22:00",
    "mq-7": "🛍️ Am Zimmerbach 1 • Birkenfeld",
    "menu-eyebrow": "Resmi Menü",
    "menu-title": "Menümüz",
    "menu-subtitle": "Ürün kartından boy, yan ürün veya içeceğinizi seçip Gel-Al veya Paket Servis için WhatsApp üzerinden tek tıkla sipariş verin.",
    "tab-all": "Tüm Kategoriler",
    "badge-new": "YENİ",
    "badge-popular": "Popüler",
    "badge-spicy": "🌶️ Acılı",
    "badge-vegan": "🌱 Vegan",
    "badge-vegetarian": "🧀 Vejetaryen",
    "allergens-prefix": "Alerjen/Katkı",
    "pizza-extra-info": "🍕 Ekstra Malzeme: Küçük +0,50 € • Büyük +1,00 € • Jumbo +1,50 €  |  Ekstra Et/Döner: Küçük +1,00 € • Büyük +1,50 € • Jumbo +2,00 € (mutfak notunda belirtebilirsiniz)",
    "menu-vat": "Tüm fiyatlar Euro (€) cinsindendir ve KDV dahildir.",
    "menu-freshly": "Tüm yemeklerimiz sipariş üzerine taze hazırlanır.",
    "menu-pickup-only": "🛍️ Gel-Al (Abholung) veya 🚗 Paket Servis (12:00 – 22:00, min. 16,00 €).",
    "menu-allergen-link": "ℹ️ Katkı Maddeleri (1–13) & Alerjenleri (A–N) Görüntüle",
    "about-eyebrow": "MC Istanbul Hakkında",
    "about-title": "Birkenfeld'de Pizzeria & Kebabhaus",
    "about-stat-label": "Taze & Ev Yapımı",
    "about-p1": "Birkenfeld'deki MC Istanbul'da taze döner (ve sebzeli dönerimiz!), 3 farklı boyda taş fırın pizza, lahmacun, yufka dürüm, hindi şnitzel, fırın makarna, ızgara köfte, burger ve taze salataları tek çatı altında sunuyoruz.",
    "about-p2": "İster öğle molasında ister akşam yemeğinde — WhatsApp'tan hızlıca sipariş verin; Am Zimmerbach 1'den gel-al olarak teslim alın veya adresinize getirelim.",
    "badge-fresh": "🌿 Günlük Taze Malzeme",
    "badge-grill": "🍕 Pizza & Kebabhaus",
    "badge-whatsapp": "🚗 Gel-Al & Paket Servis",
    "location-eyebrow": "Konum & Paket Servis",
    "location-title": "Konum, Saatler & Teslimat Bölgeleri",
    "location-address-label": "Adres",
    "location-address": "Am Zimmerbach 1, 55765 Birkenfeld",
    "location-phone-label": "Telefon & WhatsApp",
    "location-hours-label": "Çalışma Saatleri",
    "location-hours": "Pazartesi – Cuma: 11:00 – 22:30\nCumartesi: Kapalı (Ruhetag)\nPazar & Resmi Tatiller: 12:00 – 22:30",
    "location-delivery-hours": "🚗 Paket Servis Saatleri: 12:00 – 22:00 (Cumartesi hariç)",
    "location-delivery-label": "Paket Servis & Yol Ücreti",
    "location-directions": "🗺️ Yol Tarifi Al",
    "err-name": "Lütfen adınızı ve soyadınızı girin.",
    "err-phone": "Lütfen telefon numaranızı girin.",
    "err-town": "Lütfen teslimat bölgenizi / kasabanızı seçin.",
    "err-address": "Lütfen teslimat adresinizi (sokak ve bina no) girin.",
    "footer-impressum": "Künye (Impressum)",
    "footer-datenschutz": "Gizlilik (Datenschutz)",
    "footer-allergene": "Alerjenler & Katkı Maddeleri",
    "footer-rights": "Tüm hakları saklıdır.",
    "cart-title": "Sepetiniz",
    "cart-empty": "Sepetiniz şu an boş.",
    "cart-pickup-tag": "🛍️ Gel-Al (Abholung) — Am Zimmerbach 1, Birkenfeld",
    "cart-delivery-tag": "🚗 Paket Servis (12:00 – 22:00) • Yol ücreti bölgeye göre (+2,00 – 4,00 €)",
    "cart-total": "Toplam",
    "cart-note-label": "Mutfak notu (isteğe bağlı)",
    "cart-note-placeholder": "Örn. soğansız olsun, ekstra acı, ekstra malzeme, sarımsaklı sos...",
    "cart-closed-note": "Şu an sipariş saatleri dışındayız. Lütfen çalışma saatlerimiz içinde tekrar deneyin.",
    "cart-checkout": "📲 WhatsApp ile Sipariş Ver",
    "cart-max-note": "Daha yüksek adetli siparişler için lütfen bizi arayın.",
    "cart-disclaimer": "Siparişiniz WhatsApp'ta hazırlanır; gönder dediğiniz anda doğrudan mutfak yazıcımıza düşer.",
    "checkout-title": "Siparişi Tamamla",
    "checkout-subtitle": "WhatsApp'a geçmeden önce bilgilerinizi doldurun.",
    "checkout-err-fields": "Lütfen tüm zorunlu alanları doldurun.",
    "checkout-pickup-only-note": "Gel-Al (Abholung): WhatsApp'ta gönder tuşuna bastığınızda siparişiniz doğrudan mutfak fişi olarak basılır ve hazırlanmaya başlar.",
    "checkout-prep-note": "Gerekirse tahmini hazırlık süresi WhatsApp üzerinden bildirilir.",
    "checkout-delivery-note": "Paket Servis (12:00 – 22:00): WhatsApp'ta gönder tuşuna bastığınızda siparişiniz ve teslimat adresiniz doğrudan mutfak yazıcımıza düşer.",
    "checkout-delivery-prep-note": "Seçtiğiniz bölgeye göre yol ücreti (Fahrtkosten) otomatik eklenir. Kapıda nakit ödeme.",
    "checkout-order-type": "Teslimat Türü",
    "checkout-pickup": "🛍️ Gel-Al (Abholung)",
    "checkout-delivery": "🚗 Paket Servis (Lieferung)",
    "checkout-town": "Teslimat Bölgesi / Yerleşim",
    "checkout-town-placeholder": "Lütfen bölge / kasaba seçin...",
    "checkout-address": "Sokak, Bina No & Kat / Zil",
    "checkout-address-ph": "Örn. Hauptstraße 12, 1. OG (Zil: Yılmaz)",
    "checkout-subtotal": "Ara Toplam",
    "checkout-delivery-fee": "Yol Ücreti (Fahrtkosten)",
    "checkout-fee-pending": "bölgeye göre (+2,00 – 4,00 €)",
    "delivery-min-prefix": "min.",
    "delivery-fee-suffix": "yol ücreti",
    "delivery-zone-ok": "✓ {town}: Minimum sepet tutarı ({min}) sağlandı • Yol ücreti +{fee}",
    "delivery-zone-warn": "⚠️ {town} için minimum tutar {min} (eksik: {missing}) • Yol ücreti +{fee}",
    "delivery-zone-add-more": "← Menüden ürün ekle",
    "delivery-min-err": "{town} için minimum sipariş tutarı {min} (sepetiniz {current} — {missing} daha ekleyin).",
    "delivery-closed-err": "Paket servis saatlerimiz Cumartesi hariç her gün 12:00 – 22:00 arasındadır.",
    "checkout-name": "Ad Soyad",
    "checkout-name-ph": "Ahmet Yılmaz",
    "checkout-phone": "Telefon",
    "checkout-captcha-err": "Lütfen robot olmadığınızı doğrulayın.",
    "checkout-confirm": "📲 Onayla ve WhatsApp'tan Gönder",
    "toast-added": "sepete eklendi",
    "toast-wa-ready": "WhatsApp açıldı — siparişi tamamlamak için Gönder'e basın!",
    "qr-opt2": "Menü & Sipariş",
    "qr-opt2-sub": "Menüyü incele ve WhatsApp'tan sipariş ver",
    "qr-insta-sub": "Bizi takip edin @mcistanbul",
    "qr-opt3": "Google Değerlendirme",
    "qr-opt3-sub": "Bizi Google'da değerlendirin",
    "impressum-title": "Yasal Künye (Impressum)",
    "datenschutz-title": "Gizlilik Politikası (DSGVO)",
    "allergen-title": "Katkı Maddeleri (1–13) & Alerjenler (A–N)",
    "impressum-html": `
      <h3>&sect; 5 DDG Uyarınca Yasal Bilgiler</h3>
      <p><strong>MC Istanbul — Pizzeria &amp; Kebabhaus</strong><br/>
      İşletme Sahibi: A. Karaca<br/>
      Am Zimmerbach 1<br/>
      55765 Birkenfeld, Almanya</p>
      <h3>İletişim</h3>
      <p>Telefon: <span data-cfg="phone">06782 / 98 98 691</span><br/>
      Mobil: 0160 / 7648839<br/>
      E-Posta: <span data-cfg="email">info@mcistanbulkebap.de</span></p>
    `,
    "datenschutz-html": `
      <h3>1. Veri Sorumlusu</h3>
      <p>MC Istanbul — Pizzeria &amp; Kebabhaus, A. Karaca, Am Zimmerbach 1, 55765 Birkenfeld, Almanya.</p>
      <h3>2. WhatsApp Siparişleri ve Mutfak Fişi Aktarımı</h3>
      <p>Siparişler WhatsApp üzerinden alınır. WhatsApp'ta sipariş mesajını gönderdiğinizde, siparişinizin hazırlanabilmesi ve teslim edilebilmesi için adınız, telefon numaranız, varsa teslimat adresiniz, seçtiğiniz ürünler ve mutfak notunuz mutfak fiş yazıcımıza iletilir.</p>
      <p>WhatsApp gizlilik politikası geçerlidir: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener">WhatsApp Privacy Policy</a>.</p>
      <h3>3. Çerezler &amp; Yerel Depolama</h3>
      <p>Bu site yalnızca dil seçiminizi (DE/EN/TR) hatırlamak için <code>localStorage</code> kullanır. Reklam veya takip çerezi kullanılmaz.</p>
      <h3>4. Haklarınız (DSGVO / GDPR)</h3>
      <p>DSGVO kapsamında verileriniz hakkında bilgi alma, düzeltme ve silme hakkına sahipsiniz.</p>
    `,
    "allergene-html": `
      <h3>Menüdeki Alerjen Kodları (A–N)</h3>
      <div class="allergen-table">
        <div class="allergen-row"><span class="allergen-code">A</span><span>Gluten içeren tahıllar (Buğday) &bull; <strong>A2:</strong> Arpa</span></div>
        <div class="allergen-row"><span class="allergen-code">B</span><span>Kabuklular ve ürünleri</span></div>
        <div class="allergen-row"><span class="allergen-code">C</span><span>Yumurta ve ürünleri</span></div>
        <div class="allergen-row"><span class="allergen-code">D</span><span>Balık ve ürünleri</span></div>
        <div class="allergen-row"><span class="allergen-code">E</span><span>Yer fıstığı ve ürünleri</span></div>
        <div class="allergen-row"><span class="allergen-code">F</span><span>Soya ve soya ürünleri</span></div>
        <div class="allergen-row"><span class="allergen-code">G</span><span>Süt ve süt ürünleri (laktoz dahil)</span></div>
        <div class="allergen-row"><span class="allergen-code">H</span><span>Kereviz ve kereviz ürünleri</span></div>
        <div class="allergen-row"><span class="allergen-code">I</span><span>Hardal ve hardal ürünleri</span></div>
        <div class="allergen-row"><span class="allergen-code">K</span><span>Susam tohumu ve ürünleri</span></div>
        <div class="allergen-row"><span class="allergen-code">L</span><span>Kükürt dioksit ve sülfitler (&gt;10 mg/kg SO₂) / Acı bakla</span></div>
        <div class="allergen-row"><span class="allergen-code">M</span><span>Sert kabuklu yemişler (Fındık, fıstık, ceviz vb.)</span></div>
        <div class="allergen-row"><span class="allergen-code">N</span><span>Yumuşakçalar ve ürünleri</span></div>
      </div>
      <h3>Menüdeki Katkı Maddesi Kodları (1–13)</h3>
      <div class="allergen-table">
        <div class="allergen-row"><span class="allergen-code">1</span><span>Renklendirici (Farbstoff)</span></div>
        <div class="allergen-row"><span class="allergen-code">2</span><span>Koruyucu (Konservierungsstoff)</span></div>
        <div class="allergen-row"><span class="allergen-code">3</span><span>Antioksidan (Antioxidationsmittel)</span></div>
        <div class="allergen-row"><span class="allergen-code">4</span><span>Lezzet artırıcı (Geschmacksverstärker)</span></div>
        <div class="allergen-row"><span class="allergen-code">5</span><span>Kükürtle işlem görmüş (geschwefelt)</span></div>
        <div class="allergen-row"><span class="allergen-code">6</span><span>Siyahlaştırılmış (geschwärzt)</span></div>
        <div class="allergen-row"><span class="allergen-code">7</span><span>Mumlanmış (gewachst)</span></div>
        <div class="allergen-row"><span class="allergen-code">8</span><span>Tatlandırıcı (Süßungsmittel)</span></div>
        <div class="allergen-row"><span class="allergen-code">9</span><span>Fosfat (Phosphat)</span></div>
        <div class="allergen-row"><span class="allergen-code">10</span><span>Kafein içerir</span></div>
        <div class="allergen-row"><span class="allergen-code">11</span><span>Kinin içerir</span></div>
        <div class="allergen-row"><span class="allergen-code">12</span><span>Taurin içerir</span></div>
        <div class="allergen-row"><span class="allergen-code">13</span><span>Fenilalanin kaynağı içerir</span></div>
      </div>
      <h3>Döner İçerik Bilgisi</h3>
      <p style="font-size:0.82rem;">Döner usulü baharatlı tavuk/hindi döner: %60 tavuk eti, %24 hindi eti, içme suyu, soya proteini, tuz, yoğurt, patates nişastası, modifiye nişasta, kanola yağı, buğday unu, otlar ve baharatlar (hardal ve kereviz içerir).</p>
      <p class="legal-note">⚠️ Alerji veya gıda hassasiyetiniz varsa lütfen siparişten önce bize bilgi verin.</p>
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

// Brochure delivery hours: LIEFERZEITEN 12:00 – 22:00 Uhr (except Saturday Ruhetag)
const DELIVERY_SCHEDULE = {
  Mon: [12 * 60, 22 * 60],
  Tue: [12 * 60, 22 * 60],
  Wed: [12 * 60, 22 * 60],
  Thu: [12 * 60, 22 * 60],
  Fri: [12 * 60, 22 * 60],
  Sat: null,
  Sun: [12 * 60, 22 * 60]
};

let serverConfig = {
  restaurantName: "MC Istanbul",
  whatsappNumber: "4967829898691",
  phone: "06782 / 98 98 691",
  email: "info@mcistanbulkebap.de",
  allowOrdersAnytime: true,
  recaptchaSiteKey: ""
};

// Per-card variant state so user's selected size/sauce/extra persists across language switches
const cardSelections = new Map();
let cart = [];
let currentLang = "de";
let currentCategory = "all";
let selectedOrderType = "abholung"; // "abholung" | "lieferung"
let selectedDeliveryTown = "";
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

function t(key, vars) {
  let str = (i18n[currentLang] && i18n[currentLang][key]) || i18n.de[key] || key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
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
    // Offline fallback uses defaults seamlessly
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
  renderLocationDeliveryZones();
  populateDeliveryTownSelect();
  syncOrderTypeUI();
  renderCart();
  updateOrderingAvailability();
}

function renderLegalModals() {
  const imp = document.getElementById("impressum-content");
  const dat = document.getElementById("datenschutz-content");
  const alg = document.getElementById("allergene-content");
  if (imp) imp.innerHTML = t("impressum-html");
  if (dat) dat.innerHTML = t("datenschutz-html");
  if (alg) alg.innerHTML = t("allergene-html");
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
// 6. VARIANT STATE & MENU RENDERING
// ─────────────────────────────────────────────
function getCategoryMeta(catId) {
  return (window.MC_CATEGORIES || []).find((c) => c.id === catId) || {
    id: catId,
    icon: "🍽️",
    accent: "#D62424",
    banner: "",
    label: { de: catId, en: catId, tr: catId },
    subtitle: { de: "", en: "", tr: "" }
  };
}

function getCardState(item) {
  let st = cardSelections.get(item.id);
  if (!st) {
    const defSize = item.sizes ? (item.sizes.find((s) => s.default) || item.sizes[0]).id : null;
    const defChoice = item.choice?.options?.length ? item.choice.options[0].id : null;
    st = { sizeId: defSize, choiceId: defChoice, extras: new Set() };
    cardSelections.set(item.id, st);
  }
  return st;
}

function resolveSelection(item, stateOverride) {
  const st = stateOverride || getCardState(item);
  const sizeObj = item.sizes
    ? item.sizes.find((s) => s.id === st.sizeId) || item.sizes.find((s) => s.default) || item.sizes[0]
    : null;
  const choiceObj = item.choice?.options?.length
    ? item.choice.options.find((o) => o.id === st.choiceId) || item.choice.options[0]
    : null;
  const extraObjs = (item.extras || []).filter((ex) => st.extras.has(ex.id));

  const basePrice = sizeObj ? Number(sizeObj.price) : Number(item.price || 0);
  const extrasPrice = extraObjs.reduce((sum, ex) => sum + Number(ex.price || 0), 0);
  const unitPrice = Number((basePrice + extrasPrice).toFixed(2));

  const extraKey = extraObjs.map((e) => e.id).sort().join(",");
  const cartKey = `${item.id}|${sizeObj ? sizeObj.id : "-"}|${choiceObj ? choiceObj.id : "-"}|${extraKey}`;

  return { sizeObj, choiceObj, extraObjs, unitPrice, cartKey };
}

function formatCartEntryTitle(entry, lang) {
  const { item, sizeObj, choiceObj, extraObjs } = entry;
  // Clean drink line formatting
  if (item.id === 901 && choiceObj && sizeObj) {
    const cLabel = choiceObj.label[lang] || choiceObj.label.de;
    const sLabel = sizeObj.label[lang] || sizeObj.label.de;
    return `${cLabel} (${sLabel})`;
  }
  if ((item.id === 903 || item.id === 904) && choiceObj) {
    return choiceObj.label[lang] || choiceObj.deReceipt;
  }

  const base = item.name[lang] || item.name.de;
  const parts = [];
  if (sizeObj) parts.push(sizeObj.label[lang] || sizeObj.label.de);
  if (choiceObj) parts.push(choiceObj.label[lang] || choiceObj.label.de);
  for (const ex of extraObjs) {
    const rawLbl = ex.label[lang] || ex.label.de;
    parts.push(rawLbl.replace(/\s*\(\+[^)]+\)/, ""));
  }
  return parts.length ? `${base} (${parts.join(", ")})` : base;
}

function formatGermanReceiptTitle(entry) {
  const { item, sizeObj, choiceObj, extraObjs } = entry;
  if (item.id === 901 && choiceObj && sizeObj) {
    return `${choiceObj.deReceipt} (${sizeObj.deReceipt})`;
  }
  if ((item.id === 903 || item.id === 904) && choiceObj) {
    return choiceObj.deReceipt;
  }
  const parts = [];
  if (sizeObj) parts.push(sizeObj.deReceipt || sizeObj.label.de);
  if (choiceObj) parts.push(choiceObj.deReceipt || choiceObj.label.de);
  for (const ex of extraObjs) {
    parts.push(ex.deReceipt);
  }
  return parts.length ? `${item.name.de} (${parts.join(", ")})` : item.name.de;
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
    // Keep active tab scrolled into view inside horizontal strip
    btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };
}

function renderBadge(badgeCode) {
  if (badgeCode === "new") return `<span class="badge-pill badge-pill--new">${escapeHtml(t("badge-new"))}</span>`;
  if (badgeCode === "popular") return `<span class="badge-pill badge-pill--popular">★ ${escapeHtml(t("badge-popular"))}</span>`;
  if (badgeCode === "spicy") return `<span class="badge-pill badge-pill--spicy">${escapeHtml(t("badge-spicy"))}</span>`;
  if (badgeCode === "vegan") return `<span class="badge-pill badge-pill--vegan">${escapeHtml(t("badge-vegan"))}</span>`;
  if (badgeCode === "vegetarian") return `<span class="badge-pill badge-pill--veg">${escapeHtml(t("badge-vegetarian"))}</span>`;
  return `<span class="badge-pill">${escapeHtml(badgeCode)}</span>`;
}

function renderItemCard(item) {
  const st = getCardState(item);
  const sel = resolveSelection(item, st);
  const name = item.name[currentLang] || item.name.de;
  const desc = item.desc[currentLang] || item.desc.de;

  const sizesHtml = item.sizes
    ? `<div class="size-pills" role="group" aria-label="Größe">
        ${item.sizes
          .map((s) => {
            const isAct = sel.sizeObj?.id === s.id;
            const sLbl = s.label[currentLang] || s.label.de;
            return `<button type="button" class="size-pill ${isAct ? "active" : ""}" data-size-id="${escapeHtml(s.id)}">
              <span class="size-pill-lbl">${escapeHtml(sLbl)}</span>
              <strong class="size-pill-price">${fmtEur(s.price)}</strong>
            </button>`;
          })
          .join("")}
      </div>`
    : "";

  const choiceHtml = item.choice?.options?.length
    ? `<label class="choice-row">
        <span class="choice-label">${escapeHtml(item.choice.label[currentLang] || item.choice.label.de)}:</span>
        <select class="item-choice-select" data-choice-select>
          ${item.choice.options
            .map((opt) => {
              const selected = sel.choiceObj?.id === opt.id ? "selected" : "";
              const oLbl = opt.label[currentLang] || opt.label.de;
              return `<option value="${escapeHtml(opt.id)}" ${selected}>${escapeHtml(oLbl)}</option>`;
            })
            .join("")}
        </select>
      </label>`
    : "";

  const extrasHtml = item.extras?.length
    ? `<div class="extras-row">
        ${item.extras
          .map((ex) => {
            const checked = st.extras.has(ex.id);
            const eLbl = ex.label[currentLang] || ex.label.de;
            return `<label class="extra-chip ${checked ? "checked" : ""}">
              <input type="checkbox" data-extra-id="${escapeHtml(ex.id)}" ${checked ? "checked" : ""} />
              <span>${escapeHtml(eLbl)}</span>
            </label>`;
          })
          .join("")}
      </div>`
    : "";

  const hasVariants = Boolean(sizesHtml || choiceHtml || extrasHtml);

  return `
    <article class="menu-card" data-id="${item.id}" data-category="${escapeHtml(item.category)}">
      <div class="menu-card-body">
        <div class="menu-card-top">
          <h4 class="menu-card-name">${escapeHtml(name)}</h4>
          ${
            item.allergens?.length
              ? `<button type="button" class="allergen-chip" data-open-allergens title="${escapeHtml(t("allergen-title"))}">${escapeHtml(item.allergens.join(", "))}</button>`
              : ""
          }
        </div>
        ${item.badges?.length ? `<div class="menu-card-inline-badges">${item.badges.map(renderBadge).join("")}</div>` : ""}
        ${desc ? `<p class="menu-card-desc">${escapeHtml(desc)}</p>` : ""}
        ${hasVariants ? `<div class="menu-card-variants">${sizesHtml}${choiceHtml}${extrasHtml}</div>` : ""}
        <div class="menu-card-footer">
          <span class="menu-card-price" data-card-price>${fmtEur(sel.unitPrice)}</span>
          <button type="button" class="add-to-cart-btn" data-add-id="${item.id}" aria-label="${escapeHtml(name)} +"><svg class="icon-glyph" width="16" height="16" aria-hidden="true"><use href="#mc-icon-plus"></use></svg></button>
        </div>
      </div>
    </article>`;
}

function renderMenu(category) {
  currentCategory = category;
  const catalogEl = document.getElementById("menu-grid");
  if (!catalogEl) return;

  const allItems = window.MC_MENU_ITEMS || [];
  const catsToRender = (window.MC_CATEGORIES || []).filter(
    (c) => category === "all" || c.id === category
  );

  catalogEl.innerHTML = catsToRender
    .map((cat) => {
      const catItems = allItems.filter((it) => it.category === cat.id);
      if (catItems.length === 0) return "";
      const catTitle = cat.label[currentLang] || cat.label.de;
      const catSub = cat.subtitle?.[currentLang] || cat.subtitle?.de || "";

      return `
        <section class="menu-category-block" id="cat-${escapeHtml(cat.id)}" style="--cat-accent:${escapeHtml(cat.accent)}">
          <div class="category-banner">
            ${
              cat.banner
                ? `<img src="${escapeHtml(cat.banner)}" alt="${escapeHtml(catTitle)}" width="1200" height="670" loading="lazy" />`
                : ""
            }
            <div class="category-banner-overlay">
              <div class="category-banner-head">
                <span class="category-banner-icon" aria-hidden="true">${cat.icon}</span>
                <div>
                  <h3 class="category-banner-title">${escapeHtml(catTitle)}</h3>
                  ${catSub ? `<p class="category-banner-sub">${escapeHtml(catSub)}</p>` : ""}
                </div>
              </div>
            </div>
          </div>
          ${
            cat.id === "pizza"
              ? `<div class="category-extra-note">${escapeHtml(t("pizza-extra-info"))}</div>`
              : ""
          }
          <div class="menu-grid">
            ${catItems.map(renderItemCard).join("")}
          </div>
        </section>`;
    })
    .join("");
}

function syncCardDomPrice(cardEl, item) {
  const sel = resolveSelection(item);
  const priceEl = cardEl.querySelector("[data-card-price]");
  if (priceEl) priceEl.textContent = fmtEur(sel.unitPrice);
  cardEl.querySelectorAll(".size-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.sizeId === sel.sizeObj?.id);
  });
  cardEl.querySelectorAll(".extra-chip").forEach((lbl) => {
    const cb = lbl.querySelector("input[type='checkbox']");
    if (cb) lbl.classList.toggle("checked", cb.checked);
  });
}

function initMenuInteractions() {
  const catalogEl = document.getElementById("menu-grid");
  if (!catalogEl) return;

  catalogEl.addEventListener("click", (e) => {
    const algBtn = e.target.closest("[data-open-allergens]");
    if (algBtn) {
      openDialog("allergene-dialog");
      return;
    }

    const sizeBtn = e.target.closest(".size-pill");
    if (sizeBtn) {
      const cardEl = sizeBtn.closest(".menu-card");
      const itemId = parseInt(cardEl?.dataset.id, 10);
      const item = (window.MC_MENU_ITEMS || []).find((i) => i.id === itemId);
      if (!item || !cardEl) return;
      const st = getCardState(item);
      st.sizeId = sizeBtn.dataset.sizeId;
      syncCardDomPrice(cardEl, item);
      return;
    }

    const addBtn = e.target.closest(".add-to-cart-btn");
    if (addBtn) {
      const itemId = parseInt(addBtn.dataset.addId, 10);
      addToCart(itemId);
    }
  });

  catalogEl.addEventListener("change", (e) => {
    const cardEl = e.target.closest(".menu-card");
    if (!cardEl) return;
    const itemId = parseInt(cardEl.dataset.id, 10);
    const item = (window.MC_MENU_ITEMS || []).find((i) => i.id === itemId);
    if (!item) return;
    const st = getCardState(item);

    if (e.target.matches("[data-choice-select]")) {
      st.choiceId = e.target.value;
      syncCardDomPrice(cardEl, item);
    } else if (e.target.matches("input[data-extra-id]")) {
      const exId = e.target.dataset.extraId;
      if (e.target.checked) st.extras.add(exId);
      else st.extras.delete(exId);
      syncCardDomPrice(cardEl, item);
    }
  });
}

// ─────────────────────────────────────────────
// 7. CART LOGIC & DRAWER
// ─────────────────────────────────────────────
function addToCart(itemId) {
  const item = (window.MC_MENU_ITEMS || []).find((i) => i.id === itemId);
  if (!item) return;
  const sel = resolveSelection(item);
  const existing = cart.find((c) => c.cartKey === sel.cartKey);

  if (existing) {
    if (existing.quantity >= MAX_ITEM_QTY) {
      showToast(t("cart-max-note"));
      return;
    }
    existing.quantity += 1;
  } else {
    cart.push({
      cartKey: sel.cartKey,
      item,
      sizeObj: sel.sizeObj,
      choiceObj: sel.choiceObj,
      extraObjs: sel.extraObjs,
      unitPrice: sel.unitPrice,
      quantity: 1
    });
  }
  renderCart();
  updateCartBadge();

  const cartBtn = document.getElementById("cart-open-btn");
  if (cartBtn) {
    cartBtn.classList.remove("cart-pulse");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("cart-pulse");
  }
  const addedEntry = cart.find((c) => c.cartKey === sel.cartKey);
  showToast(`${formatCartEntryTitle(addedEntry, currentLang)} — ${t("toast-added")}`);
}

function updateQty(cartKey, delta) {
  const entry = cart.find((c) => c.cartKey === cartKey);
  if (!entry) return;
  if (delta > 0 && entry.quantity >= MAX_ITEM_QTY) {
    showToast(t("cart-max-note"));
    return;
  }
  entry.quantity += delta;
  if (entry.quantity <= 0) {
    cart = cart.filter((c) => c.cartKey !== cartKey);
  }
  renderCart();
  updateCartBadge();
}

function removeFromCart(cartKey) {
  cart = cart.filter((c) => c.cartKey !== cartKey);
  renderCart();
  updateCartBadge();
}

function cartTotal() {
  return Number(cart.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0).toFixed(2));
}

// ─────────────────────────────────────────────
// 7B. DELIVERY ZONES (LIEFERSERVICE / FAHRTKOSTEN)
// ─────────────────────────────────────────────
function findDeliveryZoneForTown(townName) {
  if (!townName) return null;
  const zones = window.MC_DELIVERY_ZONES || [];
  for (const zone of zones) {
    const matched = zone.towns.find((tn) => tn.toLowerCase() === String(townName).toLowerCase());
    if (matched) {
      return { zone, town: matched, minOrder: Number(zone.minOrder), fee: Number(zone.fee) };
    }
  }
  return null;
}

function getActiveDeliveryInfo() {
  if (selectedOrderType !== "lieferung") return null;
  return findDeliveryZoneForTown(selectedDeliveryTown);
}

function renderLocationDeliveryZones() {
  const container = document.getElementById("location-delivery-zones");
  if (!container) return;
  const zones = window.MC_DELIVERY_ZONES || [];
  container.innerHTML = zones
    .map((z) => {
      const lbl = z.label?.[currentLang] || z.label?.de || "";
      return `
        <div class="delivery-zone-row">
          <div class="delivery-zone-row-head">
            <span class="delivery-zone-badges">
              <span class="dz-min">${escapeHtml(t("delivery-min-prefix"))} ${fmtEur(z.minOrder)}</span>
              <span class="dz-fee">+${fmtEur(z.fee)} ${escapeHtml(t("delivery-fee-suffix"))}</span>
            </span>
          </div>
          <div class="delivery-zone-towns">${escapeHtml(lbl)}: ${escapeHtml(z.towns.join(", "))}</div>
        </div>
      `;
    })
    .join("");
}

function populateDeliveryTownSelect() {
  const sel = document.getElementById("order-town");
  if (!sel) return;
  const zones = window.MC_DELIVERY_ZONES || [];
  const prevVal = selectedDeliveryTown || sel.value || "";

  let html = `<option value="">${escapeHtml(t("checkout-town-placeholder"))}</option>`;
  for (const z of zones) {
    const groupLbl = `${t("delivery-min-prefix")} ${fmtEur(z.minOrder)} • +${fmtEur(z.fee)} ${t("delivery-fee-suffix")}`;
    html += `<optgroup label="${escapeHtml(groupLbl)}">`;
    for (const town of z.towns) {
      const selectedAttr = town === prevVal ? " selected" : "";
      html += `<option value="${escapeHtml(town)}"${selectedAttr}>${escapeHtml(town)} (+${fmtEur(z.fee)} • ${escapeHtml(t("delivery-min-prefix"))} ${fmtEur(z.minOrder)})</option>`;
    }
    html += `</optgroup>`;
  }
  sel.innerHTML = html;
  if (prevVal && findDeliveryZoneForTown(prevVal)) {
    sel.value = prevVal;
  }
}

function renderDeliveryZoneHint() {
  const hintEl = document.getElementById("delivery-zone-hint");
  if (!hintEl) return;

  if (selectedOrderType !== "lieferung" || !selectedDeliveryTown) {
    hintEl.hidden = true;
    hintEl.innerHTML = "";
    return;
  }

  const info = findDeliveryZoneForTown(selectedDeliveryTown);
  if (!info) {
    hintEl.hidden = true;
    return;
  }

  const subtotal = cartTotal();
  hintEl.hidden = false;
  if (subtotal >= info.minOrder) {
    hintEl.className = "delivery-zone-hint delivery-zone-hint--ok";
    hintEl.textContent = t("delivery-zone-ok", {
      town: info.town,
      min: fmtEur(info.minOrder),
      fee: fmtEur(info.fee)
    });
  } else {
    const missing = Number((info.minOrder - subtotal).toFixed(2));
    hintEl.className = "delivery-zone-hint delivery-zone-hint--warn";
    hintEl.innerHTML = `
      <span>${escapeHtml(
        t("delivery-zone-warn", {
          town: info.town,
          min: fmtEur(info.minOrder),
          missing: fmtEur(missing),
          fee: fmtEur(info.fee)
        })
      )}</span>
      <button type="button" class="zone-add-more-btn" id="zone-add-more-btn">${escapeHtml(t("delivery-zone-add-more"))}</button>
    `;
  }
}

function syncOrderTypeUI() {
  const isDelivery = selectedOrderType === "lieferung";

  // Sync cart drawer mode switcher
  document.querySelectorAll(".cart-mode-btn").forEach((btn) => {
    const active = btn.dataset.cartMode === selectedOrderType;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  // Sync cart drawer mode hint
  const cartHint = document.getElementById("cart-mode-hint");
  if (cartHint) {
    const info = getActiveDeliveryInfo();
    if (isDelivery && info) {
      cartHint.textContent = `🚗 ${info.town} (+${fmtEur(info.fee)} • ${t("delivery-min-prefix")} ${fmtEur(info.minOrder)})`;
    } else {
      cartHint.textContent = isDelivery ? t("cart-delivery-tag") : t("cart-pickup-tag");
    }
  }

  // Sync checkout radio controls
  const radioAbholung = document.getElementById("type-abholung");
  const radioLieferung = document.getElementById("type-lieferung");
  if (radioAbholung) radioAbholung.checked = !isDelivery;
  if (radioLieferung) radioLieferung.checked = isDelivery;

  // Toggle delivery fields & native required constraints
  const fieldsBox = document.getElementById("delivery-fields");
  const townEl = document.getElementById("order-town");
  const addrEl = document.getElementById("order-address");
  if (fieldsBox) fieldsBox.hidden = !isDelivery;
  if (townEl) {
    townEl.required = isDelivery;
    if (!isDelivery) {
      townEl.classList.remove("user-invalid-fallback");
      townEl.setAttribute("aria-invalid", "false");
    }
  }
  if (addrEl) {
    addrEl.required = isDelivery;
    if (!isDelivery) {
      addrEl.classList.remove("user-invalid-fallback");
      addrEl.setAttribute("aria-invalid", "false");
    }
  }

  // Update checkout info banners
  const modeNote = document.getElementById("checkout-mode-note");
  const prepNote = document.getElementById("checkout-prep-note");
  if (modeNote) modeNote.textContent = isDelivery ? t("checkout-delivery-note") : t("checkout-pickup-only-note");
  if (prepNote) prepNote.textContent = isDelivery ? t("checkout-delivery-prep-note") : t("checkout-prep-note");

  renderDeliveryZoneHint();
  renderCheckoutSummary();
}

function setOrderType(mode) {
  selectedOrderType = mode === "lieferung" ? "lieferung" : "abholung";
  document.getElementById("checkout-error-banner")?.setAttribute("hidden", "");
  syncOrderTypeUI();
  renderCart();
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

  const subtotal = cartTotal();
  const deliveryInfo = getActiveDeliveryInfo();
  const grandTotal = deliveryInfo ? Number((subtotal + deliveryInfo.fee).toFixed(2)) : subtotal;
  totalEl.textContent = fmtEur(grandTotal);

  const cartHint = document.getElementById("cart-mode-hint");
  if (cartHint) {
    if (selectedOrderType === "lieferung" && deliveryInfo) {
      cartHint.textContent = `🚗 ${deliveryInfo.town} (+${fmtEur(deliveryInfo.fee)} • ${t("delivery-min-prefix")} ${fmtEur(deliveryInfo.minOrder)})`;
    } else {
      cartHint.textContent = selectedOrderType === "lieferung" ? t("cart-delivery-tag") : t("cart-pickup-tag");
    }
  }

  for (const entry of cart) {
    const catMeta = getCategoryMeta(entry.item.category);
    const title = formatCartEntryTitle(entry, currentLang);
    const row = document.createElement("div");
    row.className = "cart-item";
    row.dataset.cartKey = entry.cartKey;
    row.innerHTML = `
      <div class="cart-item-icon">${catMeta.icon}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${escapeHtml(title)}</p>
        <p class="cart-item-price">${fmtEur(entry.unitPrice * entry.quantity)}</p>
      </div>
      <div class="cart-item-controls">
        <button type="button" class="qty-btn" data-delta="-1" aria-label="Menge verringern"><svg class="icon-glyph" width="13" height="13" aria-hidden="true"><use href="#mc-icon-minus"></use></svg></button>
        <span class="qty-display">${entry.quantity}</span>
        <button type="button" class="qty-btn" data-delta="1" aria-label="Menge erhöhen"><svg class="icon-glyph" width="13" height="13" aria-hidden="true"><use href="#mc-icon-plus"></use></svg></button>
      </div>
      <button type="button" class="cart-item-remove" aria-label="Entfernen"><svg class="icon-glyph" width="13" height="13" aria-hidden="true"><use href="#mc-icon-close"></use></svg></button>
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
function isOrderingOpen(mode = "abholung") {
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
    const schedule = mode === "lieferung" ? DELIVERY_SCHEDULE : WEEKLY_SCHEDULE;
    const range = schedule[day];
    if (!range) return false;
    return minutes >= range[0] && minutes < range[1];
  } catch {
    return true;
  }
}

function updateOrderingAvailability() {
  const open = isOrderingOpen("abholung");
  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) checkoutBtn.disabled = !open;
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
  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => closeDialog(btn.dataset.closeDialog));
  });

  document.querySelectorAll("dialog.native-dialog").forEach((dialog) => {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
  });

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

  const subtotal = cartTotal();
  const isDelivery = selectedOrderType === "lieferung";
  const deliveryInfo = getActiveDeliveryInfo();
  const fee = deliveryInfo ? deliveryInfo.fee : 0;
  const grandTotal = Number((subtotal + fee).toFixed(2));

  const itemsHtml = cart
    .map((entry) => {
      const title = formatCartEntryTitle(entry, currentLang);
      return `<div class="checkout-summary-row">
        <span>${entry.quantity}x ${escapeHtml(title)}</span>
        <span>${fmtEur(entry.unitPrice * entry.quantity)}</span>
      </div>`;
    })
    .join("");

  let deliveryBreakdownHtml = "";
  if (isDelivery) {
    const feeLabel = deliveryInfo
      ? `${t("checkout-delivery-fee")} (${deliveryInfo.town})`
      : t("checkout-delivery-fee");
    const feeValue = deliveryInfo ? `+${fmtEur(deliveryInfo.fee)}` : t("checkout-fee-pending");
    deliveryBreakdownHtml = `
      <div class="checkout-summary-subrow">
        <span>${escapeHtml(t("checkout-subtotal"))}</span>
        <span>${fmtEur(subtotal)}</span>
      </div>
      <div class="checkout-summary-fee">
        <span>🚗 ${escapeHtml(feeLabel)}</span>
        <span>${escapeHtml(feeValue)}</span>
      </div>
    `;
  }

  summaryEl.innerHTML =
    itemsHtml +
    deliveryBreakdownHtml +
    `<div class="checkout-summary-total">
      <span>${escapeHtml(t("cart-total").toUpperCase())}</span>
      <strong>${fmtEur(grandTotal)}</strong>
    </div>`;
}

function showCheckoutError(msg) {
  const banner = document.getElementById("checkout-error-banner");
  const textEl = document.getElementById("checkout-error-text");
  if (textEl) textEl.textContent = msg;
  if (banner) {
    banner.removeAttribute("hidden");
    banner.focus();
  }
}

function openCheckoutDialog() {
  if (cart.length === 0 || !updateOrderingAvailability()) return;

  populateDeliveryTownSelect();
  syncOrderTypeUI();

  document.getElementById("checkout-error-banner")?.setAttribute("hidden", "");
  document.getElementById("captcha-error")?.setAttribute("hidden", "");

  if (checkoutRecaptchaWidgetId !== null && typeof grecaptcha !== "undefined") {
    try { grecaptcha.reset(checkoutRecaptchaWidgetId); } catch {}
  }

  const cartNote = document.getElementById("cart-note")?.value || "";
  const modalNote = document.getElementById("cart-note-modal");
  if (modalNote && cartNote) modalNote.value = cartNote;

  openDialog("checkout-dialog");
}

function buildFallbackWhatsAppUrl({ name, phone, note, orderType, deliveryTown, deliveryAddress, deliveryFee }) {
  const isDelivery = orderType === "lieferung";
  const subtotal = cartTotal();
  const fee = isDelivery ? Number(deliveryFee || 0) : 0;
  const total = Number((subtotal + fee).toFixed(2));

  let msg = `*${serverConfig.restaurantName} Bestellung*\n`;
  msg += `-------------------\n`;
  cart.forEach((entry) => {
    msg += `${entry.quantity}x ${formatGermanReceiptTitle(entry)} - ${fmtEur(entry.unitPrice * entry.quantity)}\n`;
  });
  msg += `-------------------\n`;
  if (isDelivery && fee > 0) {
    msg += `Zwischensumme: ${fmtEur(subtotal)}\n`;
    msg += `Fahrtkosten${deliveryTown ? ` (${deliveryTown})` : ""}: ${fmtEur(fee)}\n`;
  }
  msg += `*GESAMT: ${fmtEur(total)}*\n`;
  msg += `Art: ${isDelivery ? "Lieferung" : "Abholung"}\n`;
  if (isDelivery) {
    if (deliveryTown) msg += `Ort: ${deliveryTown}\n`;
    if (deliveryAddress) msg += `Adresse: ${deliveryAddress.replace(/\r?\n+/g, ", ")}\n`;
  }
  msg += `Kunde: ${name}\n`;
  msg += `Telefon: ${phone}\n`;
  if (note) msg += `\nAnmerkung: ${note}`;
  return `https://wa.me/${serverConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();

  const form = e.currentTarget;
  const banner = document.getElementById("checkout-error-banner");
  const captchaErr = document.getElementById("captcha-error");
  banner?.setAttribute("hidden", "");
  captchaErr?.setAttribute("hidden", "");

  const isDelivery = selectedOrderType === "lieferung";
  if (!isOrderingOpen(selectedOrderType)) {
    showCheckoutError(isDelivery ? t("delivery-closed-err") : t("cart-closed-note"));
    return;
  }

  if (!form.checkValidity()) {
    form.reportValidity();
    showCheckoutError(t("checkout-err-fields"));
    const firstInvalid = form.querySelector(":invalid");
    firstInvalid?.focus();
    return;
  }

  let deliveryTown = "";
  let deliveryAddress = "";
  let deliveryFee = 0;

  if (isDelivery) {
    deliveryTown = (document.getElementById("order-town")?.value || "").trim();
    deliveryAddress = (document.getElementById("order-address")?.value || "").trim();
    const zoneInfo = findDeliveryZoneForTown(deliveryTown);
    if (!zoneInfo) {
      showCheckoutError(t("err-town"));
      document.getElementById("order-town")?.focus();
      return;
    }
    if (deliveryAddress.length < 4) {
      showCheckoutError(t("err-address"));
      document.getElementById("order-address")?.focus();
      return;
    }
    const subtotal = cartTotal();
    if (subtotal < zoneInfo.minOrder) {
      const missing = Number((zoneInfo.minOrder - subtotal).toFixed(2));
      showCheckoutError(
        t("delivery-min-err", {
          town: zoneInfo.town,
          min: fmtEur(zoneInfo.minOrder),
          current: fmtEur(subtotal),
          missing: fmtEur(missing)
        })
      );
      return;
    }
    deliveryTown = zoneInfo.town;
    deliveryFee = zoneInfo.fee;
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

  const waWin = window.open("about:blank", "_blank");
  if (waWin) waWin.opener = null;

  let targetUrl = buildFallbackWhatsAppUrl({
    name,
    phone,
    note,
    orderType: selectedOrderType,
    deliveryTown,
    deliveryAddress,
    deliveryFee
  });
  let createdOrderNo = null;
  let serverRejectedMsg = null;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const resp = await fetch("/api/orders/draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        orderType: selectedOrderType,
        deliveryTown,
        deliveryAddress,
        name,
        phone,
        phoneRaw: phone,
        note,
        items: cart.map((entry) => ({
          id: entry.item.id,
          name: formatGermanReceiptTitle(entry), // Kitchen always receives exact German title + size/extras
          quantity: entry.quantity,
          price: entry.unitPrice
        }))
      })
    });
    clearTimeout(timeoutId);
    if (resp.ok) {
      const data = await resp.json();
      if (data.waUrl) targetUrl = data.waUrl;
      createdOrderNo = data.orderNumber || null;
    } else if (resp.status === 400) {
      const errData = await resp.json().catch(() => ({}));
      serverRejectedMsg = errData.error || t("checkout-err-fields");
    }
  } catch {
    // Graceful client-side fallback if server is cold-starting
  } finally {
    confirmBtn.disabled = false;
  }

  if (serverRejectedMsg) {
    if (waWin && !waWin.closed) {
      try { waWin.close(); } catch {}
    }
    showCheckoutError(serverRejectedMsg);
    return;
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
  initMenuInteractions();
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
    const cartKey = row.dataset.cartKey;
    if (qtyBtn) updateQty(cartKey, parseInt(qtyBtn.dataset.delta, 10));
    else if (removeBtn) removeFromCart(cartKey);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  // Checkout & Delivery mode bindings
  document.querySelectorAll(".cart-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setOrderType(btn.dataset.cartMode));
  });
  document.querySelectorAll('input[name="orderType"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) setOrderType(radio.value);
    });
  });
  document.getElementById("order-town")?.addEventListener("change", (e) => {
    selectedDeliveryTown = e.target.value || "";
    document.getElementById("checkout-error-banner")?.setAttribute("hidden", "");
    renderDeliveryZoneHint();
    renderCheckoutSummary();
    renderCart();
  });
  document.getElementById("delivery-zone-hint")?.addEventListener("click", (e) => {
    if (e.target.closest("#zone-add-more-btn")) {
      closeDialog("checkout-dialog");
      closeCart();
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  document.getElementById("checkout-btn")?.addEventListener("click", openCheckoutDialog);
  document.getElementById("checkout-verify-form")?.addEventListener("submit", handleCheckoutSubmit);

  // Legal dialogs
  document.getElementById("open-impressum")?.addEventListener("click", () => openDialog("impressum-dialog"));
  document.getElementById("open-datenschutz-footer")?.addEventListener("click", () => openDialog("datenschutz-dialog"));
  document.getElementById("open-allergene")?.addEventListener("click", () => openDialog("allergene-dialog"));
  document.getElementById("open-allergene-inline")?.addEventListener("click", () => openDialog("allergene-dialog"));

  document.querySelectorAll("#qr-dialog .qr-option-card, #qr-logo-link").forEach((el) => {
    el.addEventListener("click", () => closeDialog("qr-dialog"));
  });

  if (window.location.search.includes("qr") || window.location.hash.includes("qr")) {
    setTimeout(() => openDialog("qr-dialog"), 150);
  }

  document.getElementById("directions-btn")?.addEventListener("click", handleDirections);

  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });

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

  updateOrderingAvailability();
  setInterval(updateOrderingAvailability, 30000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateOrderingAvailability();
  });
});
