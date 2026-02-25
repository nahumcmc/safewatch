import { io, Socket } from 'socket.io-client';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';

/**
 * Socket.io connections for the dashboard.
 */
export function createSocket(namespace: string): Socket {
  const token = typeof window !== 'undefined'
    ? localStorage.getItem('dashboard_token')
    : null;

  return io(`${WS_URL}${namespace}`, {
    auth: { token },
    transports: ['websocket'],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: 10,
  });
}
