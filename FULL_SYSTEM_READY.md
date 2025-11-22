# 🎉 TRENDYOL SİPARİŞ YÖNETİM SİSTEMİ - TAM OTOMATİK

## ✅ PROJE TAMAMEN HAZIR!

### 🎯 Yapılanlar:

#### Frontend (React + Vite + TailwindCSS)
- ✅ Dashboard (İstatistikler, KPI kartları)
- ✅ Sipariş İşleme Modu (16:9 tam ekran)
- ✅ Çoklu ürün desteği
- ✅ Gerçek zamanlı saat/tarih gösterimi
- ✅ Bildirim sesi ve toast mesajları
- ✅ Animasyonlu arkaplan
- ✅ Dark/Light tema
- ✅ Klavye kısayolları (Enter, Space, F)

#### Backend (Node.js + Express + Socket.io)
- ✅ Trendyol API entegrasyonu
- ✅ WebSocket real-time bildirimleri
- ✅ 30 saniye otomatik polling
- ✅ Webhook endpoint
- ✅ Barkod/QR etiket yazdırma (PrintNode)
- ✅ JSON file-based database
- ✅ İşlem logları
- ✅ JWT authentication
- ✅ CORS yapılandırması

---

## 🚀 HIZLI BAŞLATMA

### Seçenek 1: Otomatik Başlatma (ÖNERİLEN)

**Çift tıkla:**
```
START_ALL.bat
```

Bu dosya hem backend'i hem frontend'i otomatik başlatır!

### Seçenek 2: Manuel Başlatma

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

---

## 🌐 UYGULAMAYA ERİŞİM

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **WebSocket**: ws://localhost:3000

---

## 🧪 TEST ETME

### 1. Backend Sağlık Kontrolü
```
http://localhost:3000/
```

