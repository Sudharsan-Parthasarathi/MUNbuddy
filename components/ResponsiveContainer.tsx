import React from 'react';
import { Platform, StyleSheet, useWindowDimensions, View, ViewStyle } from 'react-native';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  maxWidth?: number;
}

export function useResponsive() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;
  const isTablet = width >= 640 && width < 900;
  const isWide = width >= 768;
  return { width, isDesktop, isTablet, isWide };
}

export function ResponsiveContainer({
  children,
  style,
  maxWidth = 1100,
}: ResponsiveContainerProps) {
  const { isWide } = useResponsive();
  return (
    <View
      style={[
        styles.outer,
        {
          maxWidth,
          paddingHorizontal: isWide ? 28 : 16,
        },
        style,
      ]}>
      {children}
    </View>
  );
}

export function cardShadow(isDark: boolean): ViewStyle {
  if (Platform.OS === 'web') {
    return {
      // @ts-ignore web boxShadow
      boxShadow: isDark
        ? '0 2px 12px rgba(0, 0, 0, 0.35)'
        : '0 2px 12px rgba(15, 23, 42, 0.06)',
    };
  }
  return {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: isDark ? 0.3 : 0.06,
    shadowRadius: 6,
    elevation: 2,
  };
}

const styles = StyleSheet.create({
  outer: {
    width: '100%',
    alignSelf: 'center',
  },
});
