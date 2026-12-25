import React, { useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import {
  cardShadow,
  ResponsiveContainer,
  useResponsive,
} from '@/components/ResponsiveContainer';
import { FLOW_OF_DEBATE } from '@/data/flowOfDebate';
import { copyOrShareText } from '@/utils/clipboard';

export default function FlowScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const isDark = colorScheme === 'dark';
  const { isWide } = useResponsive();

  const [expandedSteps, setExpandedSteps] = useState<number[]>(
    isWide ? FLOW_OF_DEBATE.map((s) => s.step) : [1]
  );
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const allExpanded = expandedSteps.length === FLOW_OF_DEBATE.length;

  const toggleStep = (step: number) => {
    setExpandedSteps((prev) =>
      prev.includes(step) ? prev.filter((s) => s !== step) : [...prev, step]
    );
  };

  const toggleAll = () => {
    setExpandedSteps(allExpanded ? [] : FLOW_OF_DEBATE.map((s) => s.step));
  };

  const handleCopyScript = async (step: number, title: string, script: string) => {
    const ok = await copyOrShareText(script, title);
    if (ok) {
      setCopiedStep(step);
      setTimeout(() => setCopiedStep(null), 1800);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer>
        {/* Hero Banner */}
        <View
          style={[
            styles.hero,
            isWide && styles.heroWide,
            { backgroundColor: '#0B3B6E' },
            cardShadow(isDark),
          ]}>
          <View style={styles.heroLeft}>
            <View style={styles.heroBadgeRow}>
              <Text style={styles.heroBadge}>UNA-USA PROCEDURE</Text>
              <View style={styles.dot} />
              <Text style={styles.heroBadge}>100% OFFLINE</Text>
            </View>
            <Text style={[styles.heroTitle, isWide && styles.heroTitleWide]}>
              Flow of Debate
            </Text>
            <Text style={styles.heroSubtitle}>
              Your pocket diplomatic handbook for every stage of a UNA-USA Model
              United Nations committee — from Roll Call to Final Voting.
            </Text>

            <View style={styles.quickLinksRow}>
              <Link href="/motions" asChild>
                <Pressable style={styles.heroCtaPrimary}>
                  <Text style={styles.heroCtaPrimaryText}>Points & Motions →</Text>
                </Pressable>
              </Link>
              <Link href="/docs" asChild>
                <Pressable style={styles.heroCtaSecondary}>
                  <Text style={styles.heroCtaSecondaryText}>Sample Docs & Clauses</Text>
                </Pressable>
              </Link>
              <Link href="/timer" asChild>
                <Pressable style={styles.heroCtaSecondary}>
                  <Text style={styles.heroCtaSecondaryText}>Open Timer</Text>
                </Pressable>
              </Link>
            </View>
          </View>

          <View style={[styles.statsGrid, isWide && styles.statsGridWide]}>
            <View style={styles.statTile}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Debate Stages</Text>
            </View>
            <View style={styles.statTile}>
              <Text style={styles.statNumber}>16</Text>
              <Text style={styles.statLabel}>Points & Motions</Text>
            </View>
            <View style={styles.statTile}>
              <Text style={styles.statNumber}>6</Text>
              <Text style={styles.statLabel}>Sample Docs</Text>
            </View>
            <View style={styles.statTile}>
              <Text style={styles.statNumber}>83</Text>
              <Text style={styles.statLabel}>UN Clauses</Text>
            </View>
          </View>
        </View>

        {/* Section Bar */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Committee Timeline
            </Text>
            <Text style={[styles.sectionSub, { color: theme.textSecondary }]}>
              Tap any stage to expand key actions and exact committee scripts
            </Text>
          </View>
          <Pressable
            onPress={toggleAll}
            style={[
              styles.toggleAllBtn,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Text style={[styles.toggleAllText, { color: theme.tint }]}>
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </Text>
          </Pressable>
        </View>

        {/* Responsive Stages Grid */}
        <View style={[styles.grid, isWide && styles.gridWide]}>
          {FLOW_OF_DEBATE.map((stage) => {
            const isOpen = expandedSteps.includes(stage.step);
            const isCopied = copiedStep === stage.step;
            return (
              <Pressable
                key={stage.step}
                onPress={() => toggleStep(stage.step)}
                style={[
                  styles.card,
                  isWide && styles.cardWide,
                  cardShadow(isDark),
                  {
                    backgroundColor: theme.surface,
                    borderColor: isOpen ? theme.tint : theme.border,
                  },
                ]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.stepBadge, { backgroundColor: theme.tint }]}>
                    <Text style={styles.stepBadgeText}>{stage.step}</Text>
                  </View>
                  <View style={styles.cardTitleWrap}>
                    <Text style={[styles.cardTitle, { color: theme.text }]}>
                      {stage.title}
                    </Text>
                    <Text
                      style={[
                        styles.cardSubtitle,
                        { color: theme.textSecondary },
                      ]}>
                      {stage.subtitle}
                    </Text>
                  </View>
                  <Text style={[styles.chevron, { color: theme.textSecondary }]}>
                    {isOpen ? '▲' : '▼'}
                  </Text>
                </View>

                <View
                  style={[styles.voteBadge, { backgroundColor: theme.surfaceAlt }]}>
                  <Text style={[styles.voteText, { color: theme.tint }]}>
                    Vote: {stage.voteNeeded}
                  </Text>
                </View>

                {isOpen && (
                  <View style={styles.expandedBody}>
                    <Text style={[styles.summary, { color: theme.text }]}>
                      {stage.summary}
                    </Text>

                    <Text
                      style={[
                        styles.sectionLabel,
                        { color: theme.textSecondary },
                      ]}>
                      KEY ACTIONS
                    </Text>
                    {stage.keyActions.map((action, idx) => (
                      <View key={idx} style={styles.bulletRow}>
                        <Text style={[styles.bullet, { color: theme.tint }]}>
                          •
                        </Text>
                        <Text style={[styles.bulletText, { color: theme.text }]}>
                          {action}
                        </Text>
                      </View>
                    ))}

                    {stage.delegateScript && (
                      <View
                        style={[
                          styles.scriptBox,
                          {
                            backgroundColor: theme.goldBg,
                            borderColor: theme.gold,
                          },
                        ]}>
                        <View style={styles.scriptHeader}>
                          <Text
                            style={[styles.scriptLabel, { color: theme.gold }]}>
                            WHAT TO SAY IN COMMITTEE
                          </Text>
                          <Pressable
                            onPress={() =>
                              handleCopyScript(
                                stage.step,
                                stage.title,
                                stage.delegateScript!
                              )
                            }
                            style={[
                              styles.copyPill,
                              {
                                backgroundColor: isCopied
                                  ? theme.success
                                  : theme.tint,
                              },
                            ]}>
                            <Text style={styles.copyPillText}>
                              {isCopied ? 'Copied ✓' : 'Copy'}
                            </Text>
                          </Pressable>
                        </View>
                        <Text style={[styles.scriptText, { color: theme.text }]}>
                          {stage.delegateScript}
                        </Text>
                      </View>
                    )}
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </ResponsiveContainer>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 20, paddingBottom: 48 },
  hero: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    gap: 18,
  },
  heroWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 28,
    gap: 28,
  },
  heroLeft: {
    flex: 1.5,
  },
  heroBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#93C5FD',
  },
  heroBadge: {
    color: '#93C5FD',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginBottom: 8,
  },
  heroTitleWide: {
    fontSize: 32,
  },
  heroSubtitle: {
    color: '#DBEAFE',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
    maxWidth: 560,
  },
  quickLinksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  heroCtaPrimary: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  heroCtaPrimaryText: {
    color: '#0B3B6E',
    fontSize: 13,
    fontWeight: '700',
  },
  heroCtaSecondary: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
  },
  heroCtaSecondaryText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statsGridWide: {
    flex: 1,
    maxWidth: 300,
  },
  statTile: {
    flexGrow: 1,
    minWidth: '45%',
    backgroundColor: 'rgba(255,255,255,0.13)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    color: '#BFDBFE',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  sectionSub: {
    fontSize: 13,
    marginTop: 2,
  },
  toggleAllBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9,
    borderWidth: 1,
  },
  toggleAllText: {
    fontSize: 12,
    fontWeight: '700',
  },
  grid: {
    gap: 14,
  },
  gridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    width: '100%',
  },
  cardWide: {
    width: '48.8%',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepBadgeText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  cardTitleWrap: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  cardSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  chevron: {
    fontSize: 11,
    marginLeft: 8,
  },
  voteBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 10,
  },
  voteText: {
    fontSize: 12,
    fontWeight: '600',
  },
  expandedBody: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#94A3B844',
  },
  summary: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  bullet: {
    fontSize: 15,
    fontWeight: '800',
    marginRight: 8,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  scriptBox: {
    marginTop: 10,
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
  },
  scriptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  scriptLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  copyPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  copyPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  scriptText: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
