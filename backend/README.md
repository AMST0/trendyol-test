# 🚀 Trendyol Order Management Backend

Tam otomasyonlu sipariş yönetim sistemi için Node.js + Express backend.

## 📋 Özellikler

✅ **Trendyol API Entegrasyonu**
- Bekleyen siparişleri otomatik çekme
- Sipariş onaylama ve kargo paketi oluşturma
- Kargo etiket indirme

✅ **Gerçek Zamanlı Bildirimler**
- WebSocket (Socket.io) ile anlık sipariş bildirimleri
- 30 saniye aralıklarla otomatik polling (fallback)
- Webhook desteği

✅ **Barkod Yazdırma**
- PrintNode entegrasyonu
- PDF etiket oluşturma (QR kod ile)
- ZPL kod desteği (termal yazıcılar için)

✅ **Veritabanı**
- SQLite ile sipariş kayıtları
- İşlem logları
- İstatistikler

✅ **Microservice Yapısı**
- İleride Amazon, N11 eklenebilir
- Modüler servis katmanı

## 🛠️ Kurulum

### 1. Bağımlılıkları Yükle

\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Ortam Değişkenlerini Ayarla

\`\`\`bash
cp .env.example .env
\`\`\`

**.env dosyasını düzenleyin:**

\`\`\`env
# Trendyol API bilgilerinizi girin
SUPPLIER_ID=123456
USERNAME=your-api-key
PASSWORD=your-api-secret

# PrintNode (opsiyonel)
PRINTNODE_API_KEY=your-printnode-key
PRINTER_ID=12345
\`\`\`

### 3. Veritabanını Başlat

Database otomatik oluşturulur. Manuel başlatmak için:

\`\`\`bash
npm run init-db
\`\`\`

### 4. Sunucuyu Çalıştır

**Development mode (nodemon ile):**
\`\`\`bash
npm run dev
\`\`\`

**Production mode:**
\`\`\`bash
npm start
\`\`\`

Server **http://localhost:3000** adresinde çalışacak.

## 📡 API Endpoints

### Orders

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/api/orders/pending` | Trendyol'dan bekleyen siparişleri çek |
| GET | `/api/orders/local` | Yerel veritabanından siparişleri getir |
| GET | `/api/orders/:id` | Tek bir siparişin detaylarını getir |
| POST | `/api/orders/:id/approve` | Siparişi onayla ve etiket yazdır |
| GET | `/api/orders/next` | Sıradaki bekleyen siparişi getir |
| GET | `/api/orders/stats` | İstatistikleri getir |
| POST | `/api/orders/sync` | Manuel sipariş senkronizasyonu |
| GET | `/api/orders/health/check` | Tüm servislerin sağlık kontrolü |

### Webhook

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | `/webhook/trendyol` | Trendyol webhook listener |
| POST | `/webhook/trendyol/test` | Test webhook endpoint'i |
| GET | `/webhook/logs` | Webhook loglarını görüntüle |

## 🔌 WebSocket Events

### Client → Server

- `orders:request` - Bekleyen siparişleri talep et
- `orders:subscribe` - Sipariş güncellemelerine abone ol
- `orders:unsubscribe` - Abonelikten çık
- `ping` - Bağlantı kontrolü

### Server → Client

- `connected` - Bağlantı kuruldu
- `order:new` - Yeni sipariş geldi
- `order:approved` - Sipariş onaylandı
- `orders:synced` - Siparişler senkronize edildi
- `orders:data` - Sipariş verileri
- `pong` - Ping yanıtı

## 🧪 Test Etme

### 1. Health Check

\`\`\`bash
curl http://localhost:3000/
\`\`\`

### 2. Servis Kontrolü

\`\`\`bash
curl http://localhost:3000/api/orders/health/check
\`\`\`

### 3. Test Webhook

\`\`\`bash
curl -X POST http://localhost:3000/webhook/trendyol/test
\`\`\`

### 4. Bekleyen Siparişleri Çek

\`\`\`bash
curl http://localhost:3000/api/orders/pending
\`\`\`

### 5. Sipariş Onayla

\`\`\`bash
curl -X POST http://localhost:3000/api/orders/ORDER_ID/approve
\`\`\`

## 📊 Veritabanı Tabloları

### `orders`
- Sipariş bilgileri
- Müşteri adı, tarih, kargo tipi
- Durum takibi

### `order_items`
- Siparişteki ürünler
- SKU, barkod, adet

### `logs`
- Tüm işlem logları
- Hata kayıtları

### `print_jobs`
- Yazdırma işlemleri
- PrintNode job ID'leri

## 🔐 Güvenlik

⚠️ **Production'da mutlaka yapılmalı:**

1. `.env` dosyasını güvende tutun (git'e eklemeyin)
2. `JWT_SECRET`'i güçlü bir değerle değiştirin
3. HTTPS kullanın
4. Trendyol webhook'larını imza ile doğrulayın
5. Rate limiting ekleyin
6. API endpoint'lerini JWT ile koruyun

## 🏗️ Proje Yapısı

\`\`\`
backend/
├── src/
│   ├── app.js                  # Ana Express uygulaması
│   ├── socket.js               # WebSocket yönetimi
│   ├── controllers/
│   │   └── ordersController.js # Sipariş iş mantığı
│   ├── routes/
│   │   ├── orders.js           # Sipariş endpoint'leri
│   │   └── webhook.js          # Webhook endpoint'leri
│   ├── services/
│   │   ├── trendyolService.js  # Trendyol API client
│   │   └── printService.js     # Yazdırma servisi
│   ├── middleware/
│   │   └── auth.js             # JWT authentication
│   └── db/
│       └── database.js         # SQLite database
├── .env                        # Ortam değişkenleri (gitignore)
├── .env.example               # Ortam değişkenleri örneği
├── package.json
└── README.md
\`\`\`

## 🔄 Otomatik Polling

Backend her 30 saniyede bir Trendyol API'den yeni siparişleri kontrol eder. Webhook aktif değilse bu fallback mekanizma devreye girer.

Polling'i değiştirmek için `.env` dosyasında:

\`\`\`env
POLL_INTERVAL=60000  # 60 saniye
\`\`\`

## 📦 PrintNode Kurulumu

1. [PrintNode](https://www.printnode.com/) hesabı oluşturun
2. API Key'inizi alın
3. Yazıcınızı PrintNode'a bağlayın
4. Printer ID'yi `.env` dosyasına ekleyin

**PrintNode olmadan:**
- PDF etiketleri oluşturulur ancak otomatik yazdırılmaz
- Manuel yazdırma yapılabilir

## 🐛 Hata Ayıklama

### Logları izleyin:

\`\`\`bash
# Development modunda otomatik görünür
npm run dev
\`\`\`

### Database içeriğini kontrol edin:

\`\`\`bash
sqlite3 src/db/orders.db "SELECT * FROM orders;"
\`\`\`

### Webhook loglarını görüntüleyin:

\`\`\`bash
curl http://localhost:3000/webhook/logs
\`\`\`

## 🚀 İleride Eklenebilecekler

- [ ] Amazon entegrasyonu
- [ ] N11 entegrasyonu
- [ ] Hepsiburada entegrasyonu
- [ ] E-posta bildirimleri
- [ ] SMS bildirimleri
- [ ] Dashboard UI
- [ ] Raporlama sistemi
- [ ] Çoklu kullanıcı desteği
- [ ] Redis cache
- [ ] PostgreSQL desteği

## 📝 Lisans

MIT

## 💬 Destek

Sorun yaşarsanız backend loglarını kontrol edin veya `/api/orders/health/check` endpoint'ini çalıştırın.
