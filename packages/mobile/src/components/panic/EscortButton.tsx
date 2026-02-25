import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { useEscortRequest } from '@/hooks/useEscortRequest';
import { COLORS } from '@safewatch/shared';

interface EscortButtonProps {
  disabled?: boolean;
}

/**
 * Secondary escort request CTA button.
 */
export function EscortButton({ disabled }: EscortButtonProps) {
  const { requestEscort, quota, isLoading } = useEscortRequest();

  const handlePress = async () => {
    if (quota && quota.limit !== null && quota.used >= quota.limit) {
      Alert.alert(
        'Escort Quota Exceeded',
        `You've used ${quota.used}/${quota.limit} escorts this month. Upgrade your plan for more.`,
      );
      return;
    }

    try {
      await requestEscort();
      Alert.alert('Escort Requested', 'An officer will be dispatched to escort you.');
    } catch (error) {
      Alert.alert('Error', 'Failed to request escort. Please try again.');
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, (disabled || isLoading) && styles.disabled]}
      onPress={handlePress}
      disabled={disabled || isLoading}
    >
      <Text style={styles.text}>
        {isLoading ? 'Requesting...' : 'Request Escort'}
      </Text>
      {quota && quota.limit !== null && (
        <Text style={styles.quota}>
          {quota.used}/{quota.limit} this month
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  disabled: { opacity: 0.4 },
  text: { fontSize: 16, fontWeight: '600', color: COLORS.secondary },
  quota: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
});
