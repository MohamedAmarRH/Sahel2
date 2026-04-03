export interface Order {
  id: string;
  nom: string;
  telephone: string;
  type_evenement?: string;
  date_evenement?: string;
  quantite: string;
  adresse?: string;
  message?: string;
  produits?: string[];
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  created_at: string;
  updated_at?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  likes: number;
  created_at: string;
}

export interface Stats {
  orders: {
    total: number;
    pending: number;
    confirmed: number;
    delivered: number;
  };
  reviews: {
    total: number;
    averageRating: number;
  };
}

export interface ContactMessage {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  message: string;
  created_at: string;
}