### 2. Test Siparişi Oluştur
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/webhook/trendyol/test" -Method POST
```

### 3. Siparişleri Görüntüle
```
http://localhost:3000/api/orders/local
```

### 4. Frontend'de Görüntüle
```
http://localhost:5173/order-processing
```

---

## ⚙️ TRENDYOL API AYARLARI

`backend/.env` dosyasını düzenle:

```env
SUPPLIER_ID=senin_satici_id_buraya
USERNAME=api_key_buraya
PASSWORD=api_secret_buraya
```

**Not:** API bilgileri olmadan sistem mock data ile çalışır.

---

## 🎮 KLAVYE KISAYOLLARI

| Tuş | Fonksiyon |
|-----|-----------|
| **Enter** / **Space** | Siparişi onayla ve etiket yazdır |
| **F** | Tam ekran aç/kapat |
| **ESC** | Tam ekrandan çık |

---

## 📡 API ENDPOINT'LERİ

### Orders
```
GET  /api/orders/pending         - Bekleyen siparişleri çek (Trendyol API)
GET  /api/orders/local           - Yerel siparişleri getir
GET  /api/orders/:id             - Tek sipariş detayı
POST /api/orders/:id/approve     - Siparişi onayla
GET  /api/orders/next            - Sıradaki siparişi getir
GET  /api/orders/stats           - İstatistikler
POST /api/orders/sync            - Manuel senkronizasyon
```

### Webhook
```
POST /webhook/trendyol           - Trendyol webhook listener
POST /webhook/trendyol/test      - Test webhook
GET  /webhook/logs               - Webhook logları
```

### WebSocket Events
```
order:new          - Yeni sipariş geldi
order:approved     - Sipariş onaylandı
orders:synced      - Siparişler senkronize edildi
```

---

## 🖨️ BARKOD YAZDRIMA AYARLARI

PrintNode kullanmak için `backend/.env`:

```env
PRINTNODE_API_KEY=your_printnode_api_key
PRINTER_ID=your_printer_id
```

**PrintNode olmadan:** PDF oluşturulur ama otomatik yazdırılmaz.

---

## 📊 ÖZELLİKLER

### Frontend
- 🎨 Modern, temiz UI/UX
- 🌓 Dark/Light tema desteği
- 📱 Responsive tasarım
- ⚡ Hızlı klavye workflow
- 🔔 Sesli bildirimler
- 🎬 Animasyonlu geçişler
- 📸 Büyük ürün görselleri (160x160px)
- 🎯 Focus mode (tam ekran)

### Backend
- 🔄 Otomatik sipariş senkronizasyonu
- 📡 Real-time WebSocket bildirimleri
- 🔗 Webhook desteği
- 🖨️ Otomatik etiket yazdırma
- 💾 Persistent storage (JSON)
- 📝 İşlem logları
- 🔐 JWT authentication
- 🏗️ Microservice yapısı (Amazon, N11 eklenebilir)

---

## 📁 PROJE YAPISI

```
trendyol-test/
├── backend/                    # Backend API
│   ├── src/
│   │   ├── app.js             # Ana Express app
│   │   ├── socket.js          # WebSocket yönetimi
│   │   ├── controllers/       # Business logic
│   │   ├── routes/            # API routes
│   │   ├── services/          # Trendyol, Print servisleri
│   │   ├── middleware/        # Auth middleware
│   │   └── db/                # JSON database
│   ├── .env                   # Ortam değişkenleri
│   └── package.json
│
├── src/                       # Frontend React App
│   ├── pages/
│   │   ├── Dashboard/         # Ana dashboard
│   │   ├── OrderProcessing/   # Sipariş işleme modu
│   │   └── OrderList/         # Sipariş listesi
│   ├── components/
│   │   ├── common/            # Ortak componentler
│   │   └── layout/            # Layout componentleri
│   ├── services/
│   │   └── api.js             # Backend API calls
│   ├── hooks/                 # Custom hooks
│   └── context/               # React context
│
├── START_ALL.bat              # Otomatik başlatma
├── start-backend.bat          # Sadece backend
└── BACKEND_READY.md           # Bu dosya
```

---

## 🔧 SORUN GİDERME

### Backend başlamıyor
```powershell
cd backend
npm install
npm run dev
```

### Port zaten kullanımda
`backend/.env` dosyasında PORT değiştir:
```env
PORT=3001
```

### Frontend backend'e bağlanamıyor
Backend'in çalıştığından emin ol:
```
http://localhost:3000/
```

### WebSocket bağlantısı yok
CORS ayarlarını kontrol et. Frontend URL'i `.env`'de doğru mu?

---

## 🚀 PRODUCTION

### Backend Production
```bash
npm install -g pm2
cd backend
pm2 start src/app.js --name trendyol-backend
pm2 logs trendyol-backend
```

### Frontend Production
```bash
npm run build
# dist/ klasörünü sunucuya yükle
```

---

## 📝 YAPILANLAR LİSTESİ

- [x] Frontend UI (Dashboard, OrderProcessing, OrderList)
- [x] 16:9 Tam ekran düzeni
- [x] Çoklu ürün desteği
- [x] Gerçek zamanlı saat
- [x] Bildirim sistemi
- [x] Animasyonlu arkaplan
- [x] Backend API
- [x] Trendyol entegrasyonu
- [x] WebSocket real-time
- [x] Webhook endpoint
- [x] Barkod yazdırma
- [x] Database sistemi
- [x] Auth middleware
- [x] Otomatik polling

---

## 📚 DÖKÜMANTASYON

- **Frontend**: `/README.md`
- **Backend**: `/backend/README.md`
- **Setup**: `/SETUP_COMPLETE.md`
- **Updates**: `/UPDATE_NOTES.md`

---

## 🎯 SONUÇ

**SİSTEM TAM OTOMATIK ÇALIŞIYOR!** 🎉

1. `START_ALL.bat` ile başlat
2. http://localhost:5173 adresine git
3. Test webhook ile sipariş oluştur
4. Enter tuşu ile hızlıca işle!

**İyi çalışmalar!** 🚀
