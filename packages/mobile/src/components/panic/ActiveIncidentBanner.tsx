import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { PANIC_LEVELS, IncidentLevel } from '@safewatch/shared';
import { COLORS } from '@safewatch/shared';

interface ActiveIncidentBannerProps {
  incident: {
    id: string;
    level: IncidentLevel;
    status: string;
  };
}

/**
 * Banner shown when an incident is active.
 * Tapping navigates to the active incident screen.
 */
export function ActiveIncidentBanner({ incident }: ActiveIncidentBannerProps) {
  const config = PANIC_LEVELS[incident.level];

  return (
    <TouchableOpacity
      style={[styles.banner, { borderLeftColor: config.color }]}
      onPress={() =>
        router.push({
          pathname: '/(app)/panic/incident-active',
          params: { incidentId: incident.id },
        })
      }
    >
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>Active Incident</Text>
        <Text style={styles.status}>
          {config.alertCode} — {incident.status.toUpperCase()}
        </Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    marginBottom: 16,
  },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  textContainer: { flex: 1 },
  title: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  status: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  arrow: { fontSize: 20, color: COLORS.textMuted },
});
