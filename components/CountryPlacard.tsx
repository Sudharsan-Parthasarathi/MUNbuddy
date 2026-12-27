import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View, ViewStyle } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { FlagSvg } from '@/components/FlagSvg';
import { UN_COUNTRY_BY_CODE, UNCountry } from '@/data/unCountries';

export interface Delegation {
  code: string;
  name: string;
  shortName?: string;
  isObserver?: boolean;
}

export const SAMPLE_DELEGATIONS: Delegation[] = [
  'EE',
  'JP',
  'KE',
  'BR',
  'DE',
  'FR',
  'IN',
  'EG',
  'NO',
  'NP',
]
  .map((code) => UN_COUNTRY_BY_CODE[code])
  .filter((c): c is UNCountry => Boolean(c));

interface CountryPlacardProps {
  delegation: Delegation;
  size?: 'compact' | 'large' | 'projector';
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
  const isProjector = size === 'projector';
  const flagHeight = isProjector ? 54 : isLarge ? 36 : 22;

  return (
    <Animated.View
      style={[
        styles.placard,
        isLarge && styles.placardLarge,
        isProjector && styles.placardProjector,
        {
          backgroundColor: theme.surface,
          borderColor: raised ? theme.accent : theme.border,
          transform: [{ translateY: liftY }],
        },
        style,
      ]}>
      <FlagSvg code={delegation.code} height={flagHeight} />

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
          {delegation.isObserver && (
            <View
              style={[
                styles.observerPill,
                {
                  backgroundColor: theme.warningAmberBg,
                  borderColor: theme.warningAmber,
                },
              ]}>
              <Text
                style={[styles.observerText, { color: theme.warningAmber }]}>
                OBSERVER STATE
              </Text>
            </View>
          )}
          {subtitle ? (
            <Text
              style={[styles.subtitle, { color: theme.textSecondary }]}
              numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <Text
          style={[
            styles.name,
            isLarge && styles.nameLarge,
            isProjector && styles.nameProjector,
            { color: theme.text },
          ]}
          numberOfLines={isProjector ? 2 : 1}>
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
    minHeight: 48,
  },
  placardLarge: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 14,
  },
  placardProjector: {
    paddingHorizontal: 24,
    paddingVertical: 18,
    gap: 20,
  },
  textWrap: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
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
  observerPill: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
    borderWidth: 1,
  },
  observerText: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  subtitle: {
    fontFamily: FontFamily.mono,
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
  nameProjector: {
    fontSize: 32,
  },
});
