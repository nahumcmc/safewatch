import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { useBillingStore } from '@/store/billingStore';
import { COLORS } from '@safewatch/shared';

export default function AccountScreen() {
  const user = useAuthStore((state) => state.user);
  const currentPlan = useBillingStore((state) => state.currentPlan);

  return (
    <View style={styles.container}>
      {/* Profile card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.fullName?.charAt(0)?.toUpperCase() || 'U'}
          </Text>
        </View>
        <Text style={styles.name}>{user?.fullName || 'User'}</Text>
        <Text style={styles.email}>{user?.email || ''}</Text>
        <View style={styles.planBadge}>
          <Text style={styles.planText}>{currentPlan?.toUpperCase() || 'FREE'} Plan</Text>
        </View>
      </View>

      {/* Menu items */}
      <View style={styles.menu}>
        <Link href="/(app)/account/billing" asChild>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Billing & Plans</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/(app)/account/escort-history" asChild>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Escort History</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 60, paddingHorizontal: 24 },
  profileCard: { alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 16, padding: 24, marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { fontSize: 32, fontWeight: '700', color: '#FFF' },
  name: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  email: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  planBadge: { backgroundColor: COLORS.primary, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, marginTop: 12 },
  planText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  menu: { gap: 1 },
  menuItem: { backgroundColor: COLORS.surface, padding: 16, borderRadius: 12, marginBottom: 8 },
  menuText: { fontSize: 16, color: COLORS.textPrimary },
});
