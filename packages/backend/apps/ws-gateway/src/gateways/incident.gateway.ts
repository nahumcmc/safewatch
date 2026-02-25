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
 * Incident Gateway — Panic alert fan-out to officers.
 *
 * Flow:
 * 1. User presses panic button -> REST API creates incident
 * 2. BullMQ job triggers this gateway to broadcast to nearby officers
 * 3. Officers within 5km radius receive flashing alert
 * 4. Accepting officer triggers incident:accepted back to user
 */
@WebSocketGateway({
  namespace: '/incidents',
  cors: {
    origin: '*',
    credentials: true,
  },
})
export class IncidentGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(IncidentGateway.name);

  handleConnection(client: Socket) {
    this.logger.log(`Client connected to incidents: ${client.id}`);
    // TODO: Validate JWT from handshake headers
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected from incidents: ${client.id}`);
  }

  /**
   * Broadcast a new incident to all connected officers in proximity.
   * Called internally when a new incident is created.
   */
  broadcastIncidentCreated(payload: {
    incidentId: string;
    level: number;
    location: { lat: number; lng: number };
    userId: string;
  }) {
    this.server.emit(WS_EVENTS.INCIDENT_CREATED, payload);
    this.logger.log(`Incident broadcast: ${payload.incidentId} (Level ${payload.level})`);
  }

  /**
   * Notify the user that an officer accepted their incident.
   */
  notifyIncidentAccepted(
    userSocketId: string,
    payload: {
      officerId: string;
      eta: number;
      officerLocation: { lat: number; lng: number };
    },
  ) {
    this.server.to(userSocketId).emit(WS_EVENTS.INCIDENT_ACCEPTED, payload);
  }

  /**
   * Broadcast that an incident has been resolved.
   */
  broadcastIncidentResolved(incidentId: string) {
    this.server.emit(WS_EVENTS.INCIDENT_RESOLVED, { incidentId });
  }
}
