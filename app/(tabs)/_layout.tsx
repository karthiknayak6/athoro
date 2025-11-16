import React from 'react';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';

import BottomNavMenu from '@/components/bottom-nav-menu';
import { TopNavBar } from '@/components/top-nav-bar';

export default function TabLayout() {
  const theme = useTheme();

  return (
    <View className="flex-1">
      <TopNavBar />
      <BottomNavMenu />
    </View>
  );
}
