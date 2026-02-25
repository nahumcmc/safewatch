import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { PANIC_LEVELS, IncidentLevel } from '@safewatch/shared';
import { COLORS } from '@safewatch/shared';

interface PanicConfirmModalProps {
  visible: boolean;
  level: IncidentLevel;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * 3-second hold confirmation UI modal.
 */
export function PanicConfirmModal({
  visible,
  level,
  onConfirm,
  onCancel,
}: PanicConfirmModalProps) {
  const config = PANIC_LEVELS[level];

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={[styles.iconCircle, { backgroundColor: config.color }]}>
            <Text style={styles.iconText}>!</Text>
          </View>
          <Text style={styles.title}>Confirm {config.alertCode}</Text>
          <Text style={styles.description}>{config.dispatchAction}</Text>
          <Text style={styles.sla}>Response: {config.sla}</Text>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.confirmButton, { backgroundColor: config.color }]}
              onPress={onConfirm}
            >
              <Text style={styles.confirmText}>CONFIRM ALERT</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center' },
  modal: { backgroundColor: COLORS.surface, borderRadius: 20, padding: 32, width: '85%', alignItems: 'center' },
  iconCircle: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  iconText: { fontSize: 32, fontWeight: '900', color: '#FFF' },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 8 },
  description: { fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 4 },
  sla: { fontSize: 13, color: COLORS.warning, fontWeight: '600', marginBottom: 24 },
  actions: { flexDirection: 'row', gap: 12, width: '100%' },
  cancelButton: { flex: 1, padding: 14, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  cancelText: { color: COLORS.textSecondary, fontWeight: '600' },
  confirmButton: { flex: 1, padding: 14, borderRadius: 12, alignItems: 'center' },
  confirmText: { color: '#FFF', fontWeight: '800' },
});
