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
import { DeepLinkList, type CrossLinkItem } from '@/components/DeepLink';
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

const UN_MORE_POINTS = [
  {
    label: 'Why it was founded',
    text: 'The UN officially began on October 24, 1945, right after World War II. Fifty-one founding countries signed the UN Charter to prevent future global wars and build peaceful cooperation.',
  },
  {
    label: 'Who belongs to it',
    text: 'Today, 193 Member States belong to the UN—almost every recognized nation on Earth. Its main headquarters is in New York, with major offices in Geneva, Vienna, and Nairobi.',
  },
  {
    label: 'What it actually does',
    text: 'UN agencies deliver emergency food and clean water, run vaccination campaigns (WHO, UNICEF), protect refugees (UNHCR), send peacekeepers to conflict zones, and negotiate global climate and human rights treaties.',
  },
  {
    label: 'Key bodies you will hear about in MUN',
    text: 'The General Assembly (where every country gets 1 equal vote), the Security Council (15 countries responsible for international peace, where 5 permanent members hold veto power), ECOSOC (economic and social issues), and the International Court of Justice.',
  },
];

const MUN_MORE_POINTS = [
  {
    label: 'Representing policy, not yourself',
    text: 'In MUN, you do not argue your own personal opinion. Even if you personally disagree with your assigned country, your job is to research its real government stance, history, and allies—just like a real diplomat.',
  },
  {
    label: 'What a committee room looks like',
    text: 'Most committees have 15 to 60 students, each representing a different country on one or two real global topics (such as cybersecurity, clean water, or space debris).',
  },
  {
    label: 'How a conference weekend unfolds',
    text: 'Conferences usually run 1 to 3 days across several timed sessions. You take turns giving 60–90 second speeches, form groups with allied countries during informal breaks (called caucuses), write a shared written plan (called a Draft Resolution), and vote on it at the end.',
  },
  {
    label: 'What beginners prepare beforehand',
    text: 'Before arriving, you read a short Background Guide from the conference, research your country, and usually write a 1–2 page summary called a Position Paper. Most conferences ask for formal clothing (Western Business Attire).',
  },
];

const ROOM_MORE_POINTS = [
  {
    label: 'Chair (Head of the Dais)',
    text: 'Sits at the front table (the Dais) with a gavel. The Chair calls on speakers, enforces the Rules of Procedure, and runs votes. The Chair stays neutral and never votes.',
  },
  {
    label: 'Vice-Chair & Rapporteur',
    text: 'Sit beside the Chair at the front desk. They run the countdown timer, maintain the Speakers’ List, verify that Draft Resolutions have enough signatures, and help count votes.',
  },
  {
    label: 'Delegates (Sponsors & Signatories)',
    text: 'Students representing countries. Delegates who write a Draft Resolution are called Sponsors; delegates who simply want to see it debated are called Signatories (signing does not force you to vote Yes).',
  },
  {
    label: 'Pages / Admin Staff',
    text: 'Because talking out loud while someone is giving a speech is not allowed, Pages quietly walk around the room carrying folded written notes between delegates or up to the Dais.',
  },
  {
    label: 'Press Corps (at larger conferences)',
    text: 'Student journalists who sit in the room, interview delegates during breaks, and publish articles or newsletters covering the committee’s progress.',
  },
];

const WHY_JOIN_MORE_POINTS = [
  {
    label: 'Real-world communication',
    text: 'Giving short, structured speeches and answering follow-up questions makes class presentations, debates, and future college or job interviews feel far less intimidating.',
  },
  {
    label: 'Critical thinking & media literacy',
    text: 'Researching a country forces you to look past headlines, check primary UN documents, and understand why different regions disagree on the same global problem.',
  },
  {
    label: 'Handling disagreement calmly',
    text: 'You learn how to disagree without being rude, listen carefully to the other side’s concerns, and propose compromises that win a majority vote.',
  },
  {
    label: 'Community & recognition',
    text: 'You meet curious students from other grades and schools, build lasting friendships during caucuses, and earn experience that stands out on school and university applications.',
  },
];

