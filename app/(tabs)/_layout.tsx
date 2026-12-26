import { SymbolView } from 'expo-symbols';
import { Link, Tabs } from 'expo-router';
import { Platform, Pressable, View } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useResponsive } from '@/components/ResponsiveContainer';
import { WebTopNav } from '@/components/WebTopNav';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const { isWide } = useResponsive();
  const useDesktopNav = Platform.OS === 'web' && isWide;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {useDesktopNav && <WebTopNav />}
      <Tabs
        screenOptions={{
          animation: 'fade',
          tabBarActiveTintColor: theme.tint,
          tabBarInactiveTintColor: theme.tabIconDefault,
          tabBarStyle: useDesktopNav
            ? { display: 'none' }
            : {
                backgroundColor: theme.surface,
                borderTopColor: theme.border,
              },
          headerStyle: {
            backgroundColor: theme.surface,
          },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          headerShown: useDesktopNav ? false : useClientOnlyValue(false, true),
        }}>
        {/* 1. HOME (first screen when the app opens) */}
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            headerTitle: 'MUNbuddy',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{
                  ios: 'house',
                  android: 'home',
                  web: 'home',
                }}
                tintColor={color}
                size={22}
              />
            ),
            headerRight: () => (
              <Link href="/modal" asChild>
                <Pressable style={{ marginRight: 16 }}>
                  {({ pressed }) => (
                    <SymbolView
                      name={{ ios: 'info.circle', android: 'info', web: 'info' }}
                      size={22}
                      tintColor={theme.tint}
                      style={{ opacity: pressed ? 0.5 : 1 }}
                    />
                  )}
                </Pressable>
              </Link>
            ),
          }}
        />

        {/* 2. FLOW (second tab) */}
        <Tabs.Screen
          name="flow"
          options={{
            title: 'Flow',
            headerTitle: 'Flow of Debate',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{
                  ios: 'list.number',
                  android: 'format_list_numbered',
                  web: 'format_list_numbered',
                }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />

        {/* 3. MOTIONS */}
        <Tabs.Screen
          name="motions"
          options={{
            title: 'Motions',
            headerTitle: 'Points & Motions',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{
                  ios: 'hand.raised',
                  android: 'front_hand',
                  web: 'front_hand',
                }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />

        {/* 4. DOCS */}
        <Tabs.Screen
          name="docs"
          options={{
            title: 'Docs',
            headerTitle: 'Samples & Clauses',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{
                  ios: 'doc.text',
                  android: 'description',
                  web: 'description',
                }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />

        {/* 5. TIMER */}
        <Tabs.Screen
          name="timer"
          options={{
            title: 'Timer',
            headerTitle: 'Chair & Timer',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{
                  ios: 'timer',
                  android: 'timer',
                  web: 'timer',
                }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />

        {/* 6. RULES (must be the last item on the right) */}
        <Tabs.Screen
          name="rules"
          options={{
            title: 'Rules',
            headerTitle: 'Rules of Procedure',
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{
                  ios: 'book.closed',
                  android: 'menu_book',
                  web: 'menu_book',
                }}
                tintColor={color}
                size={22}
              />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
