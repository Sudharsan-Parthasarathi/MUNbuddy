import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { FLOW_OF_DEBATE } from '@/data/flowOfDebate';

export default function FlowScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const [expandedStep, setExpandedStep] = useState<number | null>(1);

  const handleShareScript = async (title: string, script: string) => {
    try {
      await Share.share({ message: `${title}\n${script}` });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      {/* Hero Banner */}
      <View style={[styles.hero, { backgroundColor: '#0B3B6E' }]}>
        <Text style={styles.heroBadge}>UNA-USA PROCEDURE • 100% OFFLINE</Text>
        <Text style={styles.heroTitle}>Flow of Debate</Text>
        <Text style={styles.heroSubtitle}>
          Follow every stage of a Model UN committee session from Roll Call to
          Final Voting Procedure.
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.statPill}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Stages</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statNumber}>16</Text>
            <Text style={styles.statLabel}>Motions</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Samples</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statNumber}>83</Text>
            <Text style={styles.statLabel}>Clauses</Text>
          </View>
        </View>
      </View>

      {/* Stages Timeline */}
      {FLOW_OF_DEBATE.map((stage) => {
        const isOpen = expandedStep === stage.step;
        return (
          <Pressable
            key={stage.step}
            onPress={() => setExpandedStep(isOpen ? null : stage.step)}
            style={[
              styles.card,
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
                <Text style={[styles.cardSubtitle, { color: theme.textSecondary }]}>
                  {stage.subtitle}
                </Text>
              </View>
              <Text style={[styles.chevron, { color: theme.textSecondary }]}>
                {isOpen ? '▲' : '▼'}
              </Text>
            </View>

            <View style={[styles.voteBadge, { backgroundColor: theme.surfaceAlt }]}>
              <Text style={[styles.voteText, { color: theme.tint }]}>
                Vote: {stage.voteNeeded}
              </Text>
            </View>

            {isOpen && (
              <View style={styles.expandedBody}>
                <Text style={[styles.summary, { color: theme.text }]}>
                  {stage.summary}
                </Text>

                <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
                  KEY ACTIONS
                </Text>
                {stage.keyActions.map((action, idx) => (
                  <View key={idx} style={styles.bulletRow}>
                    <Text style={[styles.bullet, { color: theme.tint }]}>•</Text>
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
                      <Text style={[styles.scriptLabel, { color: theme.gold }]}>
                        WHAT TO SAY IN COMMITTEE
                      </Text>
                      <Pressable
                        onPress={() =>
                          handleShareScript(stage.title, stage.delegateScript!)
                        }>
                        <Text style={[styles.shareAction, { color: theme.tint }]}>
                          Share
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  hero: {
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  heroBadge: {
    color: '#93C5FD',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 6,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  heroSubtitle: {
    color: '#DBEAFE',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statPill: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    color: '#BFDBFE',
    fontSize: 11,
    marginTop: 2,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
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
    fontSize: 12,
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
  shareAction: {
    fontSize: 12,
    fontWeight: '700',
  },
  scriptText: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
