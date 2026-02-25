import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Link, router } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { COLORS } from '@safewatch/shared';

export default function SettingsScreen() {
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.menu}>
        <Link href="/(app)/settings/emergency-contacts" asChild>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Emergency Contacts</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/(app)/settings/notifications" asChild>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Notifications</Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>SafeWatch v1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 60, paddingHorizontal: 24 },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 32 },
  menu: { gap: 8 },
  menuItem: { backgroundColor: COLORS.surface, padding: 16, borderRadius: 12 },
  menuText: { fontSize: 16, color: COLORS.textPrimary },
  logoutItem: { borderWidth: 1, borderColor: COLORS.error, backgroundColor: 'transparent', marginTop: 24 },
  logoutText: { fontSize: 16, color: COLORS.error, fontWeight: '600' },
  version: { fontSize: 12, color: COLORS.textMuted, textAlign: 'center', marginTop: 'auto', paddingBottom: 32 },
});