const HISTORY_POINTS = [
  {
    year: '1921–1927',
    title: 'Early Model League of Nations',
    text: 'In November 1921, students at the University of Oxford held the earliest recorded simulation of an international assembly—modeling the League of Nations, the global body before the UN. Inspired by Oxford’s president Mir Mahmood, Harvard students held the first American assembly in January 1923, followed by larger multi-college assemblies at Syracuse University in 1927.',
  },
  {
    year: '1945–1947',
    title: 'The shift to "Model United Nations"',
    text: 'After World War II, the United Nations officially replaced the League of Nations on October 24, 1945. Student assemblies quickly adapted to the new UN structure, and on April 5, 1947, Swarthmore College hosted the first recorded conference officially called "Model United Nations", bringing together over 150 students from 41 colleges.',
  },
  {
    year: '1953 to today',
    title: 'Growth into high schools worldwide',
    text: 'Harvard launched Harvard Model United Nations (HMUN) for high school students in 1953, and international circuits like THIMUN began in The Hague in 1968. In 1999, UNA-USA launched Global Classrooms, helping spread standardized UNA-USA rules and MUN training to schools across continents.',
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
  const [moreWhy, setMoreWhy] = useState(false);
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

  const renderDetailBox = (items: { label: string; text: string }[]) => (
    <View
      style={[
        styles.detailBox,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          borderLeftColor: theme.accent,
        },
      ]}>
      {items.map((item, idx) => (
        <View
          key={item.label}
          style={[
            styles.detailItem,
            idx > 0 && {
              borderTopWidth: 1,
              borderTopColor: theme.border,
              paddingTop: 12,
            },
          ]}>
          <Text style={[styles.detailLabel, { color: theme.text }]}>
            {item.label}
          </Text>
          <Text style={[styles.detailText, { color: theme.textSecondary }]}>
            {item.text}
          </Text>
        </View>
      ))}
    </View>
  );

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

              {moreUN && renderDetailBox(UN_MORE_POINTS)}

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
                <>
                  {renderDetailBox(MUN_MORE_POINTS)}
                  <DeepLinkList
                    heading="SEE WHAT THESE LOOK LIKE"
                    links={[
                      {
                        label: 'See sample Background Guide',
                        href: '/docs?doc=background-guide&from=Home',
                      },
                      {
                        label: 'See sample Position Paper',
                        href: '/docs?doc=position-paper&from=Home',
                      },
                      {
                        label: 'See Moderated & Unmoderated Caucuses',
                        href: '/flow/motions-caucuses',
                      },
                      {
                        label: 'See Dress Code & MUN Glossary',
                        href: '/glossary?item=wba',
                      },
                    ]}
                  />
                </>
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
                      {item.step === '04' && (
                        <DeepLinkList
                          links={[
                            {
                              label: 'See sample Draft Resolution',
                              href: '/docs?doc=draft-resolution&from=Home',
                            },
                          ]}
                        />
                      )}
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
                <>
                  {renderDetailBox(ROOM_MORE_POINTS)}
                  <DeepLinkList
                    heading="GO DEEPER"
                    links={[
                      {
                        label: 'See Sponsors vs. Signatories rule',
                        href: '/rules?item=sponsors-signatories&from=Home',
                      },
                      {
                        label: 'See sample Committee Note',
                        href: '/docs?doc=committee-note&from=Home',
                      },
                      {
                        label: "See General Speakers' List step",
                        href: '/flow/gsl',
                      },
                    ]}
                  />
                </>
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

              {moreWhy && renderDetailBox(WHY_JOIN_MORE_POINTS)}

              <Pressable
                accessibilityRole="button"
                onPress={() => setMoreWhy((v) => !v)}
                style={styles.learnMoreBtn}>
                <Text style={[styles.learnMoreText, { color: theme.accent }]}>
                  {moreWhy ? 'Show less' : 'Learn more'}
                </Text>
              </Pressable>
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
  detailBox: {
    borderWidth: 1,
    borderLeftWidth: 3,
    borderRadius: Radius,
    padding: 16,
    gap: 12,
    marginTop: 4,
  },
  detailItem: {
    gap: 4,
  },
  detailLabel: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  detailText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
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
