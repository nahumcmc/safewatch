import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '@safewatch/shared';

/**
 * Incident Heat Map — deck.gl HeatmapLayer on top of MapLibre.
 * Features temporal slider for date range filtering.
 */
export default function HeatmapScreen() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  return (
    <View style={styles.container}>
      {/* Heatmap map view */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.placeholderText}>Incident Heat Map</Text>
        <Text style={styles.placeholderSubtext}>
          deck.gl HeatmapLayer + KDE kernel density
        </Text>
      </View>

      {/* Temporal slider */}
      <View style={styles.timeFilter}>
        {(['7d', '30d', '90d', 'all'] as const).map((range) => (
          <TouchableOpacity
            key={range}
            style={[styles.timeButton, timeRange === range && styles.timeButtonActive]}
            onPress={() => setTimeRange(range)}
          >
            <Text style={[styles.timeButtonText, timeRange === range && styles.timeButtonTextActive]}>
              {range === 'all' ? 'All time' : `Last ${range}`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Color scale legend */}
      <View style={styles.colorScale}>
        <View style={styles.gradient}>
          <View style={[styles.colorBlock, { backgroundColor: COLORS.heatmapLow }]} />
          <View style={[styles.colorBlock, { backgroundColor: COLORS.heatmapMedium }]} />
          <View style={[styles.colorBlock, { backgroundColor: COLORS.heatmapHigh }]} />
          <View style={[styles.colorBlock, { backgroundColor: COLORS.heatmapCritical }]} />
        </View>
        <View style={styles.scaleLabels}>
          <Text style={styles.scaleText}>Low</Text>
          <Text style={styles.scaleText}>High</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  mapPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.surface },
  placeholderText: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  placeholderSubtext: { fontSize: 14, color: COLORS.textSecondary, marginTop: 8 },
  timeFilter: { flexDirection: 'row', padding: 12, gap: 8, justifyContent: 'center', backgroundColor: COLORS.background },
  timeButton: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.surface },
  timeButtonActive: { backgroundColor: COLORS.primary },
  timeButtonText: { fontSize: 13, color: COLORS.textSecondary },
  timeButtonTextActive: { color: '#FFF', fontWeight: '600' },
  colorScale: { padding: 16, backgroundColor: COLORS.background },
  gradient: { flexDirection: 'row', height: 8, borderRadius: 4, overflow: 'hidden' },
  colorBlock: { flex: 1 },
  scaleLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  scaleText: { fontSize: 11, color: COLORS.textMuted },
});
