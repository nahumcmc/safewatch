import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { PlanCard } from '@/components/billing/PlanCard';
import { EscortQuotaBadge } from '@/components/billing/EscortQuotaBadge';
import { PLAN_FEATURES } from '@safewatch/shared';
import { COLORS } from '@safewatch/shared';

export default function BillingScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Plans & Billing</Text>

      {/* Escort quota */}
      <EscortQuotaBadge />

      {/* Plan cards */}
      {PLAN_FEATURES.map((plan) => (
        <PlanCard key={plan.id} plan={plan} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 24, paddingTop: 16 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 24 },
});
