import React, { useState } from 'react';
import { View } from 'react-native';
import { BottomNavigation, Icon, useTheme } from 'react-native-paper';

import ExercisesScreen from '@/app/(tabs)/exercises';
import HomeScreen from '@/app/(tabs)/index';
import PlansScreen from '@/app/(tabs)/plans';
import SettingsScreen from '@/app/(tabs)/settings';

type Route = {
  key: string;
  title: string;
  icon: string;
};

export default function BottomNavMenu() {
  const [index, setIndex] = useState(0);
  const theme = useTheme();

  const routes = [
    { key: 'home', title: 'Home', icon: 'home' },
    { key: 'exercises', title: 'Exercises', icon: 'dumbbell' },
    { key: 'plans', title: 'Plans', icon: 'calendar-today' },
    { key: 'settings', title: 'Settings', icon: 'cog' },
  ];

  const renderScene = ({ route }: { route: Route }) => {
    console.log("route", route);
    switch (route.key) {
      case 'home':
        return <HomeScreen />;
      case 'exercises':
        return <ExercisesScreen />;
      case 'plans':
        return <PlansScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return null;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {renderScene({ route: routes[index] })}
      <BottomNavigation.Bar
        navigationState={{ index, routes }}
        onTabPress={({ route }) => {
          const newIndex = routes.findIndex((r) => r.key === route.key);
          if (newIndex !== -1) setIndex(newIndex);
        }}
        renderIcon={({ route, color }) => (
          <Icon source={route.icon} size={24} color={color} />
        )}
        getLabelText={({ route }) => route.title}
        activeColor={theme.colors.primary}
        inactiveColor={theme.colors.onSurfaceVariant}
        style={{
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.outline,
          borderTopWidth: 1,
        }}
      />
    </View>
  );
}
