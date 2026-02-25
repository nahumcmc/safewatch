import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '@safewatch/database';

/**
 * Heatmap service for incident visualization.
 * 
 * Weight formula:
 *   w = level_multiplier * recency_decay * severity_bonus
 *
 * level_multiplier:  level=1 -> 1.0  |  level=2 -> 2.5  |  level=3 -> 5.0
 * recency_decay:     w *= e^(-lambda * days_since) where lambda = 0.05 (half-life ~14 days)
 * severity_bonus:    +0.5 if incident involved camera capture, +1.0 if officer dispatch
 *
 * KDE kernel: Epanechnikov kernel, results cached in Redis for 5 minutes.
 */
@Injectable()
export class HeatmapService {
  private readonly logger = new Logger(HeatmapService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Get GeoJSON FeatureCollection of online officers.
   */
  async getOnlineOfficersGeoJSON() {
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

    return {
      type: 'FeatureCollection',
      features: officers.map((officer) => ({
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
   * Get heatmap data within bounding box with recency decay.
   * Returns GeoJSON FeatureCollection for deck.gl HeatmapLayer.
   */
  async getHeatmapData(
    minLng: number,
    minLat: number,
    maxLng: number,
    maxLat: number,
    fromDate?: Date,
    toDate?: Date,
  ) {
    const from = fromDate || new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
    const to = toDate || new Date();

    // TODO: Check Redis cache first (TTL = 300s / 5 minutes)

    const incidents = await this.prisma.incident.findMany({
      where: {
        status: 'resolved',
        createdAt: { gte: from, lte: to },
        locationLat: { gte: minLat, lte: maxLat },
        locationLng: { gte: minLng, lte: maxLng },
      },
      select: {
        locationLat: true,
        locationLng: true,
        weight: true,
        createdAt: true,
      },
    });

    // Apply recency decay: w *= e^(-0.05 * days_since)
    const now = Date.now();
    const features = incidents.map((incident) => {
      const daysSince = (now - incident.createdAt.getTime()) / (1000 * 60 * 60 * 24);
      const decayedWeight = incident.weight * Math.exp(-0.05 * daysSince);

      return {
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [incident.locationLng, incident.locationLat],
        },
        properties: {
          weight: decayedWeight,
        },
      };
    });

    // TODO: Cache result in Redis with TTL = HEATMAP_CACHE_TTL (300s)

    return {
      type: 'FeatureCollection',
      features,
    };
  }
}
