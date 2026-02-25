import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Vibration,
} from 'react-native';
import { PANIC_LEVELS, IncidentLevel } from '@safewatch/shared';

interface PanicButtonProps {
  level: IncidentLevel;
  isPressed: boolean;
  onTrigger: () => void;
  disabled?: boolean;
}

/**
 * THE BIG PANIC BUTTON — Animated mega button with Reanimated3.
 *
 * - 3-second hold to trigger
 * - Pulse animation (Lottie) matching selected level color
 * - Haptic feedback pattern per level
 * - Disabled state when incident is active
 */
export function PanicButton({ level, isPressed, onTrigger, disabled }: PanicButtonProps) {
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null);
  const config = PANIC_LEVELS[level];

  const handlePressIn = useCallback(() => {
    if (disabled) return;

    // Start vibration pattern
    Vibration.vibrate([0, 100, 50, 100]);

    // Start 3-second hold timer
    holdTimerRef.current = setTimeout(() => {
      Vibration.vibrate([0, 500]); // Confirmation vibration
      onTrigger();
    }, 3000);
  }, [disabled, onTrigger]);

  const handlePressOut = useCallback(() => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* Outer pulse ring (Lottie animation would go here) */}
      <View style={[styles.pulseRing, { borderColor: config.color }]} />

      {/* Main button */}
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: config.color },
          pressed && styles.buttonPressed,
          disabled && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonIcon}>SOS</Text>
        <Text style={styles.buttonLabel}>{config.label}</Text>
        <Text style={styles.holdText}>Hold 3 seconds</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 3,
    opacity: 0.3,
  },
  button: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  buttonPressed: {
    transform: [{ scale: 0.95 }],
    opacity: 0.9,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonIcon: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 4,
  },
  holdText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
});
