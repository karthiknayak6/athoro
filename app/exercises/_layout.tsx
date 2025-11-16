import { TopNavBar } from '@/components/top-nav-bar';
import { Slot } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

export default function ExercisesLayout() {
  return (
    <View className="flex-1">
      <TopNavBar />
      <Slot />
    </View>
  );
}

