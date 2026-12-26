import React, { useEffect, useState } from 'react';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { DeepLinkList, type CrossLinkItem } from '@/components/DeepLink';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import { StateNotice } from '@/components/StateNotice';
import { FLOW_OF_DEBATE } from '@/data/flowOfDebate';
import { copyOrShareText } from '@/utils/clipboard';

interface StepInlineLinks {
  words?: CrossLinkItem[];
  example?: CrossLinkItem[];
  points?: CrossLinkItem[];
}

const STEP_INLINE_LINKS: Record<string, StepInlineLinks> = {
  'roll-call': {
    example: [
      {
        label: 'Open Quorum Calculator',
        href: '/timer?focus=quorum&from=Roll+call',
      },
      {
        label: 'See sample Committee Note (late arrival)',
        href: '/docs?doc=committee-note&from=Roll+call',
      },
    ],
    points: [
      {
        label: 'See Present vs. Present and Voting rule',
        href: '/rules?item=roll-call&from=Roll+call',
      },
    ],
  },
  'setting-agenda': {
    words: [
      {
        label: 'See Motion to Set the Agenda exact wording',
        href: '/motions?item=motion-set-agenda&from=Setting+the+agenda',
      },
    ],
    points: [
      {
        label: 'See Point of Parliamentary Inquiry wording',
        href: '/motions?item=point-parliamentary-inquiry&from=Setting+the+agenda',
      },
      {
        label: 'See Procedural vs. Substantive Votes rule',
        href: '/rules?item=procedural-vs-substantive&from=Setting+the+agenda',
      },
    ],
  },
  gsl: {
    words: [
      {
        label: 'See Motion to Set Speaking Time wording',
        href: '/motions?item=motion-set-speaking-time&from=General+Speakers+List',
      },
    ],
    example: [
      {
        label: 'See sample 90s Opening GSL Speech',
        href: '/docs?doc=gsl-speech&from=General+Speakers+List',
      },
      {
        label: 'Practice with 90s GSL Timer',
        href: '/timer?preset=90&from=General+Speakers+List',
      },
    ],
    points: [
      {
        label: 'See Yielding Remaining Time rule',
        href: '/rules?item=yields&from=General+Speakers+List',
      },
    ],
  },
  'motions-caucuses': {
    words: [
      {
        label: 'See Moderated Caucus exact wording',
        href: '/motions?item=motion-mod-caucus&from=Motions+and+caucuses',
      },
      {
        label: 'See Unmoderated Caucus exact wording',
        href: '/motions?item=motion-unmod-caucus&from=Motions+and+caucuses',
      },
    ],
    example: [
      {
        label: 'Practice with 60s Mod Timer',
        href: '/timer?preset=60&from=Motions+and+caucuses',
      },
    ],
  },
  'working-papers': {
    words: [
      {
        label: 'See Unmoderated Caucus wording',
        href: '/motions?item=motion-unmod-caucus&from=Working+papers',
      },
    ],
    example: [
      {
        label: 'See sample Working Paper',
        href: '/docs?doc=working-paper&from=Working+papers',
      },
    ],
  },
  'draft-resolutions': {
    words: [
      {
        label: 'See Motion to Introduce Draft Resolution wording',
        href: '/motions?item=motion-introduce-dr&from=Draft+resolutions',
      },
    ],
    example: [
      {
        label: 'See sample Draft Resolution',
        href: '/docs?doc=draft-resolution&from=Draft+resolutions',
      },
      {
        label: 'Browse Preambulatory & Operative Clauses',
        href: '/docs?section=clauses&from=Draft+resolutions',
      },
    ],
  },
  amendments: {
    example: [
      {
        label: 'See sample Friendly Amendment',
        href: '/docs?doc=friendly-amendment&from=Amendments',
      },
      {
        label: 'See sample Unfriendly Amendment',
        href: '/docs?doc=unfriendly-amendment&from=Amendments',
      },
    ],
    points: [
      {
        label: 'See Friendly vs. Unfriendly Amendments rule',
        href: '/rules?item=amendments&from=Amendments',
      },
    ],
  },
  'voting-procedure': {
    words: [
      {
        label: 'See Motion to Close Debate wording',
        href: '/motions?item=motion-close-debate&from=Voting+procedure',
      },
      {
        label: 'See Roll Call Vote wording',
        href: '/motions?item=motion-roll-call-vote&from=Voting+procedure',
      },
      {
        label: 'See Divide the Question wording',
        href: '/motions?item=motion-divide-question&from=Voting+procedure',
      },
    ],
    example: [
      {
        label: 'Open Live Vote Tally',
        href: '/timer?focus=vote&from=Voting+procedure',
      },
    ],
  },
  adjournment: {
    words: [
      {
        label: 'See Suspend the Meeting wording',
        href: '/motions?item=motion-suspend-meeting&from=Adjournment',
      },
      {
        label: 'See Adjourn the Meeting wording',
        href: '/motions?item=motion-adjourn-meeting&from=Adjournment',
      },
    ],
  },
};

