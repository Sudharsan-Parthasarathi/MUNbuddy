import React from 'react';
import { Link, usePathname, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';

// Order matches bottom navigation bar: Home, Flow (2nd), Motions, Docs, Timer, Rules (last on the right)
const NAV_ITEMS: { label: string; href: Href; match: string[] }[] = [
  { label: 'Home', href: '/', match: ['/', '/index'] },
  { label: 'Flow', href: '/flow', match: ['/flow'] },
  { label: 'Motions', href: '/motions', match: ['/motions'] },
  { label: 'Docs', href: '/docs', match: ['/docs'] },
  { label: 'Timer', href: '/timer', match: ['/timer'] },
  { label: 'Rules', href: '/rules', match: ['/rules'] },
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
            <View style={[styles.logoMark, { backgroundColor: theme.accent }]}>
              <Text style={styles.logoText}>MB</Text>
            </View>
            <View style={styles.brandRow}>
              <Text style={[styles.brandName, { color: theme.text }]}>
                MUNbuddy
              </Text>
              <View
                style={[
                  styles.editionPill,
                  {
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                  },
                ]}>
                <Text style={[styles.editionText, { color: theme.textSecondary }]}>
                  UNA-USA
                </Text>
              </View>
            </View>
          </Pressable>
        </Link>

        {/* Links */}
        <View style={styles.navLinks}>
          {NAV_ITEMS.map((item) => {
            const active =
              item.match.includes(pathname) ||
              (item.href === '/flow' && pathname.startsWith('/flow'));
            return (
              <Link key={item.label} href={item.href} asChild>
                <Pressable
                  style={({ hovered }: any) => [
                    styles.navBtn,
                    active && { backgroundColor: theme.accent },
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
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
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
    width: 32,
    height: 32,
    borderRadius: Radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontFamily: FontFamily.mono,
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: TypeScale.caption,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandName: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  editionPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  editionText: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '600',
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  navBtn: {
    minHeight: 40,
    paddingHorizontal: 13,
    borderRadius: Radius,
    justifyContent: 'center',
  },
  navText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  aboutBtn: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: Radius,
    borderWidth: 1,
    justifyContent: 'center',
  },
  aboutText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    fontWeight: '600',
  },
});
