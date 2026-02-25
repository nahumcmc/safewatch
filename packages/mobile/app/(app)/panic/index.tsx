import { View, Text, StyleSheet } from 'react-native';
import { PanicButton } from '@/components/panic/PanicButton';
import { PanicLevelSelector } from '@/components/panic/PanicLevelSelector';
import { EscortButton } from '@/components/panic/EscortButton';
import { ActiveIncidentBanner } from '@/components/panic/ActiveIncidentBanner';
import { usePanicButton } from '@/hooks/usePanicButton';
import { COLORS } from '@safewatch/shared';

/**
 * Main Panic Screen — THE BIG PANIC BUTTON + Escort request.
 *
 * Features:
 * - Large animated panic button (Reanimated3 + Lottie pulse)
 * - 3-level selector: Green / Yellow / Red
 * - 3-second hold confirmation
 * - Active incident banner when incident is ongoing
 * - Secondary escort request button
 */
export default function PanicScreen() {
  const {
    selectedLevel,
    setSelectedLevel,
    isPressed,
    activeIncident,
    triggerPanic,
    cancelPanic,
  } = usePanicButton();

  return (
    <View style={styles.container}>
      {/* Active incident banner */}
      {activeIncident && (
        <ActiveIncidentBanner incident={activeIncident} />
      )}

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>SafeWatch</Text>
        <Text style={styles.subtitle}>Press and hold for 3 seconds to alert</Text>
      </View>

      {/* Level selector */}
      <PanicLevelSelector
        selectedLevel={selectedLevel}
        onSelectLevel={setSelectedLevel}
      />

      {/* THE BIG PANIC BUTTON */}
      <View style={styles.buttonContainer}>
        <PanicButton
          level={selectedLevel}
          isPressed={isPressed}
          onTrigger={triggerPanic}
          disabled={!!activeIncident}
        />
      </View>

      {/* Escort request */}
      <EscortButton disabled={!!activeIncident} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
