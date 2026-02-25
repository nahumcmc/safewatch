import { io, Socket } from 'socket.io-client';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

const WS_BASE_URL = Constants.expoConfig?.extra?.wsBaseUrl || 'http://localhost:3001';

/**
 * Singleton Socket.io service for managing WebSocket connections.
 * Maintains separate namespace connections for incidents, officers, VoIP, escorts.
 */
class SocketService {
  private sockets: Map<string, Socket> = new Map();

  /**
   * Connect to a namespace with JWT auth.
   */
  async connect(namespace: string): Promise<Socket> {
    if (this.sockets.has(namespace)) {
      return this.sockets.get(namespace)!;
    }

    const token = await SecureStore.getItemAsync('accessToken');

    const socket = io(`${WS_BASE_URL}${namespace}`, {
      auth: { token },
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 10,
    });

    this.sockets.set(namespace, socket);
    return socket;
  }

  /**
   * Disconnect from a specific namespace.
   */
  disconnect(namespace: string): void {
    const socket = this.sockets.get(namespace);
    if (socket) {
      socket.disconnect();
      this.sockets.delete(namespace);
    }
  }

  /**
   * Disconnect all sockets (on logout).
   */
  disconnectAll(): void {
    this.sockets.forEach((socket) => socket.disconnect());
    this.sockets.clear();
  }

  /**
   * Get an existing socket connection.
   */
  getSocket(namespace: string): Socket | undefined {
    return this.sockets.get(namespace);
  }
}

export const socketService = new SocketService();
