import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';
import { AppPreferencesProvider } from '@/context/AppPreferencesContext';
import { SessionProvider } from '@/context/SessionContext';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  anchor: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    if (!document.getElementById('munbuddy-google-fonts')) {
      const link = document.createElement('link');
      link.id = 'munbuddy-google-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  if (!loaded) {
    return null;
  }

  return (
    <AppPreferencesProvider>
      <SessionProvider>
        <RootLayoutNav />
      </SessionProvider>
    </AppPreferencesProvider>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ animation: 'fade_from_bottom' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="flow/[stepId]"
          options={{
            title: 'Committee Step',
            headerBackTitle: 'Flow',
          }}
        />
        <Stack.Screen
          name="glossary"
          options={{
            title: 'MUN Glossary & Etiquette',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="search"
          options={{
            title: 'Search MUNbuddy',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="kit"
          options={{
            title: 'My Conference Kit',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', title: 'About MUNbuddy' }}
        />
      </Stack>
    </ThemeProvider>
  );
}
