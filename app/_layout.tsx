import { Stack } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { Geist_400Regular, Geist_500Medium, Geist_600SemiBold, Geist_700Bold, } from '@expo-google-fonts/geist';
import {GeistMono_500Medium, GeistMono_600SemiBold, } from '@expo-google-fonts/geist-mono';
import * as SplashScreen from 'expo-splash-screen';

const queryClient = new QueryClient();
SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
    Geist_700Bold,
    GeistMono_500Medium,
    GeistMono_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);
  if (!fontsLoaded && !fontError) return null;
  return (
    
    <GestureHandlerRootView style={{flex: 1}}>
      <QueryClientProvider client={queryClient}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{headerShown: false }}/>
        </Stack>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}



