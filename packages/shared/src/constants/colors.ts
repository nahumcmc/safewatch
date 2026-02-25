// SafeWatch Color Palette
export const COLORS = {
  // Brand
  primary: '#1E40AF',       // Deep blue
  secondary: '#3B82F6',     // Blue
  accent: '#06B6D4',        // Cyan

  // Panic levels (semaphore theme)
  panicGreen: '#22C55E',
  panicYellow: '#EAB308',
  panicRed: '#EF4444',

  // Heatmap color scale
  heatmapLow: '#22C55E',      // green
  heatmapMedium: '#EAB308',   // yellow
  heatmapHigh: '#F97316',     // orange
  heatmapCritical: '#EF4444', // red
  heatmapHotspot: '#8B0000',  // dark red

  // Status colors
  statusActive: '#22C55E',
  statusAssigned: '#3B82F6',
  statusResolved: '#6B7280',
  statusCancelled: '#EF4444',

  // Officer status
  officerOnline: '#22C55E',
  officerOffline: '#6B7280',

  // UI
  background: '#0F172A',
  surface: '#1E293B',
  surfaceLight: '#334155',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  border: '#334155',
  error: '#EF4444',
  warning: '#F59E0B',
  success: '#22C55E',
  info: '#3B82F6',
} as const;

// Heatmap color range for deck.gl (RGBA)
export const HEATMAP_COLOR_RANGE: [number, number, number, number][] = [
  [0,   128, 0,   180],  // green  - low density
  [255, 255, 0,   200],  // yellow - medium
  [255, 140, 0,   220],  // orange
  [220, 20,  60,  240],  // crimson
  [139, 0,   0,   255],  // dark red - hotspot
];
