import { useState, useEffect, useCallback } from 'react';
import * as Location from 'expo-location';

/**
 * Location hook — Wraps expo-location for foreground + background GPS.
 * Background tracking uses expo-task-manager for 3-second interval updates.
 */
export function useLocationService() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }
      setHasPermission(true);

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation(currentLocation);
    })();
  }, []);

  const getCurrentLocation = useCallback(async () => {
    if (!hasPermission) {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Location permission denied');
      }
    }

    return await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
  }, [hasPermission]);

  const startBackgroundTracking = useCallback(async () => {
    const { status } = await Location.requestBackgroundPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Background location permission denied');
    }

    // TODO: Register background task with expo-task-manager
    // TaskManager.defineTask(LOCATION_TRACKING_TASK, ({ data, error }) => { ... });
    // Location.startLocationUpdatesAsync(LOCATION_TRACKING_TASK, {
    //   accuracy: Location.Accuracy.High,
    //   timeInterval: 3000,
    //   distanceInterval: 5,
    //   foregroundService: { notificationTitle: 'SafeWatch', notificationBody: 'Tracking active' },
    // });
  }, []);

  const stopBackgroundTracking = useCallback(async () => {
    // TODO: Stop background location updates
    // Location.stopLocationUpdatesAsync(LOCATION_TRACKING_TASK);
  }, []);

  return {
    location,
    errorMsg,
    hasPermission,
    getCurrentLocation,
    startBackgroundTracking,
    stopBackgroundTracking,
  };
}
