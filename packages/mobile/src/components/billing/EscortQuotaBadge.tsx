import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useEscortRequest } from '@/hooks/useEscortRequest';
import { COLORS } from '@safewatch/shared';

/**
 * "3/15 escorts used" indicator badge.
 */
export function EscortQuotaBadge() {
  const { quota } = useEscortRequest();

  if (!quota) return null;

  const isUnlimited = quota.limit === null;
  const percentage = isUnlimited ? 0 : (quota.used / quota.limit!) * 100;
  const isNearLimit = percentage >= 80;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Escort Usage This Month</Text>
      <View style={styles.row}>
        <Text style={[styles.usage, isNearLimit && styles.usageWarning]}>
          {quota.used} / {isUnlimited ? 'Unlimited' : quota.limit}
        </Text>
        <Text style={styles.plan}>{quota.plan.toUpperCase()}</Text>
      </View>

      {!isUnlimited && (
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.min(percentage, 100)}%` },
              isNearLimit && styles.progressWarning,
            ]}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: COLORS.surface, borderRadius: 12, padding: 16, marginBottom: 24 },
  label: { fontSize: 12, color: COLORS.textMuted, textTransform: 'uppercase', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 },
  usage: { fontSize: 24, fontWeight: '800', color: COLORS.textPrimary },
  usageWarning: { color: COLORS.warning },
  plan: { fontSize: 12, fontWeight: '700', color: COLORS.secondary },
  progressBar: { height: 6, backgroundColor: COLORS.surfaceLight, borderRadius: 3 },
  progressFill: { height: 6, backgroundColor: COLORS.success, borderRadius: 3 },
  progressWarning: { backgroundColor: COLORS.warning },
});
