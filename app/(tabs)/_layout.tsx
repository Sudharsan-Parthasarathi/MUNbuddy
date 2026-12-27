import { SymbolView } from 'expo-symbols';
import { Link, router, Tabs } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { useAppPreferences } from '@/context/AppPreferencesContext';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const { toggleTheme } = useAppPreferences();

  const renderHeaderActions = (includeAbout = false) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 6 }}>
      <Link href="/search" asChild>
        <Pressable
          accessibilityLabel="Search MUNbuddy"
          style={{
            minWidth: 44,
            minHeight: 44,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {({ pressed }) => (
            <SymbolView
              name={{
                ios: 'magnifyingglass',
                android: 'search',
                web: 'search',
              }}
              size={20}
              tintColor={theme.accent}
              style={{ opacity: pressed ? 0.5 : 1 }}
            />
          )}
        </Pressable>
      </Link>

      <Link href="/kit" asChild>
        <Pressable
          accessibilityLabel="My Conference Kit"
          style={{
            minWidth: 44,
            minHeight: 44,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {({ pressed }) => (
            <SymbolView
              name={{
                ios: 'bookmark',
                android: 'bookmark',
                web: 'bookmark',
              }}
              size={20}
              tintColor={theme.accent}
              style={{ opacity: pressed ? 0.5 : 1 }}
            />
          )}
        </Pressable>
      </Link>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          colorScheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
        }
        onPress={toggleTheme}
        style={({ pressed }) => ({
          minHeight: 44,
          paddingHorizontal: 10,
          marginHorizontal: 4,
          borderRadius: Radius,
          borderWidth: 1,
          borderColor: theme.border,
          backgroundColor: theme.background,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.65 : 1,
        })}>
        <Text
          style={{
            fontFamily: FontFamily.mono,
            fontSize: 12,
            fontWeight: '700',
            color: theme.text,
          }}>
          {colorScheme === 'dark' ? 'LIGHT' : 'DARK'}
        </Text>
      </Pressable>

      {includeAbout && (
        <Link href="/modal" asChild>
          <Pressable
            accessibilityLabel="About MUNbuddy"
            style={{
              minWidth: 44,
              minHeight: 44,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            {({ pressed }) => (
              <SymbolView
                name={{ ios: 'info.circle', android: 'info', web: 'info' }}
                size={20}
                tintColor={theme.accent}
                style={{ opacity: pressed ? 0.5 : 1 }}
              />
            )}
          </Pressable>
        </Link>
      )}
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        animation: 'fade',
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.tabIconDefault,
        tabBarLabelStyle: {
          fontFamily: FontFamily.body,
          fontSize: 12,
          lineHeight: 16,
          fontWeight: '600',
          marginBottom: 2,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: 1,
          height: 68,
          paddingTop: 4,
          paddingBottom: 8,
        },
        headerStyle: {
          backgroundColor: theme.surface,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
        },
        headerTitleStyle: {
          fontFamily: FontFamily.heading,
          fontSize: TypeScale.subhead,
          fontWeight: '600',
          color: theme.text,
        },
        headerTintColor: theme.text,
        headerShadowVisible: false,
        headerShown: true,
        headerRight: () => renderHeaderActions(false),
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
          headerRight: () => renderHeaderActions(true),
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

      {/* 3. SESSION (main live committee tool) */}
      <Tabs.Screen
        name="timer"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.navigate('/timer');
          },
        }}
        options={{
          title: 'Session',
          headerTitle: 'Live Session',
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

      {/* 4. MOTIONS */}
      <Tabs.Screen
        name="motions"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.navigate('/motions');
          },
        }}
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

      {/* 5. DOCS */}
      <Tabs.Screen
        name="docs"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.navigate('/docs');
          },
        }}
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

      {/* 6. RULES (last item on the right) */}
      <Tabs.Screen
        name="rules"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.navigate('/rules');
          },
        }}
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
  );
}
