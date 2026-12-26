import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import Colors from '@/constants/Colors';
import { Radius } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';

const HERO_HALL_IMG = require('../assets/images/mun/committee-hall-hero.jpg');
const STICKER_SPEAKING = require('../assets/images/mun/sticker-speaking.jpg');
const STICKER_RESEARCH = require('../assets/images/mun/sticker-research.jpg');
const STICKER_NEGOTIATION = require('../assets/images/mun/sticker-negotiation.jpg');

interface IllustrationProps {
  size?: number;
}

/**
 * Editorial illustration of a modern Model UN committee hall.
 */
export function CommitteeRoomIllustration() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  return (
    <View
      style={[
        styles.heroFrame,
        {
          borderColor: theme.border,
          backgroundColor: theme.surface,
        },
      ]}>
      <Image
        source={HERO_HALL_IMG}
        style={styles.heroImage}
        resizeMode="cover"
        accessibilityLabel="Illustration of a Model United Nations committee hall"
      />
    </View>
  );
}

/** Die-cut sticker — Public Speaking */
export function SpeakingIllustration({ size = 76 }: IllustrationProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  return (
    <View
      style={[
        styles.stickerFrame,
        {
          width: size,
          height: size,
          borderColor: theme.border,
          backgroundColor: '#FFFFFF',
        },
      ]}>
      <Image
        source={STICKER_SPEAKING}
        style={styles.stickerImage}
        resizeMode="contain"
        accessibilityLabel="Public speaking podium sticker"
      />
    </View>
  );
}

/** Die-cut sticker — Research & Writing */
export function ResearchIllustration({ size = 76 }: IllustrationProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  return (
    <View
      style={[
        styles.stickerFrame,
        {
          width: size,
          height: size,
          borderColor: theme.border,
          backgroundColor: '#FFFFFF',
        },
      ]}>
      <Image
        source={STICKER_RESEARCH}
        style={styles.stickerImage}
        resizeMode="contain"
        accessibilityLabel="UN research dossier sticker"
      />
    </View>
  );
}

/** Die-cut sticker — Negotiation & Consensus */
export function NegotiationIllustration({ size = 76 }: IllustrationProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  return (
    <View
      style={[
        styles.stickerFrame,
        {
          width: size,
          height: size,
          borderColor: theme.border,
          backgroundColor: '#FFFFFF',
        },
      ]}>
      <Image
        source={STICKER_NEGOTIATION}
        style={styles.stickerImage}
        resizeMode="contain"
        accessibilityLabel="Diplomatic negotiation placards and gavel sticker"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  heroFrame: {
    width: '100%',
    maxWidth: 440,
    aspectRatio: 16 / 9,
    borderRadius: Radius,
    borderWidth: 1,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  stickerFrame: {
    borderRadius: Radius,
    borderWidth: 1,
    padding: 4,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stickerImage: {
    width: '100%',
    height: '100%',
  },
});
