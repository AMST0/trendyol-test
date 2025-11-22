# 🎯 Backend Başlatma Adımları

## ✅ Kurulum Tamamlandı!

Backend sistemi tamamen hazır. Şu adımları izleyin:

### 1. Backend'i Başlatın

**Yeni bir PowerShell penceresi açın** ve şu komutları çalıştırın:

\`\`\`powershell
cd "c:\Users\atabe\OneDrive\Masaüstü\trendyol-test\backend"
npm run dev
\`\`\`

### 2. Test Edin

Backend **http://localhost:3000** adresinde çalışmaya başlayacak.

Tarayıcıda test edin:
\`\`\`
http://localhost:3000/
\`\`\`

### 3. Trendyol API Ayarlarını Yapın

\`.env\` dosyasını açın ve Trendyol bilgilerinizi girin:

\`\`\`env
SUPPLIER_ID=YOUR_SUPPLIER_ID
USERNAME=YOUR_API_KEY  
PASSWORD=YOUR_API_SECRET
\`\`\`

## 🧪 Test Endpoint'leri

### Health Check
\`\`\`bash
curl http://localhost:3000/
curl http://localhost:3000/api/orders/health/check
\`\`\`

### Test Webhook (Mock Sipariş Oluştur)
\`\`\`bash
curl -X POST http://localhost:3000/webhook/trendyol/test
\`\`\`

### Siparişleri Getir
\`\`\`bash
curl http://localhost:3000/api/orders/local
\`\`\`

### İstatistikler
\`\`\`bash
curl http://localhost:3000/api/orders/stats
\`\`\`

## 🔌 Frontend Entegrasyonu

Frontend'i backend'e bağlamak için \`src/services/api.js\` dosyasını güncelleyin:

\`\`\`javascript
const API_BASE_URL = 'http://localhost:3000/api';

// Real API calls
export const getPendingOrders = async () => {
  const response = await axios.get(\`\${API_BASE_URL}/orders/local\`);
  return response.data.data;
};

export const approveOrder = async (orderId) => {
  const response = await axios.post(\`\${API_BASE_URL}/orders/\${orderId}/approve\`);
  return response.data;
};
\`\`\`

## 🎨 WebSocket Bağlantısı

Frontend'de Socket.io bağlantısı:

\`\`\`javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

socket.on('order:new', (data) => {
  console.log('Yeni sipariş:', data);
  // Notification göster
});

socket.on('order:approved', (data) => {
  console.log('Sipariş onaylandı:', data);
});
\`\`\`

## 📋 Özellikler

✅ Trendyol API entegrasyonu
✅ WebSocket real-time bildirimleri
✅ 30 saniye otomatik polling
✅ Webhook endpoint
✅ Barkod/QR kod etiket yazdırma
✅ JSON file-based database
✅ İşlem logları
✅ İstatistikler

## 🚀 Production

Production için:

1. \`NODE_ENV=production\` yapın
2. HTTPS kullanın
3. JWT_SECRET'i değiştirin
4. Rate limiting ekleyin
5. PM2 ile çalıştırın:

\`\`\`bash
npm install -g pm2
pm2 start src/app.js --name trendyol-backend
\`\`\`

## ⚠️ Önemli Notlar

- Trendyol API bilgileri olmadan mock data ile çalışır
- PrintNode API key olmadan PDF oluşturulur ama yazdırılmaz
- Database \`backend/src/db/data.json\` dosyasında saklanır
- Her 30 saniyede otomatik sipariş kontrolü yapar

## 📞 API Documentation

Tüm endpoint'ler için: \`backend/README.md\`
