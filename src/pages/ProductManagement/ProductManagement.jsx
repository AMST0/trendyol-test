import { Package } from 'lucide-react';

const ProductManagement = () => {
  return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4 animate-fade-in">
      <div className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 p-6 rounded-2xl">
        <Package className="w-16 h-16 text-purple-600 dark:text-purple-400" />
      </div>
      <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
        Ürün Yönetimi
      </h2>
      <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
        Bu modül şu anda geliştirme aşamasında. Yakında ürün stoklarını ve bilgilerini buradan yönetebileceksiniz.
      </p>
      <div className="mt-6">
        <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
          🚀 Yakında...
        </span>
      </div>
    </div>
  );
};

export default ProductManagement;
