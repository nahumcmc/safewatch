import { create } from 'zustand';
import { IncidentLevel } from '@safewatch/shared';
import { apiClient } from '@/services/apiClient';

interface ActiveIncident {
  id: string;
  level: IncidentLevel;
  status: string;
  latitude: number;
  longitude: number;
  createdAt: string;
  assignedOfficerId?: string;
}

interface IncidentState {
  activeIncident: ActiveIncident | null;
  incidentHistory: ActiveIncident[];
  isCreating: boolean;

  createIncident: (data: {
    level: IncidentLevel;
    latitude: number;
    longitude: number;
  }) => Promise<void>;
  resolveIncident: (incidentId: string) => Promise<void>;
  fetchHistory: (page?: number, limit?: number) => Promise<void>;
  setActiveIncident: (incident: ActiveIncident | null) => void;
}

export const useIncidentStore = create<IncidentState>((set) => ({
  activeIncident: null,
  incidentHistory: [],
  isCreating: false,

  createIncident: async (data) => {
    set({ isCreating: true });
    try {
      const response = await apiClient.post('/incidents', data);
      set({ activeIncident: response.data, isCreating: false });
    } catch (error) {
      set({ isCreating: false });
      throw error;
    }
  },

  resolveIncident: async (incidentId) => {
    await apiClient.patch(`/incidents/${incidentId}/resolve`);
    set({ activeIncident: null });
  },

  fetchHistory: async (page = 1, limit = 20) => {
    const response = await apiClient.get('/incidents', {
      params: { page, limit },
    });
    set({ incidentHistory: response.data.data });
  },

  setActiveIncident: (incident) => set({ activeIncident: incident }),
}));
