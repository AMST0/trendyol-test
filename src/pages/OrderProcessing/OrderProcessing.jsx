import { useState, useEffect } from 'react';
import { Package, CheckCircle, AlertCircle, Maximize2, Minimize2, Clock } from 'lucide-react';
import { getPendingOrders, approveOrder, printLabel } from '../../services/api';
import { useKeyPress, useFullScreen, useClock, useNotificationSound } from '../../hooks/useKeyboard';
import Notification from '../../components/common/Notification';

const OrderProcessing = () => {
  const [orders, setOrders] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  const { isFullScreen, toggleFullScreen } = useFullScreen();
  const currentTime = useClock();
  const { playNotificationSound } = useNotificationSound();

  // Format time and date
  const formattedTime = currentTime.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const formattedDate = currentTime.toLocaleDateString('tr-TR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await getPendingOrders();
      setOrders(data);
    } catch (error) {
      setMessage({ type: 'error', text: 'Siparişler yüklenirken hata oluştu' });
    } finally {
      setLoading(false);
    }
  };

  const handleApproveOrder = async () => {
    if (orders.length === 0) return;

    const currentOrder = orders[currentIndex];
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await approveOrder(currentOrder.id);
      await printLabel(currentOrder.id);

      setMessage({
        type: 'success',
        text: `Sipariş #${currentOrder.id} onaylandı ve etiket yazdırıldı!`,
      });

      // Move to next order
      setTimeout(() => {
        if (currentIndex < orders.length - 1) {
          setCurrentIndex(currentIndex + 1);
          
          // Show notification for next order
          const nextOrder = orders[currentIndex + 1];
          const itemCount = nextOrder.items.length;
          setNotificationMessage(
            `Yeni Sipariş: ${nextOrder.customerName} - ${itemCount} ürün`
          );
          setShowNotification(true);
          playNotificationSound();
          
          setTimeout(() => setShowNotification(false), 4000);
        } else {
          setMessage({
            type: 'success',
            text: 'Tüm siparişler işlendi! 🎉',
          });
        }
        setMessage({ type: '', text: '' });
      }, 1500);
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'İşlem sırasında hata oluştu. Tekrar deneyin.',
      });
    } finally {
      setLoading(false);
    }
  };

  // Keyboard shortcuts
  useKeyPress('Enter', handleApproveOrder);
  useKeyPress(' ', handleApproveOrder);
  useKeyPress('f', toggleFullScreen);
  useKeyPress('F', toggleFullScreen);

  const currentOrder = orders[currentIndex];
  const progress = orders.length > 0 ? ((currentIndex + 1) / orders.length) * 100 : 0;

  if (loading && orders.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Siparişler yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            İşlenecek Sipariş Yok
          </h2>
          <p className="text-gray-500 dark:text-gray-400">Bekleyen sipariş bulunmamaktadır.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animated-bg min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating particles */}
      <div className="floating-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      {/* Notification */}
      {showNotification && (
        <Notification
          message={notificationMessage}
          onClose={() => setShowNotification(false)}
        />
      )}

      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Header with Clock (when fullscreen) */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Sipariş İşleme Modu
            </h1>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
              {currentIndex + 1} / {orders.length}
            </span>
          </div>

          {/* Clock Display (only in fullscreen) */}
          {isFullScreen && (
            <div className="flex items-center space-x-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm px-6 py-3 rounded-lg shadow-lg">
              <Clock className="w-5 h-5 text-primary" />
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formattedTime}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {formattedDate}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={toggleFullScreen}
            className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            title="Tam Ekran (F)"
          >
            {isFullScreen ? (
              <Minimize2 className="w-5 h-5" />
            ) : (
              <Maximize2 className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="relative w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-success transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600 dark:text-gray-400">
            <span>İlerleme</span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Order Card - 16:9 Layout */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Product Images - Takes 2/3 width */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center">
                <Package className="w-5 h-5 mr-2 text-primary" />
                Ürünler ({currentOrder.items.length})
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {currentOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 border-2 border-gray-200 dark:border-slate-600 hover:border-primary transition-colors"
                  >
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-full h-40 object-contain mb-3 rounded-lg bg-white"
                    />
                    <div className="space-y-1">
                      <p className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2">
                        {item.productName}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {item.variant}
                      </p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs font-medium text-primary">
                          SKU: {item.sku}
                        </span>
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-bold">
                          x{item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Order Details - Takes 1/3 width */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  Sipariş Detayları
                </h3>
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-primary/10 to-success/10 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Sipariş No</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      #{currentOrder.id}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Müşteri</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      {currentOrder.customerName}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Tarih</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {new Date(currentOrder.orderDate).toLocaleDateString('tr-TR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Kargo</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {currentOrder.cargoType}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Durum</p>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                      {currentOrder.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center space-y-4">
          {message.text && (
            <div
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium ${
                message.type === 'success'
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
              }`}
            >
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <AlertCircle className="w-5 h-5" />
              )}
              <span>{message.text}</span>
            </div>
          )}

          <button
            onClick={handleApproveOrder}
            disabled={loading}
            className="group relative px-12 py-5 bg-gradient-to-r from-primary to-success text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>İşleniyor...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <CheckCircle className="w-6 h-6" />
                <span>Onayla & Etiket Yazdır</span>
              </span>
            )}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Enter veya Space tuşu
            </div>
          </button>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            <kbd className="px-2 py-1 bg-gray-200 dark:bg-slate-700 rounded">F</kbd> Tam Ekran
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderProcessing;
