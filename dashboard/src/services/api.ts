// API URL - Backend Railway
const API_URL = 'https://sahel-production.up.railway.app';

import type { Order, Review, Stats } from '../types';

class ApiService {
  private async fetch(endpoint: string, options: RequestInit = {}) {
    const url = `${API_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Erreur serveur' }));
        throw new Error(error.message || 'Une erreur est survenue');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // ==================== STATS ====================
  async getStats(): Promise<{ success: boolean; data: Stats }> {
    return this.fetch('/api/stats');
  }

  // ==================== ORDERS ====================
  async getOrders(): Promise<{ success: boolean; data: Order[] }> {
    return this.fetch('/api/orders');
  }

  async getOrder(id: string): Promise<{ success: boolean; data: Order }> {
    return this.fetch(`/api/orders/${id}`);
  }

  async updateOrderStatus(id: string, status: string): Promise<{ success: boolean; data: Order }> {
    return this.fetch(`/api/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async deleteOrder(id: string): Promise<{ success: boolean; message: string }> {
    return this.fetch(`/api/orders/${id}`, {
      method: 'DELETE',
    });
  }

  // ==================== REVIEWS ====================
  async getReviews(): Promise<{ success: boolean; data: Review[]; meta: { total: number; averageRating: number } }> {
    return this.fetch('/api/reviews');
  }

  async deleteReview(id: string): Promise<{ success: boolean; message: string }> {
    return this.fetch(`/api/reviews/${id}`, {
      method: 'DELETE',
    });
  }

  // ==================== HEALTH ====================
  async healthCheck(): Promise<{ success: boolean; message: string }> {
    return this.fetch('/api/health');
  }
}

export const api = new ApiService();
