import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, ScrollView, TouchableOpacity, View } from 'react-native';
import { Card, Searchbar, Text, useTheme } from 'react-native-paper';

export default function ExercisesScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState('');

  const bodyParts = [
    { title: 'Chest', subtitle: 'Build upper body strength', cover: 'https://images.unsplash.com/photo-1690731033723-ad718c6e585a?auto=format&fit=crop&q=80&w=2940' },
    { title: 'Back', subtitle: 'Develop a strong and wide back', cover: 'https://images.unsplash.com/photo-1544136476-3f7c73174e32?auto=format&fit=crop&q=80&w=3732' },
    { title: 'Legs', subtitle: 'Train for power and endurance', cover: 'https://images.unsplash.com/photo-1541600383005-565c949cf777?auto=format&fit=crop&q=60&w=900' },
    { title: 'Arms', subtitle: 'Tone your biceps and triceps', cover: 'https://plus.unsplash.com/premium_photo-1682094584009-d09887023db5?auto=format&fit=crop&q=60&w=900' },
    { title: 'Shoulders', subtitle: 'Build strong, defined shoulders', cover: 'https://images.unsplash.com/photo-1633354129320-163fb10dd288?auto=format&fit=crop&q=60&w=900' },
    { title: 'Abs', subtitle: 'Strengthen your core muscles', cover: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=2000' },
    { title: 'Cardio', subtitle: 'Boost stamina and burn calories', cover: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&q=80&w=2000' },
    { title: 'Full Body', subtitle: 'Engage every muscle group', cover: 'https://images.unsplash.com/photo-1594737625785-cff388d2a23a?auto=format&fit=crop&q=80&w=2000' },
    { title: 'Stretching', subtitle: 'Improve mobility and recovery', cover: 'https://images.unsplash.com/photo-1605296867724-fa87a8ef53fd?auto=format&fit=crop&q=80&w=2000' },
  ];
  

  const filteredBodyParts = bodyParts.filter((bodyPart) =>
    bodyPart.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bodyPart.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const PaperCard = ({ title, subtitle, cover }: { title: string; subtitle: string; cover: string }) => (
    <TouchableOpacity
      className="w-11/12 my-3 self-center"
      onPress={() => router.push(`/exercises/${encodeURIComponent(title)}`)}
      activeOpacity={0.8}
    >
      <Card mode="elevated" style={{ borderRadius: 16, overflow: 'hidden' }}>
        <ImageBackground
          source={{ uri: cover }}
          className="h-48 justify-end"
          imageStyle={{ borderRadius: 16 }}
        >
          <View
            style={{
              backgroundColor: 'rgba(0,0,0,0.4)',
              padding: 12,
            }}
          >
            <Text
              variant="titleLarge"
              style={{
                color: 'white',
                fontWeight: 'bold',
              }}
            >
              {title}
            </Text>
            <Text
              variant="bodyMedium"
              style={{
                color: 'white',
                opacity: 0.9,
              }}
            >
              {subtitle}
            </Text>
          </View>
        </ImageBackground>
      </Card>
    </TouchableOpacity>
  );

  return (
    <ScrollView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <View className="w-11/12 self-center mt-3">
        <Searchbar
          placeholder="Search exercises..."
          onChangeText={setSearchQuery}
          value={searchQuery}
        />
      </View>

      {filteredBodyParts.length > 0 ? (
        filteredBodyParts.map((bodyPart) => (
          <PaperCard
            key={bodyPart.title}
            title={bodyPart.title}
            subtitle={bodyPart.subtitle}
            cover={bodyPart.cover}
          />
        ))
      ) : (
        <Text
          variant="titleMedium"
          style={{
            textAlign: 'center',
            marginTop: 20,
            color: theme.colors.onBackground,
          }}
        >
          No exercises found 😕
        </Text>
      )}
    </ScrollView>
  );
}
