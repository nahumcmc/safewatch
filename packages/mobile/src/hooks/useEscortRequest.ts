import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/services/apiClient';
import { useLocationService } from '@/hooks/useLocation';

interface EscortQuota {
  plan: string;
  used: number;
  limit: number | null;
}

interface EscortHistoryItem {
  id: string;
  status: string;
  createdAt: string;
  officer?: {
    fullName: string;
    badgeNumber: string;
  };
}

export function useEscortRequest() {
  const [quota, setQuota] = useState<EscortQuota | null>(null);
  const [history, setHistory] = useState<EscortHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { getCurrentLocation } = useLocationService();

  useEffect(() => {
    fetchQuota();
    fetchHistory();
  }, []);

  const fetchQuota = async () => {
    try {
      const response = await apiClient.get('/escorts/quota');
      setQuota(response.data);
    } catch (error) {
      console.error('Failed to fetch escort quota:', error);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await apiClient.get('/escorts/history');
      setHistory(response.data.data);
    } catch (error) {
      console.error('Failed to fetch escort history:', error);
    }
  };

  const requestEscort = useCallback(async () => {
    setIsLoading(true);
    try {
      const location = await getCurrentLocation();
      if (!location) throw new Error('Location unavailable');

      await apiClient.post('/escorts', {
        originLat: location.coords.latitude,
        originLng: location.coords.longitude,
      });

      await fetchQuota();
    } finally {
      setIsLoading(false);
    }
  }, [getCurrentLocation]);

  return {
    quota,
    history,
    isLoading,
    requestEscort,
    refreshQuota: fetchQuota,
  };
}
