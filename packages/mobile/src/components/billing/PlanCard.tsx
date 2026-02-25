import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { PlanFeatures } from '@safewatch/shared';
import { COLORS } from '@safewatch/shared';
import { useBillingStore } from '@/store/billingStore';

interface PlanCardProps {
  plan: PlanFeatures;
}

export function PlanCard({ plan }: PlanCardProps) {
  const currentPlan = useBillingStore((state) => state.currentPlan);
  const isCurrent = currentPlan === plan.id;

  return (
    <View style={[styles.card, isCurrent && styles.currentCard]}>
      <View style={styles.header}>
        <Text style={styles.planName}>{plan.name}</Text>
        <Text style={styles.price}>{plan.monthlyPrice}</Text>
      </View>

      <View style={styles.features}>
        <FeatureRow label="Escort Requests" value={plan.escortRequestsPerMonth} />
        <FeatureRow label="Panic Levels" value={plan.panicButtonLevels} />
        <FeatureRow label="VoIP" value={plan.voipCallToOfficer} />
        <FeatureRow label="Camera" value={plan.cameraCapture ? 'Enabled' : 'Disabled'} />
        <FeatureRow label="Officer Map" value={plan.irtOfficerMap} />
        <FeatureRow label="Heat Map" value={plan.incidentHeatMap} />
        <FeatureRow label="History" value={plan.incidentHistory} />
        <FeatureRow label="Support" value={plan.support} />
      </View>

      <TouchableOpacity
        style={[styles.button, isCurrent && styles.currentButton]}
        disabled={isCurrent}
      >
        <Text style={[styles.buttonText, isCurrent && styles.currentButtonText]}>
          {isCurrent ? 'Current Plan' : 'Upgrade'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function FeatureRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.featureRow}>
      <Text style={styles.featureLabel}>{label}</Text>
      <Text style={styles.featureValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: COLORS.border },
  currentCard: { borderColor: COLORS.primary, borderWidth: 2 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 },
  planName: { fontSize: 20, fontWeight: '800', color: COLORS.textPrimary },
  price: { fontSize: 18, fontWeight: '700', color: COLORS.secondary },
  features: { gap: 8, marginBottom: 16 },
  featureRow: { flexDirection: 'row', justifyContent: 'space-between' },
  featureLabel: { fontSize: 13, color: COLORS.textMuted },
  featureValue: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  button: { backgroundColor: COLORS.primary, borderRadius: 10, padding: 12, alignItems: 'center' },
  currentButton: { backgroundColor: COLORS.surfaceLight },
  buttonText: { color: '#FFF', fontWeight: '700' },
  currentButtonText: { color: COLORS.textMuted },
});
