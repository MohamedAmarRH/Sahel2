import { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Star, 
  TrendingUp, 
  Clock,
  CheckCircle,
  Package,
  AlertCircle
} from 'lucide-react';
import { api } from '../services/api';
import type { Stats, Order, Review } from '../types';
import { formatDateTime, getStatusLabel, getStatusColor } from '../utils/format';

const Dashboard = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [recentReviews, setRecentReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      setError('');

      // Load stats
      const statsRes = await api.getStats();
      if (statsRes.success) {
        setStats(statsRes.data);
      }

      // Load recent orders
      const ordersRes = await api.getOrders();
      if (ordersRes.success) {
        setRecentOrders(ordersRes.data.slice(0, 5));
      }

      // Load recent reviews
      const reviewsRes = await api.getReviews();
      if (reviewsRes.success) {
        setRecentReviews(reviewsRes.data.slice(0, 5));
      }
    } catch (err) {
      setError('Erreur lors du chargement des données');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-danger-50 text-danger-700 rounded-lg">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
        <button 
          onClick={loadDashboardData}
          className="mt-2 text-sm underline"
        >
          Réessayer
        </button>
      </div>
    );
  }

  const statCards = [
    {
      name: 'Commandes totales',
      value: stats?.orders.total || 0,
      icon: ShoppingCart,
      color: 'bg-primary-500',
      trend: '+12%',
    },
    {
      name: 'En attente',
      value: stats?.orders.pending || 0,
      icon: Clock,
      color: 'bg-warning-500',
      trend: null,
    },
    {
      name: 'Confirmées',
      value: stats?.orders.confirmed || 0,
      icon: CheckCircle,
      color: 'bg-success-500',
      trend: null,
    },
    {
      name: 'Note moyenne',
      value: stats?.reviews.averageRating.toFixed(1) || '0.0',
      icon: Star,
      color: 'bg-amber-500',
      trend: `${stats?.reviews.total || 0} avis`,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  {stat.trend && (
                    <p className="text-sm text-success-600 mt-1 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {stat.trend}
                    </p>
                  )}
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent orders & reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent orders */}
        <div className="card">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Commandes récentes</h3>
            <a href="/orders" className="text-sm text-primary-600 hover:text-primary-700">
              Voir tout
            </a>
          </div>
          <div className="divide-y divide-gray-200">
            {recentOrders.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                Aucune commande pour le moment
              </div>
            ) : (
              recentOrders.map((order) => (
                <div key={order.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{order.nom}</p>
                      <p className="text-sm text-gray-500">{formatDateTime(order.created_at)}</p>
                    </div>
                    <div className="text-right">
                      <span className={`badge ${getStatusColor(order.status)}`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-1">{order.quantite}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent reviews */}
        <div className="card">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Avis récents</h3>
            <a href="/reviews" className="text-sm text-primary-600 hover:text-primary-700">
              Voir tout
            </a>
          </div>
          <div className="divide-y divide-gray-200">
            {recentReviews.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                Aucun avis pour le moment
              </div>
            ) : (
              recentReviews.map((review) => (
                <div key={review.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-700">
                          {review.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="font-medium text-gray-900">{review.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-sm font-medium">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="flex flex-wrap gap-3">
          <a 
            href="/orders" 
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors"
          >
            <Package className="w-4 h-4" />
            Gérer les commandes
          </a>
          <a 
            href="/reviews" 
            className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 transition-colors"
          >
            <Star className="w-4 h-4" />
            Voir les avis
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
