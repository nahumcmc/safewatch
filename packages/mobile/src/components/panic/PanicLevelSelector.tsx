import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { IncidentLevel, PANIC_LEVELS } from '@safewatch/shared';
import { COLORS } from '@safewatch/shared';

interface PanicLevelSelectorProps {
  selectedLevel: IncidentLevel;
  onSelectLevel: (level: IncidentLevel) => void;
}

/**
 * Green / Yellow / Red level chooser.
 * Semaphore-style selector for panic level.
 */
export function PanicLevelSelector({ selectedLevel, onSelectLevel }: PanicLevelSelectorProps) {
  const levels = [IncidentLevel.GREEN, IncidentLevel.YELLOW, IncidentLevel.RED];

  return (
    <View style={styles.container}>
      {levels.map((level) => {
        const config = PANIC_LEVELS[level];
        const isSelected = selectedLevel === level;

        return (
          <TouchableOpacity
            key={level}
            style={[
              styles.levelButton,
              { borderColor: config.color },
              isSelected && { backgroundColor: config.color },
            ]}
            onPress={() => onSelectLevel(level)}
          >
            <Text style={[
              styles.levelText,
              isSelected && styles.levelTextSelected,
            ]}>
              {config.alertCode}
            </Text>
            <Text style={[
              styles.slaText,
              isSelected && styles.slaTextSelected,
            ]}>
              {config.sla}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginVertical: 16,
  },
  levelButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  levelText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  levelTextSelected: {
    color: '#FFFFFF',
  },
  slaText: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  slaTextSelected: {
    color: 'rgba(255,255,255,0.8)',
  },
});
