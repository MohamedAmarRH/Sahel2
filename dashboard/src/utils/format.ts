import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

export const formatDate = (dateString?: string): string => {
  if (!dateString) return '-';
  try {
    return format(parseISO(dateString), 'dd MMMM yyyy', { locale: fr });
  } catch {
    return dateString;
  }
};

export const formatDateTime = (dateString?: string): string => {
  if (!dateString) return '-';
  try {
    return format(parseISO(dateString), 'dd/MM/yyyy à HH:mm', { locale: fr });
  } catch {
    return dateString;
  }
};

export const formatPhone = (phone?: string): string => {
  if (!phone) return '-';
  return phone;
};

export const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    pending: 'En attente',
    confirmed: 'Confirmée',
    delivered: 'Livrée',
    cancelled: 'Annulée',
  };
  return labels[status] || status;
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    pending: 'bg-warning-100 text-warning-700 border-warning-200',
    confirmed: 'bg-primary-100 text-primary-700 border-primary-200',
    delivered: 'bg-success-100 text-success-700 border-success-200',
    cancelled: 'bg-danger-100 text-danger-700 border-danger-200',
  };
  return colors[status] || 'bg-gray-100 text-gray-700';
};

export const getEventTypeLabel = (type?: string): string => {
  const labels: Record<string, string> = {
    mariage: 'Mariage',
    bapteme: 'Baptême',
    anniversaire: 'Anniversaire',
    fete: 'Fête',
    autre: 'Autre',
  };
  return labels[type || ''] || type || '-';
};
