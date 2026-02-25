import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { WS_EVENTS } from '@safewatch/shared-types';
import { PresenceService } from '../services/presence.service';

/**
 * Officer Map Gateway — Real-time officer position updates.
 *
 * Officers send GPS pings every 3 seconds.
 * Server broadcasts position updates to connected users/dashboard clients.
 */
@WebSocketGateway({
  namespace: '/officers',
  cors: {
    origin: '*',
    credentials: true,
  },
})
export class OfficerMapGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(OfficerMapGateway.name);

  constructor(private readonly presenceService: PresenceService) {}

  handleConnection(client: Socket) {
    this.logger.log(`Client connected to officer map: ${client.id}`);
    // TODO: Validate JWT and determine if officer or user
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected from officer map: ${client.id}`);
    // Mark officer as offline if they were an officer
    this.presenceService.handleDisconnect(client.id);
  }

  /**
   * Handle officer GPS position update (every 3 seconds).
   */
  @SubscribeMessage(WS_EVENTS.OFFICER_POSITION)
  async handleOfficerPosition(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { lat: number; lng: number; heading?: number },
  ) {
    const officerId = await this.presenceService.getOfficerIdBySocket(client.id);
    if (!officerId) return;

    // Update position in Redis/DB
    await this.presenceService.updateOfficerPosition(officerId, payload.lat, payload.lng);

    // Broadcast to all connected clients
    this.server.emit(WS_EVENTS.OFFICER_POSITION_UPDATE, {
      officerId,
      lat: payload.lat,
      lng: payload.lng,
    });
  }

  /**
   * Broadcast that an officer came online.
   */
  broadcastOfficerOnline(officerId: string, location: { lat: number; lng: number }) {
    this.server.emit(WS_EVENTS.OFFICER_ONLINE, { officerId, location });
    this.logger.log(`Officer online: ${officerId}`);
  }

  /**
   * Broadcast that an officer went offline.
   */
  broadcastOfficerOffline(officerId: string) {
    this.server.emit(WS_EVENTS.OFFICER_OFFLINE, { officerId });
    this.logger.log(`Officer offline: ${officerId}`);
  }
}
