import React from 'react';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { FLOW_OF_DEBATE } from '@/data/flowOfDebate';

export default function FlowScreen() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer maxWidth={820}>
        {/* Editorial Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            UNA-USA COMMITTEE SESSION FLOWCHART
          </Text>
          <Text style={[styles.heading, { color: theme.text }]}>
            Flow of Debate
          </Text>
          <Text style={[styles.lead, { color: theme.textSecondary }]}>
            Follow a full MUN session from start to finish. Tap any step to open
            exact words to say, examples, points, yields, and common mistakes.
          </Text>
        </View>

        {/* Vertical Flowchart */}
        <View style={styles.flowchart}>
          {FLOW_OF_DEBATE.map((item, idx) => {
            const isLast = idx === FLOW_OF_DEBATE.length - 1;
            return (
              <View key={item.id} style={styles.nodeWrapper}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Step ${item.step}: ${item.title}`}
                  onPress={() =>
                    router.push({
                      pathname: '/flow/[stepId]',
                      params: { stepId: item.id },
                    })
                  }
                  style={({ pressed }) => [
                    styles.node,
                    {
                      backgroundColor: theme.surface,
                      borderColor: pressed ? theme.accent : theme.border,
                      transform: [{ scale: pressed ? 0.99 : 1 }],
                    },
                  ]}>
                  <View style={styles.nodeTop}>
                    <View
                      style={[
                        styles.stepPill,
                        {
                          backgroundColor: theme.accentSubtle,
                          borderColor: theme.accent,
                        },
                      ]}>
                      <Text
                        style={[styles.stepPillText, { color: theme.accent }]}>
                        {String(item.step).padStart(2, '0')}
                      </Text>
                    </View>
                    <View style={styles.nodeTitleWrap}>
                      <Text style={[styles.nodeTitle, { color: theme.text }]}>
                        {item.title}
                      </Text>
                      <Text
                        style={[
                          styles.nodeSummary,
                          { color: theme.textSecondary },
                        ]}>
                        {item.shortSummary}
                      </Text>
                    </View>
                    <Text style={[styles.arrowOpen, { color: theme.accent }]}>
                      →
                    </Text>
                  </View>

                  {/* Branch Indicators */}
                  {item.branches && item.branches.length > 0 && (
                    <View
                      style={[
                        styles.branchBox,
                        {
                          backgroundColor: theme.background,
                          borderColor: theme.border,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.metaTag,
                          { color: theme.textSecondary },
                        ]}>
                        BRANCHES
                      </Text>
                      {item.branches.map((branch, bIdx) => (
                        <Text
                          key={bIdx}
                          style={[styles.branchText, { color: theme.text }]}>
                          ├ {branch}
                        </Text>
                      ))}
                    </View>
                  )}

                  {/* Loop-Back Indicator */}
                  {item.loopsBackTo && (
                    <View
                      style={[
                        styles.loopStrip,
                        {
                          backgroundColor: theme.warningAmberBg,
                          borderColor: theme.warningAmber,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.loopText,
                          { color: theme.warningAmber },
                        ]}>
                        ↺ {item.loopsBackTo}
                      </Text>
                    </View>
                  )}
                </Pressable>

                {/* Vertical Flowchart Connector */}
                {!isLast && (
                  <View style={styles.connectorWrap}>
                    <View
                      style={[
                        styles.connectorLine,
                        { backgroundColor: theme.border },
                      ]}
                    />
                    <Text
                      style={[
                        styles.connectorArrow,
                        { color: theme.textSecondary },
                      ]}>
                      ↓
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <Text style={[styles.footnote, { color: theme.textSecondary }]}>
          Note: Standard UNA-USA order shown. Specific procedures and vote
          thresholds can differ between conferences.
        </Text>
      </ResponsiveContainer>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: {
    paddingVertical: 24,
    paddingBottom: 48,
  },
  header: {
    paddingBottom: 16,
    marginBottom: 24,
    borderBottomWidth: 1,
  },
  eyebrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.7,
    marginBottom: 6,
  },
  heading: {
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
  flowchart: {
    width: '100%',
  },
  nodeWrapper: {
    width: '100%',
  },
  node: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    gap: 12,
  },
  nodeTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepPill: {
    width: 36,
    height: 36,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPillText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  nodeTitleWrap: {
    flex: 1,
  },
  nodeTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
    marginBottom: 4,
  },
  nodeSummary: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
  },
  arrowOpen: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
    paddingTop: 4,
  },
  branchBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    gap: 4,
  },
  metaTag: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  branchText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    lineHeight: 20,
  },
  loopStrip: {
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  loopText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    lineHeight: 19,
  },
  connectorWrap: {
    alignItems: 'center',
    paddingVertical: 2,
  },
  connectorLine: {
    width: 2,
    height: 14,
  },
  connectorArrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.body,
    lineHeight: 16,
    marginTop: -2,
  },
  footnote: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    marginTop: 20,
    lineHeight: 19,
  },
});
