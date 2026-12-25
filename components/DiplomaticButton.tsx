import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type Variant = 'primary' | 'secondary' | 'ghost' | 'for' | 'against';

interface DiplomaticButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export function DiplomaticButton({
  label,
  onPress,
  variant = 'secondary',
  disabled = false,
  style,
  accessibilityLabel,
}: DiplomaticButtonProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const reducedMotion = useReducedMotion();
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) => {
    if (reducedMotion || disabled) return;
    Animated.timing(scale, {
      toValue: value,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const bgColor = disabled
    ? theme.disabledBg
    : variant === 'primary'
      ? theme.accent
      : variant === 'for'
        ? theme.forGreen
        : variant === 'against'
          ? theme.againstRed
          : variant === 'ghost'
            ? 'transparent'
            : theme.surface;

  const borderColor = disabled
    ? theme.border
    : variant === 'primary'
      ? theme.accent
      : variant === 'for'
        ? theme.forGreen
        : variant === 'against'
          ? theme.againstRed
          : variant === 'ghost'
            ? 'transparent'
            : theme.border;

  const textColor = disabled
    ? theme.disabledText
    : variant === 'primary' || variant === 'for' || variant === 'against'
      ? '#FFFFFF'
      : theme.text;

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled }}
        onPress={onPress}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        style={[
          styles.button,
          {
            backgroundColor: bgColor,
            borderColor,
          },
        ]}>
        <Text style={[styles.label, { color: textColor }]} numberOfLines={1}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
});
