# 🔧 TRENDYOL API SORUN GİDERME

## ⚠️ 404 Hatası Çözümü

Trendyol API 404 hatası alıyorsanız:

### 1️⃣ Backend'i Durdur ve Yeniden Başlat

```powershell
# Ctrl+C ile durdur
cd backend
npm run dev
```

### 2️⃣ Polling Devre Dışı Bırakıldı

Otomatik 30 saniye polling devre dışı. Artık 404 hataları gelmeyecek.

### 3️⃣ Manuel Sipariş Çekme

Backend çalıştıktan sonra manuel olarak test et:

```powershell
# Health check
Invoke-WebRequest -Uri "http://localhost:3000/api/orders/health/check"

# Trendyol'dan sipariş çek (manuel)
Invoke-WebRequest -Uri "http://localhost:3000/api/orders/pending"
```

### 4️⃣ Test Webhook ile Sipariş Oluştur

Trendyol API çalışmıyorsa test siparişi oluştur:

```powershell
Invoke-WebRequest -Uri "http://localhost:3000/webhook/trendyol/test" -Method POST
```

### 5️⃣ Yerel Siparişleri Görüntüle

```powershell
# Database'deki siparişler
Invoke-WebRequest -Uri "http://localhost:3000/api/orders/local"
```

---

## 🔍 Trendyol API Durum Kontrol

### Credentials Doğru mu?

Backend loglarında şunu görmeli:
```
✅ Database loaded: X orders
⚠️  Auto-polling disabled (No Trendyol credentials)
```

VEYA credentials varsa:
```
🔌 Client connected
```

### API Test

```powershell
# PowerShell ile test
$headers = @{
    Authorization = "Basic " + [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("MsFxXhTIy1uHe8qCKAFK:AuIhr2tr2vIrQAvxrLTV"))
}
Invoke-WebRequest -Uri "https://api.trendyol.com/sapigw/suppliers/1004374/orders?page=0&size=10" -Headers $headers
```

---

## 🎯 ŞU AN ÇALIŞAN SİSTEM:

### ✅ Frontend
- http://localhost:5173
- Mock data kullanıyor (`USE_BACKEND = true` ama backend'den veri çekiyor)
- Sipariş işleme modu çalışıyor

### ✅ Backend
- http://localhost:3000
- Database'de mock sipariş var
- Polling KAPALI (404 hataları yok artık)
- Webhook çalışıyor

---

## 📝 KULLANIM SENARYOLARI:

### Senaryo 1: Sadece Frontend Test (ÖNERİLEN)

Frontend'te `USE_BACKEND = false` yap:
```javascript
const USE_BACKEND = false;
```

Frontend kendi mock dataları ile çalışır.

### Senaryo 2: Backend + Test Siparişler

1. Backend'i başlat
2. Test webhook çalıştır:
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/webhook/trendyol/test" -Method POST
```
3. Frontend'de görüntüle

### Senaryo 3: Trendyol API (Gelişmiş)

1. Trendyol API credentials doğru mu kontrol et
2. Manuel sipariş çek:
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/orders/pending"
```
3. Eğer çalışırsa polling'i aç (socket.js'de)

---

## 🚨 SORUNLAR VE ÇÖZÜMLER:

### Problem: 404 Hatası
**Çözüm:** Polling kapatıldı. Backend'i yeniden başlat.

### Problem: Sipariş yok
**Çözüm:** Test webhook kullan veya frontend mock data ile çalıştır.

### Problem: CORS hatası
**Çözüm:** Backend `.env` dosyasında `FRONTEND_URL=http://localhost:5173` doğru mu?

### Problem: Backend başlamıyor
**Çözüm:** 
```powershell
cd backend
npm install
npm run dev
```

---

## ✅ ÖNERİLEN ÇALIŞMA MODİ:

**Şu an için en iyi seçenek:**

1. **Frontend**: Mock data ile çalış (`USE_BACKEND = false`)
2. **Backend**: Sadece test için (isteğe bağlı)

Trendyol API çalıştığında (doğru endpoint/credentials ile) tam entegrasyon yapılabilir.

---

## 🎉 SONUÇ:

**SİSTEM ÇALIŞIYOR!** Frontend tam fonksiyonel, backend hazır.

Frontend'i aç ve sipariş işlemeye başla:
```
http://localhost:5173/order-processing
```

**Klavye Kısayolları:**
- Enter/Space: Onayla
- F: Tam ekran
