import { Tabs } from 'expo-router';
import { COLORS } from '@safewatch/shared';

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.panicRed,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
        },
        headerStyle: { backgroundColor: COLORS.background },
        headerTintColor: COLORS.textPrimary,
      }}
    >
      <Tabs.Screen
        name="panic"
        options={{
          title: 'Panic',
          headerShown: false,
          // tabBarIcon: Shield icon
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          // tabBarIcon: Map icon
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Account',
          // tabBarIcon: User icon
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          // tabBarIcon: Settings icon
        }}
      />
    </Tabs>
  );
}
