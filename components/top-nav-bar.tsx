import { useThemeContext } from '@/contexts/theme-context';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Appbar, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export function TopNavBar() {
  const { toggleColorScheme, isDark } = useThemeContext();
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  // Check if we're on an exercise detail page (path like /exercises/Chest)
  const isExerciseDetailPage = pathname.startsWith('/exercises/') && pathname !== '/exercises';
  
  // Get the exercise type from the URL
  const exerciseType = isExerciseDetailPage 
    ? decodeURIComponent(pathname.split('/exercises/')[1] || '')
    : null;

  const title = exerciseType || 'Athoro';
  const showBackButton = isExerciseDetailPage;

  return (
    <SafeAreaView edges={['top']}>
      <Appbar.Header
        style={{
          backgroundColor: theme.colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.outline,
        }}>
        {showBackButton && (
          <Appbar.BackAction onPress={() => router.back()} />
        )}
        <Appbar.Content title={title} titleStyle={{ fontWeight: 'bold', fontSize: 20 }} />
        <Appbar.Action
          icon={isDark ? 'weather-sunny' : 'weather-night'}
          onPress={toggleColorScheme}
          iconColor={theme.colors.onSurface}
        />
      </Appbar.Header>
    </SafeAreaView>
  );
}

