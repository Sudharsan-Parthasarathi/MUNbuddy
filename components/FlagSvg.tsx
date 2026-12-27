import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { FLAG_SVGS } from '@/data/flagSvgs';
import { UN_COUNTRY_BY_CODE } from '@/data/unCountries';

interface FlagSvgProps {
  code: string;
  height?: number;
}

/**
 * Renders an accurate, offline SVG flag from flag-icons, preserving each country's
 * true proportions (including Nepal's non-rectangular double-pennant shape and
 * Switzerland / Holy See 1:1 square proportions).
 */
export function FlagSvg({ code, height = 24 }: FlagSvgProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const upper = code.toUpperCase();
  const svgXml = FLAG_SVGS[upper];
  const country = UN_COUNTRY_BY_CODE[upper];
  const isNepal = upper === 'NP';

  // Preserve true aspect ratio (default 4:3 from flag-icons, 1:1 for CH/VA, 0.82 for NP)
  const ratio = isNepal ? 0.85 : country?.aspectRatio === 1 ? 1 : 4 / 3;
  const width = Math.round(height * ratio);

  if (!svgXml) {
    return (
      <View
        style={[
          styles.fallback,
          {
            width,
            height,
            borderColor: theme.border,
            backgroundColor: theme.surfaceAlt,
          },
        ]}
      />
    );
  }

  if (Platform.OS === 'web') {
    const uri = `data:image/svg+xml;utf8,${encodeURIComponent(svgXml)}`;
    return (
      <View
        style={[
          styles.frame,
          !isNepal && {
            borderWidth: 1,
            borderColor: theme.border,
            borderRadius: 3,
          },
          { width, height },
        ]}>
        <img
          src={uri}
          alt={`${country?.name ?? upper} flag`}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            objectFit: 'contain',
          }}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.frame,
        !isNepal && {
          borderWidth: 1,
          borderColor: theme.border,
          borderRadius: 3,
        },
        { width, height },
      ]}>
      <SvgXml xml={svgXml} width={width} height={height} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallback: {
    borderWidth: 1,
    borderRadius: 3,
  },
});
