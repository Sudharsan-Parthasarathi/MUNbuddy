import React from 'react';
import { Link, usePathname, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

const NAV_ITEMS: { label: string; href: Href; match: string[] }[] = [
  { label: 'Flow of Debate', href: '/', match: ['/', '/index'] },
  { label: 'Rules', href: '/rules', match: ['/rules'] },
  { label: 'Points & Motions', href: '/motions', match: ['/motions'] },
  { label: 'Docs & Clauses', href: '/docs', match: ['/docs'] },
  { label: 'Timer & Quorum', href: '/timer', match: ['/timer'] },
];

export function WebTopNav() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const pathname = usePathname();

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.surface,
          borderBottomColor: theme.border,
        },
      ]}>
      <View style={styles.inner}>
        {/* Brand */}
        <Link href="/" asChild>
          <Pressable style={styles.brand}>
            <View style={[styles.logoMark, { backgroundColor: '#0B3B6E' }]}>
              <Text style={styles.logoText}>MB</Text>
            </View>
            <View>
              <View style={styles.brandRow}>
                <Text style={[styles.brandName, { color: theme.text }]}>
                  MUNbuddy
                </Text>
                <View
                  style={[
                    styles.editionPill,
                    { backgroundColor: theme.surfaceAlt },
                  ]}>
                  <Text style={[styles.editionText, { color: theme.tint }]}>
                    UNA-USA
                  </Text>
                </View>
              </View>
            </View>
          </Pressable>
        </Link>

        {/* Links */}
        <View style={styles.navLinks}>
          {NAV_ITEMS.map((item) => {
            const active = item.match.includes(pathname);
            return (
              <Link key={item.label} href={item.href} asChild>
                <Pressable
                  style={({ hovered }: any) => [
                    styles.navBtn,
                    active && { backgroundColor: theme.tint },
                    !active && hovered && { backgroundColor: theme.surfaceAlt },
                  ]}>
                  <Text
                    style={[
                      styles.navText,
                      {
                        color: active ? '#FFFFFF' : theme.textSecondary,
                      },
                    ]}>
                    {item.label}
                  </Text>
                </Pressable>
              </Link>
            );
          })}
        </View>

        {/* Right Info Button */}
        <Link href="/modal" asChild>
          <Pressable
            style={({ hovered }: any) => [
              styles.aboutBtn,
              {
                borderColor: theme.border,
                backgroundColor: hovered ? theme.surfaceAlt : 'transparent',
              },
            ]}>
            <Text style={[styles.aboutText, { color: theme.textSecondary }]}>
              About
            </Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: 1,
    width: '100%',
  },
  inner: {
    maxWidth: 1100,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 28,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoMark: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandName: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  editionPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  editionText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  navBtn: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 9,
  },
  navText: {
    fontSize: 13,
    fontWeight: '600',
  },
  aboutBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  aboutText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
