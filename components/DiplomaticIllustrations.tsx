import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';

interface IllustrationProps {
  size?: number;
}

/**
 * Architectural line drawing of a UN Committee Hall:
 * Dais table + podium at top, curved delegate benches with raised placards below.
 */
export function CommitteeRoomIllustration() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const ink = theme.text;
  const muted = theme.border;
  const accent = theme.accent;

  if (Platform.OS !== 'web') {
    return (
      <View
        style={[
          styles.nativeHeroBox,
          { borderColor: theme.border, backgroundColor: theme.surface },
        ]}>
        <View style={[styles.nativeDais, { borderColor: ink }]}>
          <Text style={[styles.nativeTinyLabel, { color: ink }]}>DAIS · CHAIR</Text>
        </View>
        <View style={[styles.nativePodium, { borderColor: accent }]} />
        <View style={styles.nativeDesksRow}>
          {['EE', 'JP', 'KE', 'BR', 'DE'].map((c, idx) => (
            <View
              key={c}
              style={[
                styles.nativeDesk,
                {
                  borderColor: idx === 2 ? accent : theme.border,
                  backgroundColor:
                    idx === 2 ? theme.accentSubtle : theme.background,
                },
              ]}>
              <Text
                style={[
                  styles.nativeTinyLabel,
                  { color: idx === 2 ? accent : theme.textSecondary },
                ]}>
                {c}
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.heroSvgWrap}>
      <svg
        width="100%"
        height="156"
        viewBox="0 0 360 156"
        fill="none"
        role="img"
        aria-label="Line illustration of a Model UN committee hall">
        {/* Room frame */}
        <rect
          x="6"
          y="6"
          width="348"
          height="144"
          rx="6"
          stroke={muted}
          strokeWidth="1.5"
        />
        {/* Dais desk */}
        <rect
          x="104"
          y="20"
          width="152"
          height="24"
          rx="3"
          stroke={ink}
          strokeWidth="1.75"
        />
        {/* Chair + Vice-chair circles behind dais */}
        <circle cx="150" cy="32" r="5" stroke={ink} strokeWidth="1.5" />
        <circle cx="180" cy="32" r="6" stroke={accent} strokeWidth="1.75" />
        <circle cx="210" cy="32" r="5" stroke={ink} strokeWidth="1.5" />
        {/* Small gavel on dais */}
        <line x1="226" y1="27" x2="238" y2="35" stroke={ink} strokeWidth="1.75" />
        <line x1="234" y1="24" x2="241" y2="30" stroke={ink} strokeWidth="2.2" />

        {/* Speaker's Podium */}
        <rect
          x="166"
          y="58"
          width="28"
          height="16"
          rx="2"
          stroke={accent}
          strokeWidth="1.75"
        />
        <line x1="180" y1="53" x2="180" y2="58" stroke={accent} strokeWidth="1.5" />

        {/* Curved delegate arcs */}
        <path
          d="M 52 94 Q 180 124 308 94"
          stroke={ink}
          strokeWidth="1.75"
          fill="none"
        />
        <path
          d="M 34 122 Q 180 154 326 122"
          stroke={muted}
          strokeWidth="1.5"
          fill="none"
        />

        {/* Delegate placards along first arc */}
        <rect x="74" y="84" width="18" height="10" rx="1.5" stroke={ink} strokeWidth="1.5" />
        <rect x="122" y="95" width="18" height="10" rx="1.5" stroke={ink} strokeWidth="1.5" />
        {/* Raised placard in accent blue */}
        <rect
          x="171"
          y="91"
          width="18"
          height="12"
          rx="1.5"
          stroke={accent}
          strokeWidth="2"
        />
        <line x1="180" y1="103" x2="180" y2="110" stroke={accent} strokeWidth="1.75" />
        <rect x="220" y="95" width="18" height="10" rx="1.5" stroke={ink} strokeWidth="1.5" />
        <rect x="268" y="84" width="18" height="10" rx="1.5" stroke={ink} strokeWidth="1.5" />
      </svg>
    </View>
  );
}

/** Podium & microphone line icon — Public Speaking */
export function SpeakingIllustration({ size = 44 }: IllustrationProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  if (Platform.OS !== 'web') {
    return (
      <View style={[styles.nativeIconBox, { borderColor: theme.border }]}>
        <Text style={[styles.nativeIconCode, { color: theme.accent }]}>SPK</Text>
      </View>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <rect x="11" y="18" width="22" height="5" rx="1.5" stroke={theme.text} strokeWidth="1.75" />
      <path d="M15 23 L13 38 H31 L29 23" stroke={theme.text} strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M22 18 V12" stroke={theme.accent} strokeWidth="1.75" />
      <circle cx="22" cy="9" r="3" stroke={theme.accent} strokeWidth="1.75" />
      <path d="M28 8 C30 9.5 30 12.5 28 14" stroke={theme.accent} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Resolution dossier line icon — Research & Writing */
export function ResearchIllustration({ size = 44 }: IllustrationProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  if (Platform.OS !== 'web') {
    return (
      <View style={[styles.nativeIconBox, { borderColor: theme.border }]}>
        <Text style={[styles.nativeIconCode, { color: theme.accent }]}>DOC</Text>
      </View>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <rect x="9" y="6" width="24" height="32" rx="2.5" stroke={theme.text} strokeWidth="1.75" />
      <line x1="14" y1="13" x2="27" y2="13" stroke={theme.accent} strokeWidth="1.75" />
      <line x1="14" y1="19" x2="28" y2="19" stroke={theme.text} strokeWidth="1.5" />
      <line x1="14" y1="24" x2="28" y2="24" stroke={theme.text} strokeWidth="1.5" />
      <line x1="14" y1="29" x2="22" y2="29" stroke={theme.text} strokeWidth="1.5" />
      <circle cx="31" cy="31" r="5" fill={theme.surface} stroke={theme.accent} strokeWidth="1.75" />
      <line x1="34.5" y1="34.5" x2="38" y2="38" stroke={theme.accent} strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

/** Raised placards & gavel line icon — Negotiation & Teamwork */
export function NegotiationIllustration({ size = 44 }: IllustrationProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  if (Platform.OS !== 'web') {
    return (
      <View style={[styles.nativeIconBox, { borderColor: theme.border }]}>
        <Text style={[styles.nativeIconCode, { color: theme.accent }]}>NEG</Text>
      </View>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      {/* Left placard */}
      <rect x="5" y="10" width="15" height="11" rx="2" stroke={theme.text} strokeWidth="1.75" />
      <line x1="12.5" y1="21" x2="12.5" y2="35" stroke={theme.text} strokeWidth="1.75" />
      {/* Right placard in accent */}
      <rect x="24" y="8" width="15" height="11" rx="2" stroke={theme.accent} strokeWidth="1.75" />
      <line x1="31.5" y1="19" x2="31.5" y2="35" stroke={theme.accent} strokeWidth="1.75" />
      {/* Connecting agreement arc */}
      <path d="M16 29 Q22 25 28 29" stroke={theme.text} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const styles = StyleSheet.create({
  heroSvgWrap: {
    width: '100%',
    maxWidth: 380,
  },
  nativeHeroBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    gap: 10,
    alignItems: 'center',
  },
  nativeDais: {
    borderWidth: 1.5,
    borderRadius: 4,
    paddingHorizontal: 18,
    paddingVertical: 5,
  },
  nativePodium: {
    width: 24,
    height: 12,
    borderWidth: 1.5,
    borderRadius: 2,
  },
  nativeDesksRow: {
    flexDirection: 'row',
    gap: 6,
  },
  nativeDesk: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  nativeTinyLabel: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  nativeIconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nativeIconCode: {
    fontFamily: FontFamily.mono,
    fontSize: 12,
    fontWeight: '700',
  },
});
