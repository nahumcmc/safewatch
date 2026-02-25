import { create } from 'zustand';
import { apiClient } from '@/services/apiClient';

interface BillingState {
  currentPlan: string;
  subscription: unknown | null;
  isLoading: boolean;

  fetchSubscription: () => Promise<void>;
  subscribe: (planId: string, interval: 'monthly' | 'yearly') => Promise<string>;
  openPortal: () => Promise<string>;
}

export const useBillingStore = create<BillingState>((set) => ({
  currentPlan: 'free',
  subscription: null,
  isLoading: false,

  fetchSubscription: async () => {
    set({ isLoading: true });
    try {
      const response = await apiClient.get('/billing/subscription');
      set({
        currentPlan: response.data.planId || 'free',
        subscription: response.data,
        isLoading: false,
      });
    } catch {
      set({ isLoading: false });
    }
  },

  subscribe: async (planId, interval) => {
    const response = await apiClient.post('/billing/subscribe', {
      planId,
      interval,
    });
    return response.data.checkoutUrl;
  },

  openPortal: async () => {
    const response = await apiClient.get('/billing/portal');
    return response.data.portalUrl;
  },
}));
