import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '@safewatch/database';

/**
 * Presence Service — Redis-backed officer online status tracking.
 *
 * In production, this would use Redis for:
 * - Socket ID <-> Officer ID mapping
 * - Officer presence (online/offline)
 * - Last known position
 *
 * For now, uses in-memory maps.
 */
@Injectable()
export class PresenceService {
  private readonly logger = new Logger(PresenceService.name);

  // In-memory maps (replace with Redis in production)
  private readonly socketToOfficer = new Map<string, string>();
  private readonly officerToSocket = new Map<string, string>();

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Register an officer's socket connection.
   */
  async registerOfficer(socketId: string, officerId: string): Promise<void> {
    this.socketToOfficer.set(socketId, officerId);
    this.officerToSocket.set(officerId, socketId);

    await this.prisma.officer.update({
      where: { id: officerId },
      data: { isOnline: true, lastSeen: new Date() },
    });

    this.logger.log(`Officer ${officerId} registered with socket ${socketId}`);
  }

  /**
   * Handle socket disconnection — mark officer offline.
   */
  async handleDisconnect(socketId: string): Promise<void> {
    const officerId = this.socketToOfficer.get(socketId);
    if (!officerId) return;

    this.socketToOfficer.delete(socketId);
    this.officerToSocket.delete(officerId);

    await this.prisma.officer.update({
      where: { id: officerId },
      data: { isOnline: false, lastSeen: new Date() },
    });

    this.logger.log(`Officer ${officerId} disconnected`);
  }

  /**
   * Get officer ID by socket ID.
   */
  async getOfficerIdBySocket(socketId: string): Promise<string | undefined> {
    return this.socketToOfficer.get(socketId);
  }

  /**
   * Get socket ID by officer ID.
   */
  getSocketIdByOfficer(officerId: string): string | undefined {
    return this.officerToSocket.get(officerId);
  }

  /**
   * Update officer's GPS position.
   */
  async updateOfficerPosition(
    officerId: string,
    lat: number,
    lng: number,
  ): Promise<void> {
    await this.prisma.officer.update({
      where: { id: officerId },
      data: {
        currentLocationLat: lat,
        currentLocationLng: lng,
        lastSeen: new Date(),
      },
    });
  }

  /**
   * Check if an officer is online.
   */
  isOfficerOnline(officerId: string): boolean {
    return this.officerToSocket.has(officerId);
  }
}
