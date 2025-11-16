import React from 'react';
import { View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

export default function PlansScreen() {
  const theme = useTheme();

  return (
    <View
      className="flex-1 items-center justify-center"
      style={{ backgroundColor: theme.colors.background }}>
      <Text variant="headlineLarge" style={{ color: theme.colors.onBackground }}>
        Plans
      </Text>
    </View>
  );
}

