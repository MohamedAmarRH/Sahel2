import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Phone, 
  MapPin, 
  Calendar, 
  Package, 
  MessageSquare, 
  User,
  CheckCircle,
  Truck,
  XCircle,
  Clock,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { api } from '../services/api';
import type { Order } from '../types';
import { formatDate, formatDateTime, getStatusLabel, getStatusColor, getEventTypeLabel } from '../utils/format';

const OrderDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (id) {
      loadOrder(id);
    }
  }, [id]);

  const loadOrder = async (orderId: string) => {
    try {
      setIsLoading(true);
      setError('');
      const response = await api.getOrder(orderId);
      if (response.success) {
        setOrder(response.data);
      }
    } catch (err) {
      setError('Erreur lors du chargement de la commande');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (newStatus: string) => {
    if (!id || !order) return;
    
    try {
      setIsUpdating(true);
      const response = await api.updateOrderStatus(id, newStatus);
      if (response.success) {
        setOrder(response.data);
      }
    } catch (err) {
      alert('Erreur lors de la mise à jour du statut');
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  const statusActions = [
    { 
      status: 'confirmed', 
      label: 'Confirmer', 
      icon: CheckCircle, 
      color: 'bg-success-500 hover:bg-success-600',
      description: 'Marquer comme confirmée'
    },
    { 
      status: 'delivered', 
      label: 'Marquer livrée', 
      icon: Truck, 
      color: 'bg-primary-500 hover:bg-primary-600',
      description: 'Marquer comme livrée'
    },
    { 
      status: 'cancelled', 
      label: 'Annuler', 
      icon: XCircle, 
      color: 'bg-danger-500 hover:bg-danger-600',
      description: 'Annuler la commande'
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="p-4 bg-danger-50 text-danger-700 rounded-lg">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          {error || 'Commande non trouvée'}
        </div>
        <button 
          onClick={() => navigate('/orders')}
          className="mt-4 flex items-center gap-2 text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux commandes
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <button
        onClick={() => navigate('/orders')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Retour aux commandes
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Commande #{order.id?.slice(0, 8)}</h1>
          <p className="text-gray-500">Créée le {formatDateTime(order.created_at)}</p>
        </div>
        <span className={`badge ${getStatusColor(order.status)} text-sm px-3 py-1`}>
          {getStatusLabel(order.status)}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Client info */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-primary-500" />
            Informations client
          </h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Nom</p>
              <p className="font-medium text-gray-900">{order.nom}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Téléphone</p>
              <a 
                href={`tel:${order.telephone}`}
                className="font-medium text-primary-600 hover:text-primary-700 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                {order.telephone}
              </a>
            </div>
            {order.adresse && (
              <div>
                <p className="text-sm text-gray-500">Adresse</p>
                <p className="font-medium text-gray-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {order.adresse}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Order details */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-primary-500" />
            Détails de la commande
          </h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Type d'événement</p>
              <p className="font-medium text-gray-900">{getEventTypeLabel(order.type_evenement)}</p>
            </div>
            {order.date_evenement && (
              <div>
                <p className="text-sm text-gray-500">Date de l'événement</p>
                <p className="font-medium text-gray-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {formatDate(order.date_evenement)}
                </p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-500">Quantité</p>
              <p className="font-medium text-gray-900">{order.quantite}</p>
            </div>
          </div>
        </div>

        {/* Status actions */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary-500" />
            Actions
          </h2>
          <div className="space-y-3">
            {statusActions
              .filter(action => action.status !== order.status)
              .map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.status}
                    onClick={() => updateStatus(action.status)}
                    disabled={isUpdating}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-white rounded-lg transition-colors ${action.color} disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <Icon className="w-5 h-5" />
                    <div className="text-left">
                      <p className="font-medium">{action.label}</p>
                      <p className="text-xs opacity-80">{action.description}</p>
                    </div>
                  </button>
                );
              })}
          </div>
          {isUpdating && (
            <div className="mt-4 flex items-center justify-center gap-2 text-gray-500">
              <RefreshCw className="w-4 h-4 animate-spin" />
              Mise à jour...
            </div>
          )}
        </div>
      </div>

      {/* Message */}
      {order.message && (
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary-500" />
            Message du client
          </h2>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700 whitespace-pre-wrap">{order.message}</p>
          </div>
        </div>
      )}

      {/* Timeline */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Historique</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
              <Clock className="w-4 h-4 text-primary-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Commande créée</p>
              <p className="text-sm text-gray-500">{formatDateTime(order.created_at)}</p>
            </div>
          </div>
          {order.updated_at && order.updated_at !== order.created_at && (
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-success-100 flex items-center justify-center flex-shrink-0">
                <RefreshCw className="w-4 h-4 text-success-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Dernière mise à jour</p>
                <p className="text-sm text-gray-500">{formatDateTime(order.updated_at)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
