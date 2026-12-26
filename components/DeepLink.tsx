import React, { useEffect, useState } from 'react';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';

export interface CrossLinkItem {
  label: string;
  href: Href;
}

interface DeepLinkListProps {
  links: CrossLinkItem[];
  heading?: string;
}

export function DeepLinkList({ links, heading }: DeepLinkListProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  if (!links.length) return null;

  return (
    <View style={styles.wrap}>
      {heading ? (
        <Text style={[styles.heading, { color: theme.textSecondary }]}>
          {heading}
        </Text>
      ) : null}
      <View style={styles.row}>
        {links.map((link) => (
          <Pressable
            key={`${link.label}-${String(link.href)}`}
            accessibilityRole="link"
            onPress={() => router.push(link.href)}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: pressed ? theme.accentSubtle : theme.surface,
                borderColor: theme.accent,
              },
            ]}>
            <Text style={[styles.chipText, { color: theme.accent }]}>
              {link.label} →
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

interface ReturnBannerProps {
  from?: string;
  pinned?: boolean;
}

export function ReturnBanner({ from, pinned = false }: ReturnBannerProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(false);
  }, [from]);

  if (!from || dismissed) return null;

  const content = (
    <View
      style={[
        styles.returnWrap,
        pinned && styles.returnWrapPinned,
        {
          backgroundColor: theme.accentSubtle,
          borderColor: theme.accent,
        },
      ]}>
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setDismissed(true);
          router.back();
        }}
        style={styles.returnMainBtn}>
        <Text style={[styles.returnText, { color: theme.accent }]}>
          ← Back to {from}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Dismiss back banner"
        onPress={() => setDismissed(true)}
        style={[styles.dismissBtn, { borderLeftColor: theme.accent }]}>
        <Text style={[styles.dismissText, { color: theme.accent }]}>×</Text>
      </Pressable>
    </View>
  );

  if (!pinned) return content;

  return (
    <View
      style={[
        styles.pinnedBar,
        {
          backgroundColor: theme.surface,
          borderBottomColor: theme.border,
        },
      ]}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
    marginTop: 8,
  },
  heading: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: Radius,
    justifyContent: 'center',
  },
  chipText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  returnWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Radius,
    alignSelf: 'flex-start',
    marginBottom: 16,
    overflow: 'hidden',
  },
  returnWrapPinned: {
    marginBottom: 0,
  },
  pinnedBar: {
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  returnMainBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  returnText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  dismissBtn: {
    minWidth: 44,
    minHeight: 44,
    borderLeftWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dismissText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
});
