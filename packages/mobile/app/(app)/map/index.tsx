import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '@safewatch/shared';

/**
 * IRT Officer Map — Real-time map showing online officers.
 * Uses MapLibre GL Native + Socket.io for live position updates.
 */
export default function OfficerMapScreen() {
  return (
    <View style={styles.container}>
      {/* MapLibre GL Native view would go here */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.placeholderText}>IRT Officer Map</Text>
        <Text style={styles.placeholderSubtext}>
          MapLibre GL + WebSocket officer positions
        </Text>
      </View>

      {/* Map legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.officerOnline }]} />
          <Text style={styles.legendText}>Online Officers</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.panicRed }]} />
          <Text style={styles.legendText}>Active Incidents</Text>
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
  legend: { position: 'absolute', bottom: 100, left: 16, backgroundColor: COLORS.surface, borderRadius: 12, padding: 12, gap: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot: { width: 12, height: 12, borderRadius: 6 },
  legendText: { fontSize: 12, color: COLORS.textSecondary },
});
