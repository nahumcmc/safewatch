import { useState, useCallback } from 'react';
import { IncidentLevel } from '@safewatch/shared';
import { useIncidentStore } from '@/store/incidentStore';
import { useLocationService } from '@/hooks/useLocation';

interface ActiveIncident {
  id: string;
  level: IncidentLevel;
  status: string;
}

export function usePanicButton() {
  const [selectedLevel, setSelectedLevel] = useState<IncidentLevel>(IncidentLevel.GREEN);
  const [isPressed, setIsPressed] = useState(false);
  const { activeIncident, createIncident, resolveIncident } = useIncidentStore();
  const { getCurrentLocation } = useLocationService();

  const triggerPanic = useCallback(async () => {
    try {
      const location = await getCurrentLocation();
      if (!location) throw new Error('Location unavailable');

      await createIncident({
        level: selectedLevel,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    } catch (error) {
      console.error('Failed to trigger panic:', error);
      throw error;
    }
  }, [selectedLevel, createIncident, getCurrentLocation]);

  const cancelPanic = useCallback(async () => {
    if (activeIncident) {
      await resolveIncident(activeIncident.id);
    }
  }, [activeIncident, resolveIncident]);

  return {
    selectedLevel,
    setSelectedLevel,
    isPressed,
    activeIncident,
    triggerPanic,
    cancelPanic,
  };
}
