# 🚀 Trendyol Sipariş Yönetim Paneli

Modern ve performanslı bir sipariş yönetim arayüzü. Trendyol API'den gelen siparişleri hızlı bir şekilde işlemek için optimize edilmiş, klavye odaklı bir uygulama.

## ✨ Özellikler

### 📊 Dashboard
- Günlük sipariş istatistikleri
- Hazırlanan ve bekleyen sipariş sayıları
- Hedef/KPI göstergeleri
- Hızlı erişim linkleri

### 📦 Sipariş İşleme Modu (Focus Mode)
- **Tam ekran odaklanma modu** - Dikkat dağıtmayan sade tasarım
- **Progress bar** - İlerleme takibi
- **Klavye kısayolları** - Fare kullanmadan hızlı işlem
- **Otomatik barkod yazdırma** - Sipariş onayında otomatik tetikleme
- **Anlık geçiş** - Bir sipariş tamamlandığında otomatik sıradakine geçiş

### 📋 Sipariş Listesi
- Tablo görünümü ile tüm siparişler
- **Gelişmiş filtreleme**: Durum, tarih ve arama
- Renkli durum etiketleri (Bekliyor, Hazırlanıyor, Tamamlandı)
- Detaylı sipariş bilgileri

### ⚙️ Klavye Kısayolları

| Tuş | Fonksiyon |
|-----|-----------|
| `Enter` | Siparişi tamamla ve sıradakine geç |
| `Space` | Etiketi yeniden yazdır |
| `F` | Tam ekran modunu aç/kapat |

### 🎨 Tema
- **Light/Dark Mode** desteği
- Özel renk paleti:
  - Arka Plan: `#F9FBFC`
  - Vurgu Rengi: `#38BDF8` (mavi)
  - Destek Renk: `#22C55E` (yeşil)
- Inter & Poppins font ailesi

## 🛠️ Teknolojiler

- **React 18** - UI framework
- **Vite** - Build tool (rolldown-vite experimental)
- **TailwindCSS** - Utility-first CSS
- **React Router** - Routing
- **Axios** - HTTP client
- **Lucide React** - İkon seti

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v16+)
- npm veya yarn

### Adımlar

1. **Bağımlılıkları yükle:**
```bash
npm install
```

2. **Geliştirme sunucusunu başlat:**
```bash
npm run dev
```

3. **Tarayıcıda aç:**
```
http://localhost:5173
```

4. **Production build:**
```bash
npm run build
```

## 📌 API Entegrasyonu

Şu anda uygulama **mock veri** ile çalışmaktadır. Backend hazır olduğunda `src/services/api.js` dosyasındaki fonksiyonlar güncellenecektir.

### Mevcut API Fonksiyonları

```javascript
// Bekleyen siparişleri getir
getPendingOrders()

// Tüm siparişleri getir
getAllOrders()

// Siparişi onayla/hazırlandı olarak işaretle
approveOrder(orderId)

// Barkod etiketi yazdır
printLabel(orderId)

// Dashboard istatistiklerini getir
getStats()
```

## 🎯 Kullanım Senaryosu

1. **Dashboard'a gir** - Günlük istatistikleri gör
2. **"Sipariş İşleme"ye tıkla** - Focus moda geç
3. **`F` tuşuna bas** - Tam ekran aç
4. **Siparişi kontrol et** - Ürün görseli, adı, adedi
5. **`Enter` tuşuna bas** - Sipariş tamamla + barkod yazdır
6. **Otomatik geçiş** - Sonraki sipariş ekrana gelir
7. **Gerekirse `Space` tuşu** - Etiketi yeniden yazdır

## 🌟 Öne Çıkan Özellikler

- ✅ **Tamamen klavye odaklı** - Fare gerektirmeyen workflow
- ✅ **Performans odaklı** - Hızlı yükleme ve geçişler
- ✅ **Modern UI/UX** - Temiz ve profesyonel tasarım
- ✅ **Dark mode** - Göz yorgunluğunu azaltır
- ✅ **Masaüstü odaklı** - Sipariş işleme için optimize
- ✅ **Komponent bazlı** - Temiz ve sürdürülebilir kod yapısı

## 📝 Notlar

- Bu bir **e-ticaret sitesi değil**, sipariş hazırlama hızlandırma yazılımıdır
- Backend entegrasyonu için hazır API fonksiyon yapısı mevcut
- Klavye kısayolları input/textarea içindeyken devre dışı kalır

---

**Versiyon:** 1.0.0
**Son Güncelleme:** Ekim 2025

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
