import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { COLORS } from '@safewatch/shared';

/**
 * Active Incident View — VoIP call UI + camera capture.
 * Shown when an incident is in progress and an officer has been assigned.
 */
export default function IncidentActiveScreen() {
  const { incidentId } = useLocalSearchParams<{ incidentId: string }>();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Incident Active</Text>
        <Text style={styles.incidentId}>ID: {incidentId}</Text>
      </View>

      {/* Officer info */}
      <View style={styles.officerCard}>
        <Text style={styles.officerLabel}>Officer Assigned</Text>
        <Text style={styles.officerName}>Connecting to nearest officer...</Text>
        <Text style={styles.eta}>ETA: Calculating...</Text>
      </View>

      {/* VoIP Call Controls */}
      <View style={styles.callControls}>
        <TouchableOpacity style={styles.callButton}>
          <Text style={styles.callButtonText}>Call Officer</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.muteButton}>
          <Text style={styles.muteButtonText}>Mute</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.speakerButton}>
          <Text style={styles.speakerButtonText}>Speaker</Text>
        </TouchableOpacity>
      </View>

      {/* Camera capture */}
      <TouchableOpacity style={styles.captureButton}>
        <Text style={styles.captureButtonText}>Capture Evidence</Text>
      </TouchableOpacity>

      {/* Resolve button */}
      <TouchableOpacity
        style={styles.resolveButton}
        onPress={() => router.back()}
      >
        <Text style={styles.resolveButtonText}>Mark as Resolved</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 60, paddingHorizontal: 24 },
  header: { alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.panicRed },
  incidentId: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
  officerCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 20, marginBottom: 24 },
  officerLabel: { fontSize: 12, color: COLORS.textMuted, textTransform: 'uppercase' },
  officerName: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, marginTop: 8 },
  eta: { fontSize: 14, color: COLORS.secondary, marginTop: 4 },
  callControls: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 32 },
  callButton: { backgroundColor: COLORS.success, borderRadius: 50, width: 64, height: 64, justifyContent: 'center', alignItems: 'center' },
  callButtonText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
  muteButton: { backgroundColor: COLORS.surface, borderRadius: 50, width: 64, height: 64, justifyContent: 'center', alignItems: 'center' },
  muteButtonText: { color: COLORS.textPrimary, fontSize: 10 },
  speakerButton: { backgroundColor: COLORS.surface, borderRadius: 50, width: 64, height: 64, justifyContent: 'center', alignItems: 'center' },
  speakerButtonText: { color: COLORS.textPrimary, fontSize: 10 },
  captureButton: { backgroundColor: COLORS.warning, borderRadius: 12, padding: 16, alignItems: 'center', marginBottom: 16 },
  captureButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  resolveButton: { backgroundColor: COLORS.surface, borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: COLORS.success },
  resolveButtonText: { color: COLORS.success, fontSize: 16, fontWeight: '600' },
});
