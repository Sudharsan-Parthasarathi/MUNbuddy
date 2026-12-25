import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';

interface TimerRingProps {
  remaining: number;
  total: number;
  label: string;
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function TimerRing({ remaining, total, label }: TimerRingProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  const progress = total > 0 ? Math.max(0, Math.min(1, remaining / total)) : 0;
  const isRed = remaining <= 5;
  const isAmber = remaining > 5 && remaining <= 15;

  const ringColor = isRed
    ? theme.againstRed
    : isAmber
      ? theme.warningAmber
      : theme.accent;

  const statusText =
    remaining === 0
      ? 'TIME ELAPSED'
      : isRed
        ? 'FINAL 5 SECONDS'
        : isAmber
          ? '15-SECOND WARNING'
          : label.toUpperCase();

  // SVG Ring for Web (crisp steady drain), precision horizontal track for Native (no extra native SVG dep required)
  const size = 184;
  const strokeWidth = 8;
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - progress);

  return (
    <View style={styles.wrap}>
      {Platform.OS === 'web' ? (
        <View style={[styles.svgContainer, { width: size, height: size }]}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            style={{ transform: 'rotate(-90deg)' }}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={theme.border}
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={ringColor}
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference}`}
              strokeDashoffset={`${dashOffset}`}
              strokeLinecap="butt"
              style={{ transition: 'stroke-dashoffset 0.25s linear, stroke 0.2s ease' }}
            />
          </svg>
          <View style={styles.centerOverlay}>
            <Text style={[styles.clock, { color: ringColor }]}>
              {formatClock(remaining)}
            </Text>
            <Text style={[styles.status, { color: theme.textSecondary }]}>
              {statusText}
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.nativeWrap}>
          <Text style={[styles.clock, { color: ringColor }]}>
            {formatClock(remaining)}
          </Text>
          <Text style={[styles.status, { color: theme.textSecondary }]}>
            {statusText}
          </Text>
          <View style={[styles.barTrack, { backgroundColor: theme.border }]}>
            <View
              style={[
                styles.barFill,
                {
                  width: `${Math.round(progress * 100)}%`,
                  backgroundColor: ringColor,
                },
              ]}
            />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  svgContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  clock: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.display,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  status: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    marginTop: 4,
    letterSpacing: 0.4,
    textAlign: 'center',
  },
  nativeWrap: {
    width: '100%',
    alignItems: 'center',
  },
  barTrack: {
    width: '100%',
    height: 8,
    borderRadius: Radius,
    marginTop: 16,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: Radius,
  },
});
