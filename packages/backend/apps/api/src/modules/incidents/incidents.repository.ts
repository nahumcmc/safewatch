import { Injectable } from '@nestjs/common';
import { PrismaService } from '@safewatch/database';

/**
 * Repository for raw PostGIS queries related to incidents.
 */
@Injectable()
export class IncidentsRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Find incidents within a bounding box using PostGIS.
   */
  async findWithinBBox(
    minLng: number,
    minLat: number,
    maxLng: number,
    maxLat: number,
    fromDate?: Date,
    toDate?: Date,
  ) {
    const from = fromDate || new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
    const to = toDate || new Date();

    return this.prisma.$queryRaw`
      SELECT
        id,
        level,
        status,
        location_lat AS lat,
        location_lng AS lng,
        weight,
        created_at
      FROM incidents
      WHERE
        created_at BETWEEN ${from} AND ${to}
        AND location_lat BETWEEN ${minLat} AND ${maxLat}
        AND location_lng BETWEEN ${minLng} AND ${maxLng}
      ORDER BY created_at DESC;
    `;
  }

  /**
   * Get heatmap data with recency decay applied.
   * w = weight * e^(-0.05 * days_since)
   */
  async getHeatmapData(
    minLng: number,
    minLat: number,
    maxLng: number,
    maxLat: number,
    fromDate?: Date,
    toDate?: Date,
  ): Promise<Array<{ lng: number; lat: number; w: number }>> {
    const from = fromDate || new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
    const to = toDate || new Date();

    return this.prisma.$queryRaw`
      SELECT
        location_lng AS lng,
        location_lat AS lat,
        weight * EXP(-0.05 * EXTRACT(EPOCH FROM (NOW() - created_at)) / 86400) AS w
      FROM incidents
      WHERE
        status = 'resolved'
        AND created_at BETWEEN ${from} AND ${to}
        AND location_lat BETWEEN ${minLat} AND ${maxLat}
        AND location_lng BETWEEN ${minLng} AND ${maxLng}
      ORDER BY w DESC;
    `;
  }

  /**
   * Count active incidents near a location (for rate limiting).
   */
  async countRecentByUser(
    userId: string,
    minutesWindow: number = 1,
  ): Promise<number> {
    const since = new Date(Date.now() - minutesWindow * 60 * 1000);

    const result = await this.prisma.incident.count({
      where: {
        userId,
        createdAt: { gte: since },
      },
    });

    return result;
  }
}
