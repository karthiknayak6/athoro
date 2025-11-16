import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';

// Sample exercises data for each type
const exercisesData: Record<string, Array<{ name: string; description: string; sets?: string; reps?: string }>> = {
  Chest: [
    { name: 'Bench Press', description: 'Classic chest exercise using barbell', sets: '3-4', reps: '8-12' },
    { name: 'Push-ups', description: 'Bodyweight exercise for chest and triceps', sets: '3-4', reps: '10-20' },
    { name: 'Dumbbell Flyes', description: 'Isolation exercise for chest muscles', sets: '3-4', reps: '10-15' },
    { name: 'Incline Bench Press', description: 'Targets upper chest muscles', sets: '3-4', reps: '8-12' },
    { name: 'Cable Crossover', description: 'Cable machine exercise for chest', sets: '3-4', reps: '12-15' },
  ],
  Back: [
    { name: 'Pull-ups', description: 'Bodyweight exercise for back and biceps', sets: '3-4', reps: '8-12' },
    { name: 'Barbell Rows', description: 'Compound movement for back thickness', sets: '3-4', reps: '8-12' },
    { name: 'Lat Pulldown', description: 'Machine exercise targeting lats', sets: '3-4', reps: '10-15' },
    { name: 'Deadlift', description: 'Full body exercise, great for back', sets: '3-5', reps: '5-8' },
    { name: 'T-Bar Rows', description: 'Targets middle back muscles', sets: '3-4', reps: '8-12' },
  ],
  Legs: [
    { name: 'Squats', description: 'King of leg exercises', sets: '3-4', reps: '8-12' },
    { name: 'Leg Press', description: 'Machine exercise for quadriceps', sets: '3-4', reps: '12-15' },
    { name: 'Romanian Deadlift', description: 'Targets hamstrings and glutes', sets: '3-4', reps: '8-12' },
    { name: 'Lunges', description: 'Unilateral leg exercise', sets: '3-4', reps: '10-15 each leg' },
    { name: 'Leg Curls', description: 'Isolation exercise for hamstrings', sets: '3-4', reps: '12-15' },
  ],
  Arms: [
    { name: 'Bicep Curls', description: 'Classic bicep exercise', sets: '3-4', reps: '10-15' },
    { name: 'Tricep Dips', description: 'Bodyweight tricep exercise', sets: '3-4', reps: '10-15' },
    { name: 'Hammer Curls', description: 'Targets brachialis muscle', sets: '3-4', reps: '10-15' },
    { name: 'Overhead Tricep Extension', description: 'Isolation exercise for triceps', sets: '3-4', reps: '10-15' },
    { name: 'Preacher Curls', description: 'Isolated bicep movement', sets: '3-4', reps: '10-12' },
  ],
  Shoulders: [
    { name: 'Overhead Press', description: 'Compound shoulder exercise', sets: '3-4', reps: '8-12' },
    { name: 'Lateral Raises', description: 'Targets side deltoids', sets: '3-4', reps: '12-15' },
    { name: 'Front Raises', description: 'Targets front deltoids', sets: '3-4', reps: '12-15' },
    { name: 'Rear Delt Flyes', description: 'Targets rear deltoids', sets: '3-4', reps: '12-15' },
    { name: 'Arnold Press', description: 'Rotating shoulder press', sets: '3-4', reps: '10-12' },
  ],
  Abs: [
    { name: 'Crunches', description: 'Basic abdominal exercise', sets: '3-4', reps: '15-25' },
    { name: 'Plank', description: 'Core stability exercise', sets: '3-4', reps: '30-60 seconds' },
    { name: 'Leg Raises', description: 'Targets lower abs', sets: '3-4', reps: '12-20' },
    { name: 'Russian Twists', description: 'Rotational core exercise', sets: '3-4', reps: '20-30' },
    { name: 'Mountain Climbers', description: 'Dynamic core exercise', sets: '3-4', reps: '20-30' },
  ],
  Cardio: [
    { name: 'Running', description: 'Steady-state cardiovascular exercise', sets: '1', reps: '20-60 minutes' },
    { name: 'Cycling', description: 'Low-impact cardio workout', sets: '1', reps: '30-60 minutes' },
    { name: 'Jump Rope', description: 'High-intensity cardio exercise', sets: '3-5', reps: '1-3 minutes' },
    { name: 'Burpees', description: 'Full-body cardio exercise', sets: '3-4', reps: '10-15' },
    { name: 'HIIT', description: 'High-intensity interval training', sets: '1', reps: '20-30 minutes' },
  ],
  'Full Body': [
    { name: 'Burpees', description: 'Full-body explosive movement', sets: '3-4', reps: '10-15' },
    { name: 'Thrusters', description: 'Squat to overhead press', sets: '3-4', reps: '8-12' },
    { name: 'Clean and Press', description: 'Olympic lift variation', sets: '3-4', reps: '5-8' },
    { name: 'Kettlebell Swings', description: 'Hip-driven full-body movement', sets: '3-4', reps: '15-20' },
    { name: 'Turkish Get-ups', description: 'Complex full-body movement', sets: '3-4', reps: '5-8 each side' },
  ],
  Stretching: [
    { name: 'Hamstring Stretch', description: 'Stretches back of thighs', sets: '2-3', reps: '30-60 seconds' },
    { name: 'Quad Stretch', description: 'Stretches front of thighs', sets: '2-3', reps: '30-60 seconds' },
    { name: 'Shoulder Stretch', description: 'Improves shoulder mobility', sets: '2-3', reps: '30-60 seconds' },
    { name: 'Hip Flexor Stretch', description: 'Stretches hip flexors', sets: '2-3', reps: '30-60 seconds' },
    { name: 'Spinal Twist', description: 'Rotational spine stretch', sets: '2-3', reps: '30-60 seconds each side' },
  ],
};

export default function ExerciseTypeScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const theme = useTheme();

  const exercises = exercisesData[type || ''] || [];

  return (
    <ScrollView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <View className="px-4 py-2">
        {exercises.length > 0 ? (
          exercises.map((exercise, index) => (
            <Card
              key={index}
              mode="elevated"
              style={{
                marginBottom: 12,
                borderRadius: 12,
                backgroundColor: theme.colors.surface,
              }}
            >
              <Card.Content>
                <Text
                  variant="titleLarge"
                  style={{
                    fontWeight: 'bold',
                    color: theme.colors.onSurface,
                    marginBottom: 4,
                  }}
                >
                  {exercise.name}
                </Text>
                <Text
                  variant="bodyMedium"
                  style={{
                    color: theme.colors.onSurface,
                    opacity: 0.7,
                    marginBottom: 8,
                  }}
                >
                  {exercise.description}
                </Text>
                <View className="flex-row gap-4">
                  {exercise.sets && (
                    <View className="flex-row items-center">
                      <Text variant="bodySmall" style={{ color: theme.colors.primary, fontWeight: '600' }}>
                        Sets: {exercise.sets}
                      </Text>
                    </View>
                  )}
                  {exercise.reps && (
                    <View className="flex-row items-center">
                      <Text variant="bodySmall" style={{ color: theme.colors.primary, fontWeight: '600' }}>
                        Reps: {exercise.reps}
                      </Text>
                    </View>
                  )}
                </View>
              </Card.Content>
            </Card>
          ))
        ) : (
          <View className="items-center justify-center py-8">
            <Text
              variant="titleMedium"
              style={{
                textAlign: 'center',
                color: theme.colors.onBackground,
              }}
            >
              No exercises found for this type
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

