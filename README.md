# MC ISTANBUL — Kebap & Grill Web Sitesi + WhatsApp → Bağımsız Mutfak Fiş Yazıcısı

Almanya'daki kebap/döner işletmesi (**MC ISTANBUL**) için geliştirilmiş:
- **3 dilli (DE / EN / TR)** mobil öncelikli sipariş sitesi (şimdilik yalnızca **Abholung / Gel-Al**)
- **Meta WhatsApp Cloud API (Coexistence)** webhook entegrasyonu (telefondaki mevcut WhatsApp Business uygulamasını bozmadan, müşteri WhatsApp'ta mesajı **gerçekten gönderdiği anda** tetiklenir)
- **Mevcut kasa/POS sisteminden tamamen bağımsız** termal mutfak fiş yazıcısı (**Star CloudPRNT** — PC veya tablet gerektirmez)
- **Render.com Free Tier** uyumlu, sıfır dış bağımlılıklı Node.js sunucusu
- Cihazı almadan önce uçtan uca test etmeniz için canlı **`/kitchen` Mutfak Monitörü & Simülatör**

---

## 1. Sistem Nasıl Çalışır?

```text
Müşteri Web Sitesi (DE / EN / TR — Sadece Abholung)
  │  1. Sepete ekler → Ad, Telefon, Not girer → POST /api/orders/draft (#MC-101)
  │  2. WhatsApp açılır (hazır Almanca sipariş + #MC-101)
  ▼
Müşteri WhatsApp'ta "Gönder"e basar
  │  3. Restoranın WhatsApp Business telefonuna mesaj normal şekilde düşer
  │  4. Aynı anda Meta Cloud API (Coexistence) → POST /api/webhook/whatsapp çağırır
  │     (Personelin telefondan attığı yanıtlar `smb_message_echoes` olduğu için filtrelenir!)
  ▼
Render.com Sunucusu (server.js)
  │  5. X-Hub-Signature-256 doğrular, mükerrer `wamid` kontrolü yapar
  │  6. #MC-101 taslağıyla eşleştirir ve 80mm StarPRNT mutfak fişini kuyruğa alır
  ▼
Mutfaktaki Bağımsız Star CloudPRNT Yazıcı (PC / Kasa bağlantısı YOK!)
     7. Yazıcı sadece elektrik + LAN/Wi-Fi'ye bağlıdır
     8. Her 3-5 sn'de bir POST /api/cloudprnt ile sunucuyu yoklar
     9. Fişi çeker, 80mm termal kağıda büyük puntoyla basar, sesli uyarı verir ve otomatik keser!
```

---

## 2. Hangi Mutfak Yazıcısını Sipariş Etmelisiniz?

Kasa/POS bağlantısı olmayacağı ve doğrudan sunucudan (Render.com) fiş çekeceği için **Star CloudPRNT** destekli 80mm termal yazıcı almanız gerekir:

1. **En İdeal Mutfak Modeli:** **Star mC-Print3** (`MCP31L` Ethernet/LAN veya `MCP31LB` LAN+Bluetooth) — ~250–380 €
   - IPX2 su/yağ sıçrama korumalı kompakt mutfak kasası, önden kağıt yükleme, otomatik kağıt kesici.
   - İsteğe bağlı **Star mC-Sound** (~35–50 €) melodi hoparlörü takılırsa mutfakta yüksek sesli melodi çalar.
2. **Alternatif:** **Star TSP143IV** (`TSP143IV UE` LAN/USB-C veya `TSP143IV X4` Wi-Fi/LAN) — ~250–380 €
   - Çok hızlı baskı (250 mm/s), dahili CloudPRNT, otomatik kesici.
3. **Sarf Malzeme:** Standart **80mm x 80m termal yazıcı rulosu** (Bisphenol-A free).

> **Not:** Yazıcı alırken kesinlikle **"CloudPRNT"** destekli LAN (Ethernet) veya Wi-Fi versiyonunu seçin; sadece USB olan ucuz modeller tek başına internete bağlanamaz.

---

## 3. Hemen Lokal Test (Yazıcı ve Meta API Olmadan)

Gereksinim: **Node.js 20+** (harici `npm install` gerekmez, sıfır bağımlılık!).

```bash
cp .env.example .env
npm start
```

Ardından tarayıcıda açın:
- **Müşteri Sitesi:** `http://localhost:3000` (QR menü testi için `http://localhost:3000/?qr`)
- **Mutfak Monitörü & Test Simülatörü:** `http://localhost:3000/kitchen` (Varsayılan PIN: `1234`)

### Önerilen Test Senaryosu (2 Dakika)
1. `http://localhost:3000` adresinde dili **DE / EN / TR** arasında değiştirin, sepete 2–3 ürün ekleyin ve **Abholung** checkout formunu doldurun.
2. `/kitchen` sayfasını ikinci sekmede açın (`PIN: 1234`). Oluşturduğunuz `#MC-101` siparişini **"WhatsApp Gönderimi Bekleniyor"** durumunda göreceksiniz.
3. Sipariş kartındaki **"📩 WhatsApp'tan Geldi Simüle Et"** butonuna basın → Meta Cloud API webhook işleyicisi çalışır, sesli zil çalar, 80mm mutfak fişi önizlemesi görünür ve baskı kuyruğu `1` olur.
4. **"🖨️ Star Yazıcı Poll Simüle Et"** butonuna basın → Gerçek bir Star mC-Print3'ün `POST → GET → DELETE /api/cloudprnt` döngüsü birebir çalışır, StarPRNT binary byte çıktısı üretilir ve sipariş **"✓ Fiş Basıldı"** olarak işaretlenir.

---

## 4. Render.com Ücretsiz (Free Tier) Yayına Alma

1. Bu klasörü GitHub'a (private repo olarak) yükleyin.
2. [Render.com](https://render.com) → **New + → Blueprint** (veya **Web Service**) seçip repoyu bağlayın (`render.yaml` otomatik tanınır, bölge: **Frankfurt**).
3. Render **Environment Variables** bölümünde şu değerleri doldurun:
   - `WHATSAPP_NUMBER`: Restoranın WhatsApp numarası (örn. `4915212345678`)
   - `KITCHEN_PIN`: Güvenli bir PIN kodu (örn. `482910`)
   - `PRINTER_API_KEY`: Otomatik üretilir (`/kitchen` ekranında yazıcı URL'sinde hazır görünür)
   - `WHATSAPP_VERIFY_TOKEN`: Otomatik üretilir (Meta webhook doğrulamasında kullanılır)
   - `WHATSAPP_APP_SECRET`: Meta Developer App → Basic Settings → App Secret
   - `ALLOW_ORDERS_ANYTIME`: Test bittikten sonra `false` yapın (Almanya saatine göre açılış/kapanış kilidi devreye girer)

### Render.com Free Tier Hakkında Önemli 2 Teknik Not
1. **Uyku Modu (15 dk hareketsizlik):** Render Free plan normalde 15 dakika trafik gelmezse uyur (30–50 sn soğuk başlatma). Ancak mutfaktaki **Star CloudPRNT** yazıcı her 5–10 saniyede bir `/api/cloudprnt` adresini sorguladığı için çalışma saatlerinde sunucuyu uyanık tutar! Render Free ayda **750 ücretsiz saat** verir (1 ay = 720–744 saat); hesabınızda yalnızca bu tek ücretsiz servis varsa ay boyu limit içinde kalır.
2. **Geçici Disk (Ephemeral Filesystem):** Render Free'de her deploy veya yeniden başlatmada `data/state.json` sıfırlanır. Mutfak fiş kuyruğu anlık (3–5 saniyelik) işler için sorunsuzdur; ileride kalıcı geçmiş sipariş raporu isterseniz ücretsiz bir PostgreSQL/Supabase bağlantısı eklenebilir.

---

## 5. Meta WhatsApp Cloud API (Coexistence) Kurulumu

1. [Meta for Developers](https://developers.facebook.com) üzerinde bir **Business App** oluşturun ve **WhatsApp** ürününü ekleyin.
2. Restoranın mevcut WhatsApp Business telefon numarasını **WhatsApp Business App Coexistence (Embedded Signup)** akışıyla bağlayın (telefondaki uygulama 2.24.17+ güncel olmalı; 2 adımlı doğrulama kurulum sırasında geçici kapatılır).
3. **WhatsApp → Configuration → Webhook** alanına:
   - **Callback URL:** `https://<render-uygulamaniz>.onrender.com/api/webhook/whatsapp`
   - **Verify Token:** Render'daki `WHATSAPP_VERIFY_TOKEN` değeri
4. **Webhook Fields** listesinden şu iki alanı abone (Subscribe) edin:
   - `messages` (Müşteri siparişleri — otomatik mutfak fişine gider)
   - `smb_message_echoes` (Personelin telefondan yazdığı cevaplar — sunucu bunları bilerek yoksayar, fiş basmaz)

---

## 6. Star CloudPRNT Yazıcı Kurulumu (5 Dakika)

1. Star mC-Print3 / TSP143IV yazıcıyı elektrik ve router'a (LAN kablosu önerilir) bağlayın.
2. Yazıcının IP adresini kağıt besleme tuşuyla (self-test) veya Star Quick Setup Utility ile öğrenin ve tarayıcıdan yazıcının web arayüzüne girin (`http://<yazici-ip>`).
3. **CloudPRNT** menüsüne girin:
   - **CloudPRNT Service:** `ENABLE`
   - **Server URL:** `/kitchen` ekranından kopyaladığınız `https://<render-uygulamaniz>.onrender.com/api/cloudprnt?key=<PRINTER_API_KEY>`
   - **Polling Time:** `3` veya `5` saniye
4. **Submit → Save → Save & Restart** tıklayın. 10 saniye içinde `/kitchen` üst barında **"🖨️ Yazıcı Çevrimiçi"** yeşil rozetini göreceksiniz!

---

## 7. Menü ve Ürünleri Değiştirme

Tüm kategoriler, placeholder ürünler, fiyatlar, alerjenler ve 3 dildeki (DE/EN/TR) açıklamalar tek dosyadadır:
- [`public/menu-data.js`](public/menu-data.js)

Gerçek ürün fotoğrafları hazır olduğunda `public/images/` klasörüne ekleyip ilgili üründe `img: "images/doner.jpg"` yazmanız yeterlidir.
