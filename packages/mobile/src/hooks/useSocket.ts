import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/store/authStore';
import Constants from 'expo-constants';

const WS_BASE_URL = Constants.expoConfig?.extra?.wsBaseUrl || 'http://localhost:3001';

/**
 * Socket.io hook for real-time events.
 * Handles auto-reconnection and JWT authentication.
 */
export function useSocket(namespace: string) {
  const socketRef = useRef<Socket | null>(null);
  const accessToken = useAuthStore((state) => state.accessToken);

  useEffect(() => {
    if (!accessToken) return;

    const socket = io(`${WS_BASE_URL}${namespace}`, {
      auth: { token: accessToken },
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 10,
    });

    socket.on('connect', () => {
      console.log(`Connected to ${namespace}`);
    });

    socket.on('disconnect', (reason) => {
      console.log(`Disconnected from ${namespace}: ${reason}`);
    });

    socket.on('connect_error', (error) => {
      console.error(`Connection error on ${namespace}:`, error.message);
    });

    socketRef.current = socket;

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [namespace, accessToken]);

  const emit = useCallback((event: string, data: unknown) => {
    socketRef.current?.emit(event, data);
  }, []);

  const on = useCallback((event: string, callback: (...args: unknown[]) => void) => {
    socketRef.current?.on(event, callback);
    return () => {
      socketRef.current?.off(event, callback);
    };
  }, []);

  return { socket: socketRef, emit, on };
}