export default function FlowStepDetailScreen() {
  const { stepId } = useLocalSearchParams<{ stepId: string }>();
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const [copied, setCopied] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(
    null
  );

  useEffect(() => {
    setCopied(false);
    setSelectedQuizOption(null);
  }, [stepId]);

  const stepIndex = FLOW_OF_DEBATE.findIndex((s) => s.id === stepId);
  const step = stepIndex >= 0 ? FLOW_OF_DEBATE[stepIndex] : null;
  const nextStep =
    stepIndex >= 0 && stepIndex < FLOW_OF_DEBATE.length - 1
      ? FLOW_OF_DEBATE[stepIndex + 1]
      : null;

  if (!step) {
    return (
      <View
        style={[
          styles.screen,
          { backgroundColor: theme.background, padding: 24 },
        ]}>
        <StateNotice
          kind="error"
          title="Step not found"
          message="We could not find that flowchart step."
          actionLabel="Back to Flow"
          onAction={() => router.back()}
        />
      </View>
    );
  }

  const handleCopy = async () => {
    const ok = await copyOrShareText(step.exactWords, step.title);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const quizAnswered = selectedQuizOption !== null;
  const quizCorrect = selectedQuizOption === step.quickCheck.correctIndex;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ title: `Step ${step.step}: ${step.title}` }} />
      <ResponsiveContainer maxWidth={820}>
        {/* "You are here" Mini Flowchart Bar */}
        <View
          style={[
            styles.miniFlowWrap,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.miniFlowLabel, { color: theme.textSecondary }]}>
            YOU ARE HERE · STEP {step.step} OF {FLOW_OF_DEBATE.length}
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.miniFlowRow}>
            {FLOW_OF_DEBATE.map((s, idx) => {
              const isCurrent = s.id === step.id;
              const isPast = idx < stepIndex;
              return (
                <React.Fragment key={s.id}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Go to step ${s.step}: ${s.title}`}
                    onPress={() =>
                      router.replace({
                        pathname: '/flow/[stepId]',
                        params: { stepId: s.id },
                      })
                    }
                    style={[
                      styles.miniNode,
                      {
                        backgroundColor: isCurrent
                          ? theme.accent
                          : isPast
                            ? theme.forGreenBg
                            : theme.background,
                        borderColor: isCurrent
                          ? theme.accent
                          : isPast
                            ? theme.forGreen
                            : theme.border,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.miniNodeText,
                        {
                          color: isCurrent
                            ? '#FFFFFF'
                            : isPast
                              ? theme.forGreen
                              : theme.textSecondary,
                        },
                      ]}>
                      {String(s.step).padStart(2, '0')}
                    </Text>
                  </Pressable>
                  {idx < FLOW_OF_DEBATE.length - 1 && (
                    <View
                      style={[
                        styles.miniLine,
                        {
                          backgroundColor: isPast
                            ? theme.forGreen
                            : theme.border,
                        },
                      ]}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </ScrollView>
        </View>

        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.title, { color: theme.text }]}>
            {step.title}
          </Text>
          <Text style={[styles.lead, { color: theme.textSecondary }]}>
            {step.shortSummary}
          </Text>
        </View>

        {/* Main Detail Sheet */}
        <View
          style={[
            styles.sheet,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          {/* What it is */}
          <View style={styles.block}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              WHAT IT IS
            </Text>
            <Text style={[styles.body, { color: theme.text }]}>
              {step.whatItIs}
            </Text>
          </View>

          {/* When it happens */}
          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              WHEN IT HAPPENS
            </Text>
            <Text style={[styles.body, { color: theme.text }]}>
              {step.whenItHappens}
            </Text>
          </View>

          {/* Who does what — with Chair & Delegate Avatars */}
          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              WHO DOES WHAT
            </Text>
            <View style={styles.avatarRow}>
              <View
                style={[
                  styles.avatarBadge,
                  {
                    backgroundColor: theme.accentSubtle,
                    borderColor: theme.accent,
                  },
                ]}>
                <Text style={[styles.avatarText, { color: theme.accent }]}>
                  CH
                </Text>
              </View>
              <View style={styles.avatarCopy}>
                <Text style={[styles.roleTitle, { color: theme.text }]}>
                  Chair
                </Text>
                <Text style={[styles.body, { color: theme.text }]}>
                  {step.whoDoesWhat.chair}
                </Text>
              </View>
            </View>

            <View style={styles.avatarRow}>
              <View
                style={[
                  styles.avatarBadge,
                  {
                    backgroundColor: theme.forGreenBg,
                    borderColor: theme.forGreen,
                  },
                ]}>
                <Text style={[styles.avatarText, { color: theme.forGreen }]}>
                  DL
                </Text>
              </View>
              <View style={styles.avatarCopy}>
                <Text style={[styles.roleTitle, { color: theme.text }]}>
                  Delegates
                </Text>
                <Text style={[styles.body, { color: theme.text }]}>
                  {step.whoDoesWhat.delegates}
                </Text>
              </View>
            </View>
          </View>

          {/* Sample Live Dialogue (Chat Bubbles) */}
          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              IN THE COMMITTEE ROOM (SAMPLE DIALOGUE)
            </Text>
            <View style={styles.dialogueWrap}>
              {step.dialogue.map((line, idx) => {
                const isChair = line.role === 'Chair';
                return (
                  <View
                    key={idx}
                    style={[
                      styles.bubbleRow,
                      !isChair && styles.bubbleRowDelegate,
                    ]}>
                    <View
                      style={[
                        styles.bubbleAvatar,
                        {
                          backgroundColor: isChair
                            ? theme.accentSubtle
                            : theme.background,
                          borderColor: isChair ? theme.accent : theme.border,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.bubbleAvatarText,
                          { color: isChair ? theme.accent : theme.text },
                        ]}>
                        {line.badge}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.bubble,
                        {
                          backgroundColor: isChair
                            ? theme.accentSubtle
                            : theme.background,
                          borderColor: isChair ? theme.accent : theme.border,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.bubbleSpeaker,
                          {
                            color: isChair
                              ? theme.accent
                              : theme.textSecondary,
                          },
                        ]}>
                        {line.speaker}
                      </Text>
                      <Text style={[styles.body, { color: theme.text }]}>
                        {line.text}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
            {STEP_INLINE_LINKS[step.id]?.example && (
              <DeepLinkList links={STEP_INLINE_LINKS[step.id].example!} />
            )}
          </View>

          {/* Exact words to say */}
          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <View style={styles.blockHeaderRow}>
              <Text style={[styles.label, { color: theme.accent }]}>
                SAY THIS (EXACT WORDS)
              </Text>
              <DiplomaticButton
                label={copied ? 'Copied' : 'Copy wording'}
                onPress={handleCopy}
                variant={copied ? 'for' : 'secondary'}
              />
            </View>
            <View
              style={[
                styles.quoteBox,
                {
                  backgroundColor: theme.background,
                  borderColor: theme.border,
                },
              ]}>
              <Text
                selectable
                style={[styles.quoteText, { color: theme.text }]}>
                {step.exactWords}
              </Text>
            </View>
            {STEP_INLINE_LINKS[step.id]?.words && (
              <DeepLinkList links={STEP_INLINE_LINKS[step.id].words!} />
            )}
          </View>

          {/* Points & Yields */}
          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              POINTS & YIELDS THAT APPLY HERE
            </Text>
            {step.pointsAndYields.map((line, idx) => (
              <View key={idx} style={styles.bulletRow}>
                <Text style={[styles.bullet, { color: theme.accent }]}>•</Text>
                <Text style={[styles.bulletText, { color: theme.text }]}>
                  {line}
                </Text>
              </View>
            ))}
            {STEP_INLINE_LINKS[step.id]?.points && (
              <DeepLinkList links={STEP_INLINE_LINKS[step.id].points!} />
            )}
          </View>

          {/* Common Mistakes as Don't / Do instead pairs */}
          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              COMMON MISTAKES — DON’T / DO INSTEAD
            </Text>
            <View style={styles.pairsWrap}>
              {step.mistakePairs.map((pair, idx) => (
                <View
                  key={idx}
                  style={[styles.pairBox, { borderColor: theme.border }]}>
                  <View
                    style={[
                      styles.pairHalf,
                      { backgroundColor: theme.againstRedBg },
                    ]}>
                    <Text
                      style={[styles.pairTag, { color: theme.againstRed }]}>
                      DON’T
                    </Text>
                    <Text style={[styles.body, { color: theme.text }]}>
                      {pair.dont}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.pairHalf,
                      {
                        backgroundColor: theme.forGreenBg,
                        borderTopWidth: 1,
                        borderTopColor: theme.border,
                      },
                    ]}>
                    <Text style={[styles.pairTag, { color: theme.forGreen }]}>
                      DO INSTEAD
                    </Text>
                    <Text style={[styles.body, { color: theme.text }]}>
                      {pair.doInstead}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* 1-Question Quick Check Quiz */}
          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Text style={[styles.label, { color: theme.accent }]}>
              QUICK CHECK (1 QUESTION)
            </Text>
            <Text style={[styles.quizQuestion, { color: theme.text }]}>
              {step.quickCheck.question}
            </Text>
            <View style={styles.quizOptions}>
              {step.quickCheck.options.map((opt, idx) => {
                const isSelected = selectedQuizOption === idx;
                const isRightOption = idx === step.quickCheck.correctIndex;
                let borderColor = theme.border;
                let backgroundColor = theme.background;
                if (quizAnswered) {
                  if (isRightOption) {
                    borderColor = theme.forGreen;
                    backgroundColor = theme.forGreenBg;
                  } else if (isSelected) {
                    borderColor = theme.againstRed;
                    backgroundColor = theme.againstRedBg;
                  }
                }
                return (
                  <Pressable
                    key={opt}
                    accessibilityRole="button"
                    onPress={() => setSelectedQuizOption(idx)}
                    style={[
                      styles.quizOptionBtn,
                      { borderColor, backgroundColor },
                    ]}>
                    <Text style={[styles.body, { color: theme.text }]}>
                      {opt}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {quizAnswered && (
              <View
                style={[
                  styles.quizFeedback,
                  {
                    backgroundColor: quizCorrect
                      ? theme.forGreenBg
                      : theme.againstRedBg,
                    borderColor: quizCorrect
                      ? theme.forGreen
                      : theme.againstRed,
                  },
                ]}>
                <Text
                  style={[
                    styles.pairTag,
                    {
                      color: quizCorrect ? theme.forGreen : theme.againstRed,
                    },
                  ]}>
                  {quizCorrect ? 'CORRECT' : 'NOT QUITE'}
                </Text>
                <Text style={[styles.body, { color: theme.text }]}>
                  {step.quickCheck.explanation}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Bottom Navigation: Next Step + Back to Flowchart */}
        <View style={styles.footerActions}>
          {nextStep ? (
            <DiplomaticButton
              variant="primary"
              label={`Next step: ${nextStep.title} →`}
              onPress={() =>
                router.replace({
                  pathname: '/flow/[stepId]',
                  params: { stepId: nextStep.id },
                })
              }
            />
          ) : null}
          <DiplomaticButton
            variant={nextStep ? 'secondary' : 'primary'}
            label="← Back to Flowchart"
            onPress={() => router.back()}
          />
        </View>
      </ResponsiveContainer>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: {
    paddingVertical: 20,
    paddingBottom: 48,
  },
  miniFlowWrap: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    marginBottom: 18,
    gap: 8,
  },
  miniFlowLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  miniFlowRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniNode: {
    width: 34,
    height: 34,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniNodeText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  miniLine: {
    width: 14,
    height: 2,
  },
  header: {
    paddingBottom: 16,
    marginBottom: 20,
    borderBottomWidth: 1,
  },
  title: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
    marginBottom: 6,
  },
  lead: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  sheet: {
    borderWidth: 1,
    borderRadius: Radius,
    marginBottom: 24,
  },
  block: {
    padding: 16,
    gap: 10,
  },
  blockHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  body: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  avatarBadge: {
    width: 36,
    height: 36,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  avatarText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  avatarCopy: {
    flex: 1,
    gap: 2,
  },
  roleTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  dialogueWrap: {
    gap: 10,
  },
  bubbleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  bubbleRowDelegate: {
    paddingLeft: 18,
  },
  bubbleAvatar: {
    width: 32,
    height: 32,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  bubbleAvatarText: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  bubble: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    gap: 4,
  },
  bubbleSpeaker: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  quoteBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 14,
  },
  quoteText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 8,
  },
  bullet: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.body,
    fontWeight: '700',
  },
  bulletText: {
    flex: 1,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  pairsWrap: {
    gap: 10,
  },
  pairBox: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  pairHalf: {
    padding: 12,
    gap: 4,
  },
  pairTag: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  quizQuestion: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
    lineHeight: 25,
  },
  quizOptions: {
    gap: 8,
  },
  quizOptionBtn: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 14,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  quizFeedback: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    gap: 4,
  },
  footerActions: {
    gap: 10,
  },
});
