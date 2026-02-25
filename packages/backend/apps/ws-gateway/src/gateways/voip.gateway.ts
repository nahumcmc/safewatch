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
 * VoIP Gateway — WebRTC signaling for voice calls.
 *
 * Architecture:
 * - STUN: Google STUN servers (stun.l.google.com:19302) for ICE candidate gathering
 * - TURN: Self-hosted coturn on AWS EC2 for symmetric NAT relay
 * - Signaling: This WebSocket channel (offer/answer/ICE candidates)
 * - Fallback: Twilio Voice SDK REST call if WebRTC fails after 10s ICE timeout
 * - Recording: Optional server-side recording via Twilio Media Streams
 *
 * Flow:
 * 1. User initiates call -> sends voip:offer with SDP
 * 2. Server relays to target officer socket
 * 3. Officer responds with voip:answer
 * 4. Both sides exchange voip:ice candidates
 * 5. P2P audio stream established (DTLS-SRTP encrypted)
 */
@WebSocketGateway({
  namespace: '/voip',
  cors: {
    origin: '*',
    credentials: true,
  },
})
export class VoipGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(VoipGateway.name);

  // Map of active calls: incidentId -> { userSocketId, officerSocketId }
  private readonly activeCalls = new Map<string, { userSocket: string; officerSocket: string }>();

  handleConnection(client: Socket) {
    this.logger.log(`VoIP client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`VoIP client disconnected: ${client.id}`);
    // Clean up any active calls for this socket
    for (const [incidentId, call] of this.activeCalls.entries()) {
      if (call.userSocket === client.id || call.officerSocket === client.id) {
        const otherSocket = call.userSocket === client.id
          ? call.officerSocket
          : call.userSocket;
        this.server.to(otherSocket).emit(WS_EVENTS.VOIP_HANGUP, {});
        this.activeCalls.delete(incidentId);
      }
    }
  }

  /**
   * Relay WebRTC offer from user to officer.
   */
  @SubscribeMessage(WS_EVENTS.VOIP_OFFER)
  handleOffer(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { sdp: string; type: 'offer'; targetSocketId: string; incidentId: string },
  ) {
    this.logger.log(`VoIP offer from ${client.id} to ${payload.targetSocketId}`);

    // Store call mapping
    this.activeCalls.set(payload.incidentId, {
      userSocket: client.id,
      officerSocket: payload.targetSocketId,
    });

    // Relay offer to officer
    this.server.to(payload.targetSocketId).emit(WS_EVENTS.VOIP_OFFER, {
      sdp: payload.sdp,
      type: payload.type,
      fromSocketId: client.id,
      incidentId: payload.incidentId,
    });
  }

  /**
   * Relay WebRTC answer from officer to user.
   */
  @SubscribeMessage(WS_EVENTS.VOIP_ANSWER)
  handleAnswer(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { sdp: string; type: 'answer'; targetSocketId: string },
  ) {
    this.logger.log(`VoIP answer from ${client.id} to ${payload.targetSocketId}`);

    this.server.to(payload.targetSocketId).emit(WS_EVENTS.VOIP_ANSWER, {
      sdp: payload.sdp,
      type: payload.type,
      fromSocketId: client.id,
    });
  }

  /**
   * Relay ICE candidates between peers.
   */
  @SubscribeMessage(WS_EVENTS.VOIP_ICE)
  handleIceCandidate(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { candidate: unknown; targetSocketId: string },
  ) {
    this.server.to(payload.targetSocketId).emit(WS_EVENTS.VOIP_ICE, {
      candidate: payload.candidate,
      fromSocketId: client.id,
    });
  }

  /**
   * Handle hangup from either party.
   */
  @SubscribeMessage(WS_EVENTS.VOIP_HANGUP)
  handleHangup(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { incidentId: string },
  ) {
    this.logger.log(`VoIP hangup from ${client.id}`);

    const call = this.activeCalls.get(payload.incidentId);
    if (call) {
      const otherSocket = call.userSocket === client.id
        ? call.officerSocket
        : call.userSocket;
      this.server.to(otherSocket).emit(WS_EVENTS.VOIP_HANGUP, {});
      this.activeCalls.delete(payload.incidentId);
    }
  }
}
