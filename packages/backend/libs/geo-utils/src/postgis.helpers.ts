import { Injectable } from '@nestjs/common';
import { PrismaService } from '@safewatch/database';

@Injectable()
export class PostgisHelpers {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Find officers within a given radius (ST_DWithin) from a point.
   * Uses PostGIS GEOGRAPHY type for accurate distance calculation.
   */
  async findOfficersWithinRadius(
    lat: number,
    lng: number,
    radiusKm: number = 5,
  ): Promise<Array<{ id: string; distance_km: number }>> {
    const radiusMeters = radiusKm * 1000;
    return this.prisma.$queryRaw`
      SELECT
        id,
        ST_Distance(
          current_location,
          ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography
        ) / 1000.0 AS distance_km
      FROM officers
      WHERE is_online = true
        AND current_location IS NOT NULL
        AND ST_DWithin(
          current_location,
          ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography,
          ${radiusMeters}
        )
      ORDER BY distance_km ASC;
    `;
  }

  /**
   * Convert a lat/lng pair to a PostGIS GEOGRAPHY point for INSERT.
   */
  toGeographyPoint(lat: number, lng: number): string {
    return `ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography`;
  }

  /**
   * Get heatmap data within a bounding box with time filter.
   * Applies recency decay: w *= e^(-lambda * days_since)
   */
  async getHeatmapPoints(
    minLng: number,
    minLat: number,
    maxLng: number,
    maxLat: number,
    fromDate?: Date,
    toDate?: Date,
  ): Promise<Array<{ lng: number; lat: number; w: number }>> {
    const from = fromDate || new Date(Date.now() - 90 * 24 * 60 * 60 * 1000); // default 90 days
    const to = toDate || new Date();

    return this.prisma.$queryRaw`
      SELECT
        ST_X(ST_Centroid(location::geometry)) AS lng,
        ST_Y(ST_Centroid(location::geometry)) AS lat,
        weight * EXP(-0.05 * EXTRACT(EPOCH FROM (NOW() - created_at)) / 86400) AS w
      FROM incidents
      WHERE
        status = 'resolved'
        AND created_at BETWEEN ${from} AND ${to}
        AND ST_Within(
          location::geometry,
          ST_MakeEnvelope(${minLng}, ${minLat}, ${maxLng}, ${maxLat}, 4326)
        )
      ORDER BY w DESC;
    `;
  }
}
