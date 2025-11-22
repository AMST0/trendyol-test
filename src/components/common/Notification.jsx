import { useEffect } from 'react';
import { Package, X } from 'lucide-react';

const Notification = ({ message, onClose, autoClose = true }) => {
  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  return (
    <div className="fixed top-6 right-6 z-50 notification-enter">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl border-2 border-primary/20 p-4 pr-12 min-w-[320px] max-w-md">
        <div className="flex items-start space-x-3">
          <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
            <Package className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
              🔔 Yeni Sipariş
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {message}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    </div>
  );
};

export default Notification;
