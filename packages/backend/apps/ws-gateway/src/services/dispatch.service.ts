import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '@safewatch/database';
import { PresenceService } from './presence.service';

/**
 * Dispatch Service — Find nearest officers by geolocation.
 *
 * Uses Haversine formula for distance calculation.
 * In production, uses PostGIS ST_DWithin for efficient spatial queries.
 */
@Injectable()
export class DispatchService {
  private readonly logger = new Logger(DispatchService.name);
  private readonly DEFAULT_RADIUS_KM = 5;

  constructor(
    private readonly prisma: PrismaService,
    private readonly presenceService: PresenceService,
  ) {}

  /**
   * Find online officers within radius of a given point.
   * Returns officers sorted by distance (nearest first).
   */
  async findNearbyOfficers(
    lat: number,
    lng: number,
    radiusKm: number = this.DEFAULT_RADIUS_KM,
  ): Promise<Array<{ officerId: string; socketId: string; distanceKm: number }>> {
    const officers = await this.prisma.officer.findMany({
      where: {
        isOnline: true,
        currentLocationLat: { not: null },
        currentLocationLng: { not: null },
      },
      select: {
        id: true,
        currentLocationLat: true,
        currentLocationLng: true,
      },
    });

    const nearbyOfficers = officers
      .map((officer) => {
        const distance = this.haversineDistance(
          lat, lng,
          officer.currentLocationLat!,
          officer.currentLocationLng!,
        );
        const socketId = this.presenceService.getSocketIdByOfficer(officer.id);
        return {
          officerId: officer.id,
          socketId: socketId || '',
          distanceKm: distance,
        };
      })
      .filter((o) => o.distanceKm <= radiusKm && o.socketId !== '')
      .sort((a, b) => a.distanceKm - b.distanceKm);

    this.logger.log(
      `Found ${nearbyOfficers.length} officers within ${radiusKm}km of [${lat}, ${lng}]`,
    );

    return nearbyOfficers;
  }

  /**
   * Dispatch algorithm based on incident level:
   * - Level 1 (Green): Nearest officer only
   * - Level 2 (Yellow): Nearest + backup officer
   * - Level 3 (Red): ALL nearby officers + emergency escalation
   */
  async dispatchForIncident(
    incidentId: string,
    level: number,
    lat: number,
    lng: number,
  ): Promise<string[]> {
    const nearbyOfficers = await this.findNearbyOfficers(lat, lng);

    let officerSocketIds: string[];

    switch (level) {
      case 1: // Green — nearest officer
        officerSocketIds = nearbyOfficers.slice(0, 1).map((o) => o.socketId);
        break;
      case 2: // Yellow — nearest + backup
        officerSocketIds = nearbyOfficers.slice(0, 2).map((o) => o.socketId);
        break;
      case 3: // Red — ALL nearby officers
        officerSocketIds = nearbyOfficers.map((o) => o.socketId);
        break;
      default:
        officerSocketIds = nearbyOfficers.slice(0, 1).map((o) => o.socketId);
    }

    this.logger.log(
      `Dispatching Level ${level} incident ${incidentId} to ${officerSocketIds.length} officers`,
    );

    return officerSocketIds;
  }

  // ── Helpers ──────────────────────────────────────────────────

  private haversineDistance(
    lat1: number, lng1: number,
    lat2: number, lng2: number,
  ): number {
    const R = 6371;
    const dLat = this.toRad(lat2 - lat1);
    const dLng = this.toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  private toRad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}
