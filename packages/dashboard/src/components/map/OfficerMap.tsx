'use client';

import { useEffect, useRef } from 'react';

/**
 * Officer Map — MapLibre GL JS with real-time officer position markers.
 *
 * In production:
 * - Uses maplibre-gl for base map rendering
 * - Officers displayed as GeoJSON FeatureCollection source
 * - Positions updated every 3 seconds via WebSocket
 * - Active incidents displayed as pulsing markers
 * - Circle layer shows 5km dispatch radius
 */
export function OfficerMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // TODO: Initialize MapLibre GL map
    // const map = new maplibregl.Map({
    //   container: mapContainerRef.current,
    //   style: process.env.NEXT_PUBLIC_MAPLIBRE_STYLE,
    //   center: [-74.006, 40.7128], // Default: NYC
    //   zoom: 12,
    // });
    //
    // map.on('load', () => {
    //   // Add officer positions GeoJSON source
    //   map.addSource('officers', {
    //     type: 'geojson',
    //     data: { type: 'FeatureCollection', features: [] },
    //   });
    //
    //   // Add officer circle layer
    //   map.addLayer({
    //     id: 'officers-layer',
    //     type: 'circle',
    //     source: 'officers',
    //     paint: {
    //       'circle-radius': 8,
    //       'circle-color': '#10B981',
    //       'circle-stroke-width': 2,
    //       'circle-stroke-color': '#ffffff',
    //     },
    //   });
    // });

    return () => {
      // map.remove();
    };
  }, []);

  return (
    <div ref={mapContainerRef} className="w-full h-full bg-surface flex items-center justify-center">
      <div className="text-center">
        <p className="text-xl font-bold text-slate-300">IRT Officer Map</p>
        <p className="text-sm text-slate-500 mt-2">
          MapLibre GL + WebSocket real-time positions
        </p>
        <p className="text-xs text-slate-600 mt-1">
          Initialize with MapLibre GL JS in production
        </p>
      </div>
    </div>
  );
}
