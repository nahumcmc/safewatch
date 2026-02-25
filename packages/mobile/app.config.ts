import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'SafeWatch',
  slug: 'safewatch',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'safewatch',
  userInterfaceStyle: 'dark',
  splash: {
    image: './assets/images/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#0F172A',
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'io.safewatch.app',
    infoPlist: {
      NSLocationWhenInUseUsageDescription: 'SafeWatch needs your location to connect you with nearby officers.',
      NSLocationAlwaysAndWhenInUseUsageDescription: 'SafeWatch needs background location access to track your position during active incidents.',
      NSCameraUsageDescription: 'SafeWatch uses the camera to capture evidence during panic events.',
      NSMicrophoneUsageDescription: 'SafeWatch uses the microphone for VoIP calls with officers.',
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/images/adaptive-icon.png',
      backgroundColor: '#0F172A',
    },
    package: 'io.safewatch.app',
    permissions: [
      'ACCESS_FINE_LOCATION',
      'ACCESS_COARSE_LOCATION',
      'ACCESS_BACKGROUND_LOCATION',
      'CAMERA',
      'RECORD_AUDIO',
      'VIBRATE',
    ],
  },
  plugins: [
    'expo-router',
    'expo-camera',
    'expo-location',
    'expo-notifications',
    'expo-secure-store',
    [
      'expo-task-manager',
      {
        type: 'location',
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
    wsBaseUrl: process.env.WS_BASE_URL || 'http://localhost:3001',
  },
});
