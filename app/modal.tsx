import { StatusBar } from 'expo-status-bar';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { RELIABLE_SOURCES } from '@/data/homeContent';

const INCLUDED_ITEMS = [
  'Beginner Welcome Guide to the UN, MUN, roles, and history',
  'Interactive 9-step UNA-USA Flow of Debate with dialogues, Don’t/Do pairs, and quick checks',
  '16 Points & Motions ordered by exact UNA-USA precedence with Chair replies and Copy buttons',
  '9 annotated Sample Documents + 83 Preambulatory & Operative Clauses',
  'Chair & Speaker Dashboard with countdown ring, custom country placards, 15s/0s alerts, Quorum & Vote Tally',
  'Global Search across every rule, motion, step, document, clause, and glossary term',
];

export default function AboutModal() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer maxWidth={680} style={styles.content}>
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.accent }]}>
            VERSION 1.0 · UNA-USA EDITION
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>
            About MUNbuddy
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            MUNbuddy is a 100% offline pocket handbook for student delegates and
            chairs competing under UNA-USA Rules of Procedure.
          </Text>
        </View>

        <View
          style={[
            styles.surface,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <View style={styles.block}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              INCLUDED IN VERSION 1
            </Text>
            {INCLUDED_ITEMS.map((item) => (
              <View key={item} style={styles.bulletRow}>
                <Text style={[styles.bullet, { color: theme.accent }]}>•</Text>
                <Text style={[styles.body, { color: theme.text }]}>{item}</Text>
              </View>
            ))}
          </View>

          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              PRIVACY & OFFLINE GUARANTEE
            </Text>
            <Text style={[styles.body, { color: theme.text }]}>
              MUNbuddy stores all rules, samples, timers, and calculators
              locally on your device, works with zero internet connection in
              conference halls, and collects no personal data.
            </Text>
          </View>

          <View
            style={[
              styles.block,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              ACCURACY & SOURCES
            </Text>
            <Text style={[styles.body, { color: theme.textSecondary }]}>
              Follows standard UNA-USA Rules of Procedure. Exact procedures
              differ between conferences.
            </Text>
            {RELIABLE_SOURCES.map((src) => (
              <Text
                key={src.name}
                style={[styles.sourceLine, { color: theme.textSecondary }]}>
                • {src.name} — {src.note}
              </Text>
            ))}
          </View>
        </View>
      </ResponsiveContainer>

      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: {
    paddingVertical: 24,
    paddingBottom: 48,
  },
  content: {
    gap: 20,
  },
  header: {
    paddingBottom: 16,
    borderBottomWidth: 1,
    gap: 6,
  },
  eyebrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  title: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
  },
  surface: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  block: {
    padding: 16,
    gap: 8,
  },
  label: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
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
  body: {
    flex: 1,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  sourceLine: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    lineHeight: 20,
  },
});
