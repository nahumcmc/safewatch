import { Injectable } from '@nestjs/common';

/**
 * Heatmap Weight Model
 *
 * Weight formula:
 *   w = level_multiplier * recency_decay * severity_bonus
 *
 * level_multiplier:  level=1 -> 1.0  |  level=2 -> 2.5  |  level=3 -> 5.0
 * recency_decay:     w *= e^(-lambda * days_since) where lambda = 0.05 (half-life ~14 days)
 * severity_bonus:    +0.5 if incident involved camera capture
 *                    +1.0 if incident required officer dispatch
 *
 * KDE kernel: Epanechnikov kernel applied server-side
 */
@Injectable()
export class HeatmapKernel {
  private readonly LAMBDA = 0.05;

  private readonly LEVEL_MULTIPLIERS: Record<number, number> = {
    1: 1.0,
    2: 2.5,
    3: 5.0,
  };

  /**
   * Compute the heatmap weight for an incident at insertion time.
   */
  computeWeight(
    level: number,
    hasCameraCapture: boolean,
    hasOfficerDispatch: boolean,
  ): number {
    const levelMultiplier = this.LEVEL_MULTIPLIERS[level] || 1.0;
    let weight = levelMultiplier;

    // Severity bonuses
    if (hasCameraCapture) {
      weight += 0.5;
    }
    if (hasOfficerDispatch) {
      weight += 1.0;
    }

    return weight;
  }

  /**
   * Apply recency decay to a weight based on days since incident.
   */
  applyRecencyDecay(weight: number, daysSince: number): number {
    return weight * Math.exp(-this.LAMBDA * daysSince);
  }

  /**
   * Epanechnikov kernel function for KDE.
   * K(u) = 3/4 * (1 - u^2) for |u| <= 1, 0 otherwise
   * where u = distance / bandwidth
   */
  epanechnikovKernel(distance: number, bandwidth: number): number {
    const u = distance / bandwidth;
    if (Math.abs(u) > 1) return 0;
    return (3 / 4) * (1 - u * u);
  }

  /**
   * Compute KDE density at a point given a set of incident points.
   */
  computeKdeDensity(
    queryLat: number,
    queryLng: number,
    points: Array<{ lat: number; lng: number; weight: number }>,
    bandwidth: number,
  ): number {
    let density = 0;

    for (const point of points) {
      const distance = this.haversineDistance(
        queryLat,
        queryLng,
        point.lat,
        point.lng,
      );
      const kernelValue = this.epanechnikovKernel(distance, bandwidth);
      density += point.weight * kernelValue;
    }

    return density / (points.length * bandwidth);
  }

  /**
   * Haversine distance between two points in kilometers.
   */
  private haversineDistance(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number,
  ): number {
    const R = 6371; // Earth radius in km
    const dLat = this.toRadians(lat2 - lat1);
    const dLng = this.toRadians(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) *
        Math.cos(this.toRadians(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }
}
