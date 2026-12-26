import React, { useState } from 'react';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import { StateNotice } from '@/components/StateNotice';
import { FLOW_OF_DEBATE } from '@/data/flowOfDebate';
import { copyOrShareText } from '@/utils/clipboard';

export default function FlowStepDetailScreen() {
  const { stepId } = useLocalSearchParams<{ stepId: string }>();
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const [copied, setCopied] = useState(false);

  const stepIndex = FLOW_OF_DEBATE.findIndex((s) => s.id === stepId);
  const step = stepIndex >= 0 ? FLOW_OF_DEBATE[stepIndex] : null;

  if (!step) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background, padding: 24 }]}>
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

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ title: `Step ${step.step}: ${step.title}` }} />
      <ResponsiveContainer maxWidth={820}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.accent }]}>
            STEP {String(step.step).padStart(2, '0')} OF {FLOW_OF_DEBATE.length}
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>{step.title}</Text>
          <Text style={[styles.lead, { color: theme.textSecondary }]}>
            {step.shortSummary}
          </Text>
        </View>

        {/* Main Detail Table */}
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
          <View style={[styles.block, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              WHEN IT HAPPENS
            </Text>
            <Text style={[styles.body, { color: theme.text }]}>
              {step.whenItHappens}
            </Text>
          </View>

          {/* Who does what */}
          <View style={[styles.block, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              WHO DOES WHAT
            </Text>
            <View style={styles.roleRow}>
              <Text style={[styles.roleTitle, { color: theme.text }]}>Chair:</Text>
              <Text style={[styles.body, { color: theme.text }]}>
                {step.whoDoesWhat.chair}
              </Text>
            </View>
            <View style={styles.roleRow}>
              <Text style={[styles.roleTitle, { color: theme.text }]}>
                Delegates:
              </Text>
              <Text style={[styles.body, { color: theme.text }]}>
                {step.whoDoesWhat.delegates}
              </Text>
            </View>
          </View>

          {/* Exact words to say */}
          <View style={[styles.block, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <View style={styles.blockHeaderRow}>
              <Text style={[styles.label, { color: theme.accent }]}>
                EXACT WORDS TO SAY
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
              <Text selectable style={[styles.quoteText, { color: theme.text }]}>
                {step.exactWords}
              </Text>
            </View>
          </View>

          {/* Example */}
          <View style={[styles.block, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              EXAMPLE
            </Text>
            <Text style={[styles.body, { color: theme.text }]}>
              {step.example}
            </Text>
          </View>

          {/* Points & Yields */}
          <View style={[styles.block, { borderTopWidth: 1, borderTopColor: theme.border }]}>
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
          </View>

          {/* Common Mistakes */}
          <View style={[styles.block, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <Text style={[styles.label, { color: theme.againstRed }]}>
              COMMON MISTAKES TO AVOID
            </Text>
            {step.commonMistakes.map((mistake, idx) => (
              <View key={idx} style={styles.bulletRow}>
                <Text style={[styles.bullet, { color: theme.againstRed }]}>
                  ×
                </Text>
                <Text style={[styles.bulletText, { color: theme.text }]}>
                  {mistake}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.footerActions}>
          <DiplomaticButton
            variant="primary"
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
    paddingVertical: 24,
    paddingBottom: 48,
  },
  header: {
    paddingBottom: 16,
    marginBottom: 20,
    borderBottomWidth: 1,
  },
  eyebrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginBottom: 6,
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
    gap: 8,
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
  roleRow: {
    gap: 2,
    marginTop: 4,
  },
  roleTitle: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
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
  footerActions: {
    width: '100%',
  },
});
