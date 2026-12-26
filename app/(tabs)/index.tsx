import React, { useEffect, useRef, useState } from 'react';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import {
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import {
  CommitteeRoomIllustration,
  NegotiationIllustration,
  ResearchIllustration,
  SpeakingIllustration,
} from '@/components/DiplomaticIllustrations';
import { RELIABLE_SOURCES } from '@/data/homeContent';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const FOUR_STEPS = [
  {
    step: '01',
    title: 'Get a country',
    text: 'Organizers assign you a country and a world topic.',
    icon: { ios: 'flag', android: 'flag', web: 'flag' } as const,
  },
  {
    step: '02',
    title: 'Research it',
    text: 'Learn what your country cares about and what it wants to improve.',
    icon: { ios: 'magnifyingglass', android: 'search', web: 'search' } as const,
  },
  {
    step: '03',
    title: 'Speak and negotiate',
    text: 'Give short speeches and talk with other countries to build agreement.',
    icon: {
      ios: 'bubble.left.and.bubble.right',
      android: 'forum',
      web: 'forum',
    } as const,
  },
  {
    step: '04',
    title: 'Write a solution',
    text: 'Team up to write a formal plan (called a resolution) and vote on it.',
    icon: {
      ios: 'doc.text',
      android: 'description',
      web: 'description',
    } as const,
  },
];

const HISTORY_POINTS = [
  {
    year: '1921',
    title: 'First student assembly',
    text: 'University of Oxford students held the earliest recorded simulation of the League of Nations (the global group before the UN), followed by Harvard in 1923.',
  },
  {
    year: '1947',
    title: 'First "Model UN"',
    text: 'After the UN began in 1945, Swarthmore College hosted the first recorded conference officially named Model United Nations.',
  },
  {
    year: '1953 to today',
    title: 'Worldwide',
    text: 'High school MUN grew after Harvard MUN began in 1953 and UNA-USA launched Global Classrooms in 1999, bringing MUN to students around the world.',
  },
];

export default function HomeScreen() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const reducedMotion = useReducedMotion();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [moreUN, setMoreUN] = useState(false);
  const [moreMUN, setMoreMUN] = useState(false);
  const [moreRoom, setMoreRoom] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const fadeAnim = useRef(new Animated.Value(reducedMotion ? 1 : 0)).current;

  useEffect(() => {
    if (reducedMotion) {
      fadeAnim.setValue(1);
      return;
    }
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 240,
      useNativeDriver: true,
    }).start();
  }, [reducedMotion, fadeAnim]);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const maxScroll = contentSize.height - layoutMeasurement.height;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    const ratio = Math.max(0, Math.min(1, contentOffset.y / maxScroll));
    setScrollProgress(ratio);
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      {/* Small reading progress line at the top */}
      <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
        <View
          style={[
            styles.progressFill,
            {
              backgroundColor: theme.accent,
              width: `${Math.round(scrollProgress * 100)}%`,
            },
          ]}
        />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        <ResponsiveContainer maxWidth={700}>
          <Animated.View style={{ opacity: fadeAnim }}>
            {/* 1. Welcome to MUN */}
            <View style={styles.heroSection}>
              <Text style={[styles.heroHeading, { color: theme.text }]}>
                Welcome to MUN
              </Text>
              <Text style={[styles.leadLine, { color: theme.textSecondary }]}>
                A calm, beginner-friendly guide to Model United Nations.
              </Text>
              <View style={styles.heroArtWrap}>
                <CommitteeRoomIllustration />
              </View>
            </View>

            {/* 2. What is the United Nations? */}
            <View style={[styles.section, { borderTopColor: theme.border }]}>
              <Text style={[styles.sectionHeading, { color: theme.text }]}>
                What is the United Nations?
              </Text>
              <Text style={[styles.body, { color: theme.text }]}>
                The United Nations (UN) is a real organization where nearly
                every country meets to solve world problems. Countries talk and
                work together on peace, health, human rights, and the
                environment.
              </Text>

              {moreUN && (
                <Text
                  style={[styles.extraDetail, { color: theme.textSecondary }]}>
                  Started in 1945 after World War II, the UN brings 193
                  countries together so nations can solve disagreements through
                  discussion instead of conflict.
                </Text>
              )}

              <Pressable
                accessibilityRole="button"
                onPress={() => setMoreUN((v) => !v)}
                style={styles.learnMoreBtn}>
                <Text style={[styles.learnMoreText, { color: theme.accent }]}>
                  {moreUN ? 'Show less' : 'Learn more'}
                </Text>
              </Pressable>
            </View>

            {/* 3. What is MUN? */}
            <View style={[styles.section, { borderTopColor: theme.border }]}>
              <Text style={[styles.sectionHeading, { color: theme.text }]}>
                What is MUN?
              </Text>
              <Text style={[styles.body, { color: theme.text }]}>
                Model United Nations (MUN) is a student version of the UN. You
                take on the role of a real country, discuss a global issue, and
                work with other students to find a shared plan.
              </Text>

              {moreMUN && (
                <Text
                  style={[styles.extraDetail, { color: theme.textSecondary }]}>
                  Instead of sharing your personal opinion, you speak for your
                  assigned country and look for solutions that other countries
                  can agree on too.
                </Text>
              )}

              <Pressable
                accessibilityRole="button"
                onPress={() => setMoreMUN((v) => !v)}
                style={styles.learnMoreBtn}>
                <Text style={[styles.learnMoreText, { color: theme.accent }]}>
                  {moreMUN ? 'Show less' : 'Learn more'}
                </Text>
              </Pressable>
            </View>

            {/* 4. What do you do there? */}
            <View style={[styles.section, { borderTopColor: theme.border }]}>
              <Text style={[styles.sectionHeading, { color: theme.text }]}>
                What do you do there?
              </Text>
              <Text style={[styles.body, { color: theme.textSecondary }]}>
                Every MUN conference moves through four simple steps.
              </Text>

              <View
                style={[
                  styles.cleanList,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}>
                {FOUR_STEPS.map((item, idx) => (
                  <View
                    key={item.step}
                    style={[
                      styles.stepRow,
                      idx > 0 && {
                        borderTopWidth: 1,
                        borderTopColor: theme.border,
                      },
                    ]}>
                    <View
                      style={[
                        styles.stepIconWrap,
                        {
                          backgroundColor: theme.accentSubtle,
                          borderColor: theme.border,
                        },
                      ]}>
                      <SymbolView
                        name={item.icon}
                        size={18}
                        tintColor={theme.accent}
                      />
                    </View>
                    <View style={styles.stepCopy}>
                      <Text style={[styles.itemTitle, { color: theme.text }]}>
                        {item.step}. {item.title}
                      </Text>
                      <Text
                        style={[
                          styles.itemBody,
                          { color: theme.textSecondary },
                        ]}>
                        {item.text}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* 5. Who is in the room? */}
            <View style={[styles.section, { borderTopColor: theme.border }]}>
              <Text style={[styles.sectionHeading, { color: theme.text }]}>
                Who is in the room?
              </Text>

              <View
                style={[
                  styles.cleanList,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}>
                <View style={styles.roleRow}>
                  <Text style={[styles.itemTitle, { color: theme.text }]}>
                    Chair
                  </Text>
                  <Text
                    style={[styles.itemBody, { color: theme.textSecondary }]}>
                    The student leader at the front who runs the meeting and
                    keeps discussion fair.
                  </Text>
                </View>

                <View
                  style={[
                    styles.roleRow,
                    { borderTopWidth: 1, borderTopColor: theme.border },
                  ]}>
                  <Text style={[styles.itemTitle, { color: theme.text }]}>
                    Delegates
                  </Text>
                  <Text
                    style={[styles.itemBody, { color: theme.textSecondary }]}>
                    Students representing countries, who raise name cards
                    (placards) when they want to speak or vote.
                  </Text>
                </View>
              </View>

              {moreRoom && (
                <Text
                  style={[styles.extraDetail, { color: theme.textSecondary }]}>
                  A Vice-Chair helps track time and votes at the front desk, and
                  Pages quietly deliver written notes between delegates while
                  someone is speaking.
                </Text>
              )}

              <Pressable
                accessibilityRole="button"
                onPress={() => setMoreRoom((v) => !v)}
                style={styles.learnMoreBtn}>
                <Text style={[styles.learnMoreText, { color: theme.accent }]}>
                  {moreRoom ? 'Show less' : 'Learn more'}
                </Text>
              </Pressable>
            </View>

            {/* 6. Why join? */}
            <View style={[styles.section, { borderTopColor: theme.border }]}>
              <Text style={[styles.sectionHeading, { color: theme.text }]}>
                Why join?
              </Text>

              <View
                style={[
                  styles.cleanList,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}>
                <View style={styles.benefitRow}>
                  <SpeakingIllustration size={68} />
                  <View style={styles.stepCopy}>
                    <Text style={[styles.itemTitle, { color: theme.text }]}>
                      Confidence
                    </Text>
                    <Text
                      style={[styles.itemBody, { color: theme.textSecondary }]}>
                      Short speeches make speaking in front of a room feel
                      comfortable.
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.benefitRow,
                    { borderTopWidth: 1, borderTopColor: theme.border },
                  ]}>
                  <ResearchIllustration size={68} />
                  <View style={styles.stepCopy}>
                    <Text style={[styles.itemTitle, { color: theme.text }]}>
                      Research
                    </Text>
                    <Text
                      style={[styles.itemBody, { color: theme.textSecondary }]}>
                      You learn how to turn big world topics into clear,
                      practical ideas.
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.benefitRow,
                    { borderTopWidth: 1, borderTopColor: theme.border },
                  ]}>
                  <NegotiationIllustration size={68} />
                  <View style={styles.stepCopy}>
                    <Text style={[styles.itemTitle, { color: theme.text }]}>
                      Teamwork
                    </Text>
                    <Text
                      style={[styles.itemBody, { color: theme.textSecondary }]}>
                      You practice listening, compromising, and working with
                      people who see things differently.
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* 7. How did it start? (Closed until tapped) */}
            <View style={[styles.section, { borderTopColor: theme.border }]}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setShowHistory((v) => !v)}
                style={[
                  styles.historyToggle,
                  {
                    backgroundColor: theme.surface,
                    borderColor: showHistory ? theme.accent : theme.border,
                  },
                ]}>
                <View style={styles.stepCopy}>
                  <Text style={[styles.sectionHeading, { color: theme.text }]}>
                    How did it start?
                  </Text>
                  <Text
                    style={[styles.itemBody, { color: theme.textSecondary }]}>
                    {showHistory
                      ? 'Tap to close the timeline'
                      : 'Tap to see a short 3-point timeline'}
                  </Text>
                </View>
                <Text style={[styles.toggleSymbol, { color: theme.accent }]}>
                  {showHistory ? '−' : '+'}
                </Text>
              </Pressable>

              {showHistory && (
                <View
                  style={[
                    styles.timelineBox,
                    {
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                    },
                  ]}>
                  {HISTORY_POINTS.map((point, idx) => (
                    <View
                      key={point.year}
                      style={[
                        styles.timelineRow,
                        idx > 0 && {
                          borderTopWidth: 1,
                          borderTopColor: theme.border,
                        },
                      ]}>
                      <Text
                        style={[styles.timelineYear, { color: theme.accent }]}>
                        {point.year}
                      </Text>
                      <Text style={[styles.itemTitle, { color: theme.text }]}>
                        {point.title}
                      </Text>
                      <Text
                        style={[
                          styles.itemBody,
                          { color: theme.textSecondary },
                        ]}>
                        {point.text}
                      </Text>
                    </View>
                  ))}

                  <View
                    style={[
                      styles.sourcesFooter,
                      { borderTopColor: theme.border },
                    ]}>
                    <Text
                      style={[
                        styles.footnote,
                        { color: theme.textSecondary },
                      ]}>
                      This app follows standard UNA-USA rules—exact rules differ
                      between conferences. Sources:{' '}
                      {RELIABLE_SOURCES.map((s) => s.name).join(' · ')}.
                    </Text>
                  </View>
                </View>
              )}
            </View>

            {/* 8. One primary button */}
            <View style={styles.ctaSection}>
              <DiplomaticButton
                variant="primary"
                label="Next: see how a session works →"
                onPress={() => router.push('/flow')}
              />
            </View>
          </Animated.View>
        </ResponsiveContainer>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  progressTrack: {
    height: 3,
    width: '100%',
  },
  progressFill: {
    height: '100%',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 32,
    paddingBottom: 56,
  },
  heroSection: {
    marginBottom: 40,
    gap: 10,
  },
  heroHeading: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.display,
    fontWeight: '600',
  },
  leadLine: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.subhead,
    lineHeight: 26,
  },
  heroArtWrap: {
    marginTop: 12,
  },
  section: {
    borderTopWidth: 1,
    paddingTop: 32,
    marginBottom: 40,
    gap: 12,
  },
  sectionHeading: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
  },
  body: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 24,
  },
  extraDetail: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 24,
    marginTop: 4,
  },
  learnMoreBtn: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
  },
  learnMoreText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  cleanList: {
    borderWidth: 1,
    borderRadius: Radius,
    marginTop: 4,
    overflow: 'hidden',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 14,
  },
  stepIconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepCopy: {
    flex: 1,
    gap: 4,
  },
  roleRow: {
    padding: 16,
    gap: 4,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  itemTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  itemBody: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  historyToggle: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  toggleSymbol: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.title,
    fontWeight: '600',
    paddingHorizontal: 6,
  },
  timelineBox: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  timelineRow: {
    padding: 16,
    gap: 4,
  },
  timelineYear: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  sourcesFooter: {
    borderTopWidth: 1,
    padding: 14,
  },
  footnote: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    lineHeight: 20,
  },
  ctaSection: {
    paddingTop: 8,
  },
});
