'use client';

import { useEffect, useRef } from 'react';

interface HeatmapViewProps {
  timeRange: '7d' | '30d' | '90d' | 'all';
}

/**
 * Heatmap View — deck.gl HeatmapLayer on MapLibre.
 *
 * Architecture:
 * - Base: MapLibre GL JS
 * - Overlay: deck.gl HeatmapLayer (WebGL)
 * - Data: GeoJSON points from /map/heatmap endpoint
 * - Weight: Precomputed w = level_multiplier * recency_decay * severity_bonus
 * - Color ramp: Green (#22C55E) → Yellow (#EAB308) → Red (#EF4444) → Critical (#7C3AED)
 * - Cache: Redis with 300s TTL
 */
export function HeatmapView({ timeRange }: HeatmapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // TODO: Initialize MapLibre + deck.gl HeatmapLayer
    // const map = new maplibregl.Map({ ... });
    // const deckOverlay = new MapboxOverlay({
    //   layers: [
    //     new HeatmapLayer({
    //       id: 'heatmap',
    //       data: heatmapData,
    //       getPosition: d => [d.lng, d.lat],
    //       getWeight: d => d.weight,
    //       radiusPixels: 60,
    //       intensity: 1.5,
    //       threshold: 0.05,
    //       colorRange: [
    //         [34, 197, 94],   // Green
    //         [234, 179, 8],   // Yellow
    //         [239, 68, 68],   // Red
    //         [124, 58, 237],  // Critical
    //       ],
    //     }),
    //   ],
    // });
    // map.addControl(deckOverlay);

    return () => {
      // Cleanup
    };
  }, [timeRange]);

  return (
    <div ref={containerRef} className="w-full h-full bg-surface flex items-center justify-center">
      <div className="text-center">
        <p className="text-xl font-bold text-slate-300">Incident Heat Map</p>
        <p className="text-sm text-slate-500 mt-2">
          deck.gl HeatmapLayer + KDE kernel density estimation
        </p>
        <p className="text-xs text-slate-600 mt-1">
          Time range: {timeRange}
        </p>
      </div>
    </div>
  );
}
