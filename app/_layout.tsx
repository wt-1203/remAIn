import { NotoSansJP_400Regular, NotoSansJP_700Bold, useFonts } from '@expo-google-fonts/noto-sans-jp';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import '../config/i18n';
import { useAuthStore } from '../stores/authStore';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_700Bold,
  });

  const { initialize } = useAuthStore();

  useEffect(() => {
    const unsub = initialize();
    return () => unsub();
  }, []);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="core" />
      <Stack.Screen name="main" />
      <Stack.Screen name="diagnostics" />
      <Stack.Screen name="account" />
    </Stack>
  );
}
