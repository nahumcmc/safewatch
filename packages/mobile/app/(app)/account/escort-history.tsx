import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useEscortRequest } from '@/hooks/useEscortRequest';
import { COLORS } from '@safewatch/shared';

export default function EscortHistoryScreen() {
  const { history, isLoading } = useEscortRequest();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escort History</Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.status}>{item.status.toUpperCase()}</Text>
              <Text style={styles.date}>
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </View>
            {item.officer && (
              <Text style={styles.officer}>
                Officer: {item.officer.fullName} (#{item.officer.badgeNumber})
              </Text>
            )}
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {isLoading ? 'Loading...' : 'No escort history yet'}
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 16, paddingHorizontal: 24 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 24 },
  card: { backgroundColor: COLORS.surface, borderRadius: 12, padding: 16, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  status: { fontSize: 12, fontWeight: '700', color: COLORS.secondary },
  date: { fontSize: 12, color: COLORS.textMuted },
  officer: { fontSize: 14, color: COLORS.textSecondary },
  emptyText: { fontSize: 16, color: COLORS.textMuted, textAlign: 'center', marginTop: 48 },
});
