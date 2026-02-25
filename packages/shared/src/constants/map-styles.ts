// Map configuration constants

export const MAP_CONFIG = {
  // Default map center (adjustable per deployment)
  defaultCenter: {
    lat: 19.4326,  // Mexico City
    lng: -99.1332,
  },
  defaultZoom: 13,
  minZoom: 3,
  maxZoom: 20,

  // Officer proximity radius
  officerRadiusKm: 5,

  // MapLibre style URL (OpenStreetMap vector tiles)
  styleUrl: 'https://demotiles.maplibre.org/style.json',

  // STUN/TURN servers for WebRTC
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],

  // Officer marker update interval (ms)
  positionUpdateInterval: 3000,

  // Heatmap cache TTL (seconds)
  heatmapCacheTtl: 300,
} as const;

// deck.gl HeatmapLayer default configuration
export const HEATMAP_LAYER_CONFIG = {
  id: 'incident-heatmap',
  radiusPixels: 60,
  intensity: 1.2,
  threshold: 0.03,
  aggregation: 'SUM' as const,
};
