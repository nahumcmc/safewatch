import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { apiClient } from '@/services/apiClient';

interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  role: string;
  planId: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string, phone?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshTokens: () => Promise<void>;
  loadStoredAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password });
    const { user, accessToken, refreshToken } = response.data;

    await SecureStore.setItemAsync('accessToken', accessToken);
    await SecureStore.setItemAsync('refreshToken', refreshToken);

    set({ user, accessToken, refreshToken, isAuthenticated: true });
  },

  register: async (email, password, fullName, phone) => {
    const response = await apiClient.post('/auth/register', {
      email,
      password,
      fullName,
      phone,
    });
    const { user, accessToken, refreshToken } = response.data;

    await SecureStore.setItemAsync('accessToken', accessToken);
    await SecureStore.setItemAsync('refreshToken', refreshToken);

    set({ user, accessToken, refreshToken, isAuthenticated: true });
  },

  logout: async () => {
    const { refreshToken } = get();
    try {
      if (refreshToken) {
        await apiClient.post('/auth/logout', { refreshToken });
      }
    } catch {
      // Ignore logout errors
    }

    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');

    set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
  },

  refreshTokens: async () => {
    const { refreshToken } = get();
    if (!refreshToken) throw new Error('No refresh token');

    const response = await apiClient.post('/auth/refresh', { refreshToken });
    const { accessToken: newAccessToken, refreshToken: newRefreshToken } = response.data;

    await SecureStore.setItemAsync('accessToken', newAccessToken);
    await SecureStore.setItemAsync('refreshToken', newRefreshToken);

    set({ accessToken: newAccessToken, refreshToken: newRefreshToken });
  },

  loadStoredAuth: async () => {
    try {
      const accessToken = await SecureStore.getItemAsync('accessToken');
      const refreshToken = await SecureStore.getItemAsync('refreshToken');

      if (accessToken && refreshToken) {
        // Validate token by fetching user profile
        const response = await apiClient.get('/users/me', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        set({
          user: response.data,
          accessToken,
          refreshToken,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch {
      // Token expired — try refresh
      try {
        await get().refreshTokens();
        const { accessToken } = get();
        const response = await apiClient.get('/users/me', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        set({ user: response.data, isAuthenticated: true, isLoading: false });
      } catch {
        set({ isLoading: false });
      }
    }
  },
}));
