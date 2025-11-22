import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, CheckCircle, Clock, Target, ArrowRight, TrendingUp } from 'lucide-react';
import { getStats } from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (error) {
      console.error('İstatistikler yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Bugün Gelen Siparişler',
      value: stats?.todayOrders || 0,
      icon: Package,
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      title: 'Hazırlanan Siparişler',
      value: stats?.preparedOrders || 0,
      icon: CheckCircle,
      color: 'from-success to-green-600',
      textColor: 'text-success',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      title: 'Bekleyen Siparişler',
      value: stats?.pendingOrders || 0,
      icon: Clock,
      color: 'from-orange-500 to-orange-600',
      textColor: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    },
  ];

  const quickLinks = [
    {
      title: 'Sipariş İşleme',
      description: 'Bekleyen siparişleri hızlıca hazırlayın',
      path: '/process',
      icon: Package,
      color: 'primary',
      buttonText: 'İşleme Başla',
    },
    {
      title: 'Ürün Yönetimi',
      description: 'Ürün stoklarını ve bilgilerini yönetin',
      path: '/products',
      icon: TrendingUp,
      color: 'purple',
      buttonText: 'Ürünleri Görüntüle',
      disabled: true,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Sipariş yönetim panelinize hoş geldiniz
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="card p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {card.title}
                  </p>
                  <p className={`mt-2 text-4xl font-bold ${card.textColor}`}>
                    {card.value}
                  </p>
                </div>
                <div className={`${card.bgColor} p-3 rounded-xl`}>
                  <Icon className={`w-8 h-8 ${card.textColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Bar - KPI */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Target className="w-6 h-6 text-primary" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Günlük Hedef
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Hedef: {stats?.targetOrders || 100} sipariş
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-primary">
              %{stats?.completionRate || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Tamamlandı</p>
          </div>
        </div>
        <div className="relative w-full h-4 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-success transition-all duration-500 rounded-full"
            style={{ width: `${stats?.completionRate || 0}%` }}
          >
            <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
          </div>
        </div>
        <div className="mt-2 flex justify-between text-xs text-gray-600 dark:text-gray-400">
          <span>{stats?.preparedOrders || 0} hazırlandı</span>
          <span>{stats?.targetOrders || 100} hedef</span>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">
          Hızlı İşlemler
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quickLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <div
                key={index}
                className={`card p-6 hover:shadow-xl transition-all duration-200 ${
                  link.disabled ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`bg-${link.color}-50 dark:bg-${link.color}-900/20 p-3 rounded-xl`}>
                    <Icon className={`w-8 h-8 text-${link.color}-600`} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {link.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {link.description}
                </p>
                {!link.disabled ? (
                  <Link
                    to={link.path}
                    className="inline-flex items-center space-x-2 text-primary hover:text-primary-dark font-medium transition-colors"
                  >
                    <span>{link.buttonText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <span className="text-gray-400 text-sm">Yakında...</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
