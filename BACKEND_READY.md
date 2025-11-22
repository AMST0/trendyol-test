# 🚀 BACKEND TAM HAZIR!

## ✅ Kurulum Tamamlandı

Backend sistemi şu özelliklerle hazır:

### 📦 Yapılanlar:
- ✅ Express.js server
- ✅ WebSocket (Socket.io) real-time bildirimleri
- ✅ Trendyol API entegrasyonu
- ✅ PrintNode barkod yazdırma
- ✅ JSON file-based database
- ✅ Webhook endpoint
- ✅ 30 sn otomatik polling
- ✅ JWT authentication
- ✅ CORS yapılandırması

## 🎯 ŞİMDİ YAPILACAKLAR:

### 1. Backend'i Başlat

**Yeni PowerShell penceresi açın:**

```powershell
cd "c:\Users\atabe\OneDrive\Masaüstü\trendyol-test\backend"
npm run dev
```

Server **http://localhost:3000** adresinde çalışacak!

### 2. Test Et

Tarayıcıda aç:
```
http://localhost:3000
```

Şunu göreceksin:
```json
{
  "success": true,
  "message": "Trendyol Order Management Backend",
  "version": "1.0.0"
}
```

### 3. Test Webhook ile Mock Sipariş Oluştur

Yeni terminalde:
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/webhook/trendyol/test" -Method POST
```

### 4. Frontend'i Backend'e Bağla

Frontend zaten mock data ile çalışıyor. Backend'le gerçek veri kullanmak için:

`src/services/api.js` dosyasını backend'e bağladık (USE_BACKEND flag'i ile).

## 📡 Önemli Endpoint'ler:

```
GET  http://localhost:3000/                        - Health check
GET  http://localhost:3000/api/orders/local        - Siparişleri getir
POST http://localhost:3000/api/orders/:id/approve  - Siparişi onayla
GET  http://localhost:3000/api/orders/stats        - İstatistikler
POST http://localhost:3000/webhook/trendyol/test   - Test siparişi oluştur
GET  http://localhost:3000/api/orders/health/check - Servis sağlık kontrolü
```

## 🔌 WebSocket Test

Console'da dene:
```javascript
const socket = io('http://localhost:3000');
socket.on('order:new', (data) => console.log('Yeni sipariş:', data));
socket.emit('orders:subscribe');
```

## 📝 Trendyol API Ayarları

`.env` dosyasını düzenle:
```env
SUPPLIER_ID=senin_satici_id
USERNAME=api_key
PASSWORD=api_secret
```

## 🎨 Frontend Değişiklikleri

Frontend otomatik olarak backend'e bağlanacak. Eğer backend çalışmazsa mock data kullanır.

## 🐛 Sorun Giderme

**Backend başlamıyorsa:**
```powershell
cd backend
npm install
npm run dev
```

**Port zaten kullanılıyorsa:**
`.env` dosyasında PORT'u değiştir:
```env
PORT=3001
```

## 🎯 SONUÇ:

1. **Backend**: `cd backend && npm run dev` (Port 3000)
2. **Frontend**: Zaten çalışıyor (Port 5173)
3. **Test**: http://localhost:3000
4. **Frontend**: http://localhost:5173

Her iki sunucu da çalışınca sistem TAM OTOMATIK çalışacak! 🚀
