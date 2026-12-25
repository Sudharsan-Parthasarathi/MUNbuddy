import { StatusBar } from 'expo-status-bar';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { cardShadow, ResponsiveContainer } from '@/components/ResponsiveContainer';

export default function AboutModal() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const isDark = colorScheme === 'dark';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}>
      <ResponsiveContainer maxWidth={680} style={styles.content}>
        <View
          style={[
            styles.card,
            cardShadow(isDark),
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.badge, { color: theme.tint }]}>
            VERSION 1.0 • UNA-USA EDITION
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>
            About MUNbuddy
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            MUNbuddy is a 100% offline pocket handbook for Model United Nations
            delegates competing under UNA-USA Rules of Procedure.
          </Text>

          <Text style={[styles.subheading, { color: theme.text }]}>
            Included in Version 1
          </Text>
          <Text style={[styles.bullet, { color: theme.textSecondary }]}>
            • Complete 8-stage UNA-USA Flow of Debate with scripts
          </Text>
          <Text style={[styles.bullet, { color: theme.textSecondary }]}>
            • Searchable Rules of Procedure (Quorum, Yields, Voting, Decorum)
          </Text>
          <Text style={[styles.bullet, { color: theme.textSecondary }]}>
            • 16 Points & Motions ordered by exact UNA-USA precedence
          </Text>
          <Text style={[styles.bullet, { color: theme.textSecondary }]}>
            • 6 annotated Sample Documents + 83 Preambulatory & Operative Clauses
          </Text>
          <Text style={[styles.bullet, { color: theme.textSecondary }]}>
            • Live Speaker/Caucus Timer & Quorum/Majority Calculator
          </Text>
        </View>

        <View
          style={[
            styles.card,
            cardShadow(isDark),
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.subheading, { color: theme.text }]}>
            Privacy & Offline Guarantee
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            MUNbuddy stores all rules and templates locally on your device, works
            with zero internet connection in conference halls, and collects no
            personal data.
          </Text>
        </View>
      </ResponsiveContainer>

      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 20 },
  content: { gap: 14 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
  },
  badge: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    lineHeight: 21,
  },
  bullet: {
    fontSize: 14,
    lineHeight: 22,
  },
});
