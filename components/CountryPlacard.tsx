import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View, ViewStyle } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface Delegation {
  code: string;
  name: string;
  shortName?: string;
  stripes: [string, string, string];
  orientation?: 'horizontal' | 'vertical';
}

export const SAMPLE_DELEGATIONS: Delegation[] = [
  { code: 'EE', name: 'Republic of Estonia', shortName: 'Estonia', stripes: ['#0072CE', '#101828', '#FFFFFF'] },
  { code: 'JP', name: 'Japan', shortName: 'Japan', stripes: ['#FFFFFF', '#BC002D', '#FFFFFF'], orientation: 'vertical' },
  { code: 'KE', name: 'Republic of Kenya', shortName: 'Kenya', stripes: ['#101828', '#BB0000', '#006600'] },
  { code: 'BR', name: 'Federative Republic of Brazil', shortName: 'Brazil', stripes: ['#009C3B', '#FFDF00', '#002776'] },
  { code: 'DE', name: 'Federal Republic of Germany', shortName: 'Germany', stripes: ['#101828', '#DD0000', '#FFCE00'] },
  { code: 'FR', name: 'French Republic', shortName: 'France', stripes: ['#0055A4', '#FFFFFF', '#EF4135'], orientation: 'vertical' },
  { code: 'IN', name: 'Republic of India', shortName: 'India', stripes: ['#FF9933', '#FFFFFF', '#138808'] },
  { code: 'EG', name: 'Arab Republic of Egypt', shortName: 'Egypt', stripes: ['#CE1126', '#FFFFFF', '#101828'] },
  { code: 'NO', name: 'Kingdom of Norway', shortName: 'Norway', stripes: ['#BA0C2F', '#00205B', '#BA0C2F'] },
  { code: 'CL', name: 'Republic of Chile', shortName: 'Chile', stripes: ['#0039A6', '#FFFFFF', '#D52B1E'] },
];

interface CountryPlacardProps {
  delegation: Delegation;
  size?: 'compact' | 'large';
  raised?: boolean;
  subtitle?: string;
  style?: ViewStyle;
}

export function CountryPlacard({
  delegation,
  size = 'compact',
  raised = false,
  subtitle,
  style,
}: CountryPlacardProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const reducedMotion = useReducedMotion();
  const liftY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reducedMotion) {
      liftY.setValue(0);
      return;
    }
    if (raised) {
      Animated.sequence([
        Animated.spring(liftY, {
          toValue: -6,
          speed: 22,
          bounciness: 6,
          useNativeDriver: true,
        }),
        Animated.spring(liftY, {
          toValue: 0,
          speed: 18,
          bounciness: 5,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [raised, reducedMotion, liftY]);

  const isLarge = size === 'large';
  const isVertical = delegation.orientation === 'vertical';

  return (
    <Animated.View
      style={[
        styles.placard,
        isLarge && styles.placardLarge,
        {
          backgroundColor: theme.surface,
          borderColor: raised ? theme.accent : theme.border,
          transform: [{ translateY: liftY }],
        },
        style,
      ]}>
      {/* Geometric Painted Flag Emblem (No Emoji) */}
      <View
        style={[
          styles.flagFrame,
          isLarge && styles.flagFrameLarge,
          {
            borderColor: theme.border,
            flexDirection: isVertical ? 'row' : 'column',
          },
        ]}>
        <View style={[styles.stripe, { backgroundColor: delegation.stripes[0] }]} />
        <View style={[styles.stripe, { backgroundColor: delegation.stripes[1] }]} />
        <View style={[styles.stripe, { backgroundColor: delegation.stripes[2] }]} />
      </View>

      <View style={styles.textWrap}>
        <View style={styles.topRow}>
          <Text
            style={[
              styles.code,
              {
                color: theme.textSecondary,
                borderColor: theme.border,
                backgroundColor: theme.surfaceAlt,
              },
            ]}>
            {delegation.code}
          </Text>
          {subtitle ? (
            <Text style={[styles.subtitle, { color: theme.textSecondary }]} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <Text
          style={[
            styles.name,
            isLarge && styles.nameLarge,
            { color: theme.text },
          ]}
          numberOfLines={1}>
          {delegation.name}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  placard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 12,
    minHeight: 44,
  },
  placardLarge: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 16,
  },
  flagFrame: {
    width: 30,
    height: 20,
    borderRadius: 3,
    borderWidth: 1,
    overflow: 'hidden',
  },
  flagFrameLarge: {
    width: 44,
    height: 30,
    borderRadius: 4,
  },
  stripe: {
    flex: 1,
  },
  textWrap: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  code: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
    borderWidth: 1,
    overflow: 'hidden',
  },
  subtitle: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
  },
  name: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  nameLarge: {
    fontSize: TypeScale.title,
  },
});
