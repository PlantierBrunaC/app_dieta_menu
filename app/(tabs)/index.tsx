import { Image } from 'expo-image';
import { StyleSheet, Pressable, View } from 'react-native';
import { useEffect, useState } from 'react';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FloatingActionButton } from '@/components/FloatingActionButton';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  // relógio em tempo real
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // botões de refeição
  const meals = [
    "Café da manhã",
    "Almoço",
    "Lanche da tarde",
    "Pré-treino",
    "Jantar",
  ];

  return (
    <ThemedView style={styles.screen}>
      <ParallaxScrollView
        headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
        headerImage={
          <Image
            source={require('@/assets/images/apple-3d.png')}
            style={styles.appleLogo}
          />
        }
      >
        {/* título */}
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">Welcome!</ThemedText>
          <HelloWave />
        </ThemedView>

        {/* relógio */}
        <ThemedText style={styles.clockText}>
          Agora é {formattedTime}
        </ThemedText>

        {/* botões de refeições */}
        <View style={styles.mealButtonsContainer}>
          {meals.map((meal) => (
            <Pressable
              key={meal}
              style={styles.mealButton}
              onPress={() => console.log("Selecionou:", meal)}
            >
              <ThemedText type="defaultSemiBold" style={styles.mealButtonText}>
                {meal}
              </ThemedText>
            </Pressable>
          ))}
        </View>

      </ParallaxScrollView>

      {/* Botão flutuante no canto inferior direito */}
      <FloatingActionButton onPress={() => router.push('/modal')} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  /* HEADER reduzido */
appleLogo: {
  height: 260,            // bem grande
  width: 260,
  position: "absolute",
  bottom: -130,           // metade pra baixo, esconde a parte de baixo
  left: -40,              // corta um pedaço do lado esquerdo
  opacity: 0.95,
},


  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },

  clockText: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 12,
  },

  mealButtonsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },

  mealButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "#E0F2FE",
    borderWidth: 1,
    borderColor: "#bae6fd",
  },

  mealButtonText: {
    fontSize: 13,
  },
});
