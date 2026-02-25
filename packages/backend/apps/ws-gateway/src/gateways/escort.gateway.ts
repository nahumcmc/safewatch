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

/**
 * Escort Gateway — Escort request accept/reject events.
 */
@WebSocketGateway({
  namespace: '/escorts',
  cors: {
    origin: '*',
    credentials: true,
  },
})
export class EscortGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(EscortGateway.name);

  handleConnection(client: Socket) {
    this.logger.log(`Client connected to escorts: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected from escorts: ${client.id}`);
  }

  /**
   * Broadcast new escort request to nearby officers.
   */
  broadcastEscortRequested(payload: {
    escortId: string;
    userId: string;
    origin: { lat: number; lng: number };
  }) {
    this.server.emit(WS_EVENTS.ESCORT_REQUESTED, payload);
    this.logger.log(`Escort request broadcast: ${payload.escortId}`);
  }

  /**
   * Notify user that an officer accepted their escort request.
   */
  notifyEscortAccepted(
    userSocketId: string,
    payload: { officerId: string; eta: number },
  ) {
    this.server.to(userSocketId).emit(WS_EVENTS.ESCORT_ACCEPTED, payload);
  }
}
