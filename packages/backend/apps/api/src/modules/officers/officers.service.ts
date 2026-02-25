import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '@safewatch/database';
import { UpdateLocationDto } from './dto/update-location.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

@Injectable()
export class OfficersService {
  private readonly logger = new Logger(OfficersService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Find online officers within a radius (GeoJSON FeatureCollection).
   * In production, uses PostGIS ST_DWithin for accurate geospatial queries.
   */
  async findNearby(lat: number, lng: number, radiusKm: number) {
    // Simple distance-based filtering (in production, use PostGIS ST_DWithin)
    const officers = await this.prisma.officer.findMany({
      where: {
        isOnline: true,
        currentLocationLat: { not: null },
        currentLocationLng: { not: null },
      },
      select: {
        id: true,
        badgeNumber: true,
        fullName: true,
        isOnline: true,
        currentLocationLat: true,
        currentLocationLng: true,
        lastSeen: true,
      },
    });

    // Filter by Haversine distance
    const nearbyOfficers = officers.filter((officer) => {
      if (officer.currentLocationLat === null || officer.currentLocationLng === null) return false;
      const distance = this.haversineDistance(
        lat, lng,
        officer.currentLocationLat,
        officer.currentLocationLng,
      );
      return distance <= radiusKm;
    });

    // Convert to GeoJSON FeatureCollection
    return {
      type: 'FeatureCollection',
      features: nearbyOfficers.map((officer) => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [officer.currentLocationLng, officer.currentLocationLat],
        },
        properties: {
          officerId: officer.id,
          badgeNumber: officer.badgeNumber,
          fullName: officer.fullName,
          isOnline: officer.isOnline,
          lastSeen: officer.lastSeen,
        },
      })),
    };
  }

  /**
   * Update officer's GPS position.
   */
  async updateLocation(officerId: string, dto: UpdateLocationDto) {
    const officer = await this.prisma.officer.update({
      where: { id: officerId },
      data: {
        currentLocationLat: dto.lat,
        currentLocationLng: dto.lng,
        lastSeen: new Date(),
      },
    });

    // TODO: Broadcast officer:position:update via WS Gateway

    return {
      id: officer.id,
      location: { lat: dto.lat, lng: dto.lng },
      lastSeen: officer.lastSeen,
    };
  }

  /**
   * Toggle officer online/offline status.
   */
  async updateStatus(officerId: string, dto: UpdateStatusDto) {
    const officer = await this.prisma.officer.update({
      where: { id: officerId },
      data: {
        isOnline: dto.isOnline,
        lastSeen: new Date(),
      },
    });

    this.logger.log(`Officer ${officerId} is now ${dto.isOnline ? 'ONLINE' : 'OFFLINE'}`);

    // TODO: Emit officer:online or officer:offline via WS Gateway

    return {
      id: officer.id,
      isOnline: officer.isOnline,
      lastSeen: officer.lastSeen,
    };
  }

  /**
   * Get pending incidents in the officer's dispatch queue.
   */
  async getIncidentQueue(officerId: string) {
    const incidents = await this.prisma.incident.findMany({
      where: {
        status: 'active',
        assignedOfficerId: null,
      },
      orderBy: [
        { level: 'desc' }, // Highest level first
        { createdAt: 'asc' }, // Oldest first
      ],
      include: {
        user: {
          select: { id: true, fullName: true },
        },
      },
    });

    return incidents;
  }

  /**
   * Accept a dispatch for an incident.
   */
  async acceptDispatch(officerId: string, incidentId: string) {
    const incident = await this.prisma.incident.findUnique({
      where: { id: incidentId },
    });

    if (!incident) {
      throw new NotFoundException('Incident not found');
    }

    if (incident.status !== 'active') {
      throw new BadRequestException('Incident is no longer active');
    }

    if (incident.assignedOfficerId) {
      throw new BadRequestException('Incident already assigned to another officer');
    }

    const updated = await this.prisma.incident.update({
      where: { id: incidentId },
      data: {
        assignedOfficerId: officerId,
        status: 'assigned',
      },
    });

    this.logger.log(`Officer ${officerId} accepted dispatch for incident ${incidentId}`);

    // TODO: Emit incident:accepted via WS Gateway
    // TODO: Initiate WebRTC signaling for VoIP

    return updated;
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
