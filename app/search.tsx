import React, { useMemo, useState } from 'react';
import { router, Stack, type Href } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { StateNotice } from '@/components/StateNotice';
import { FLOW_OF_DEBATE } from '@/data/flowOfDebate';
import { POINTS_AND_MOTIONS } from '@/data/pointsAndMotions';
import { UNA_USA_RULES } from '@/data/rulesOfProcedure';
import { SAMPLE_DOCUMENTS } from '@/data/sampleDocuments';
import { OPERATIVE_CLAUSES, PREAMBULATORY_CLAUSES } from '@/data/clauses';

interface SearchEntry {
  id: string;
  category: 'FLOW' | 'MOTION' | 'RULE' | 'SAMPLE' | 'CLAUSE' | 'GLOSSARY';
  title: string;
  subtitle: string;
  searchText: string;
  href: Href;
}

const GLOSSARY_ENTRIES: SearchEntry[] = [
  {
    id: 'g-wba',
    category: 'GLOSSARY',
    title: 'Western Business Attire (WBA)',
    subtitle: 'Formal diplomatic dress code worn at MUN conferences.',
    searchText: 'western business attire wba dress code suit clothes formal',
    href: '/glossary?item=wba',
  },
  {
    id: 'g-placard',
    category: 'GLOSSARY',
    title: 'Placard',
    subtitle: 'Country name card raised to speak, propose motions, or vote.',
    searchText: 'placard card country name raise speak vote',
    href: '/glossary?item=placard',
  },
  {
    id: 'g-dais',
    category: 'GLOSSARY',
    title: 'The Dais',
    subtitle: 'Front desk where the Chair, Vice-Chair, and Rapporteur sit.',
    searchText: 'dais chair vice chair rapporteur front table',
    href: '/glossary?item=dais',
  },
  {
    id: 'g-bloc',
    category: 'GLOSSARY',
    title: 'Bloc',
    subtitle: 'Group of allied countries writing a resolution together.',
    searchText: 'bloc group allies team working paper draft resolution',
    href: '/glossary?item=bloc',
  },
  {
    id: 'g-quorum',
    category: 'GLOSSARY',
    title: 'Quorum',
    subtitle: 'Minimum countries present to debate (1/3) or vote (50%+1).',
    searchText: 'quorum minimum present debate vote threshold',
    href: '/glossary?item=quorum',
  },
  {
    id: 'g-yield',
    category: 'GLOSSARY',
    title: 'Yield',
    subtitle: 'What you do with remaining seconds at the end of a GSL speech.',
    searchText: 'yield remaining time chair delegate questions gsl',
    href: '/glossary?item=yield',
  },
];

const QUICK_SUGGESTIONS = [
  'yield',
  'quorum',
  'moderated caucus',
  'amendment',
  'roll call',
  'draft resolution',
  'right of reply',
  'position paper',
];

export default function GlobalSearchScreen() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const [query, setQuery] = useState('');

  const allEntries = useMemo<SearchEntry[]>(() => {
    const flow: SearchEntry[] = FLOW_OF_DEBATE.map((s) => ({
      id: `flow-${s.id}`,
      category: 'FLOW',
      title: `Step ${s.step}: ${s.title}`,
      subtitle: s.shortSummary,
      searchText: `${s.title} ${s.shortSummary} ${s.whatItIs} ${s.exactWords}`.toLowerCase(),
      href: `/flow/${s.id}` as Href,
    }));

    const motions: SearchEntry[] = POINTS_AND_MOTIONS.map((m) => ({
      id: `motion-${m.id}`,
      category: 'MOTION',
      title: m.name,
      subtitle: `#${m.precedence} · ${m.voteRequired} · ${m.purpose}`,
      searchText: `${m.name} ${m.purpose} ${m.formalWording} ${m.whenAllowed}`.toLowerCase(),
      href: `/motions?item=${m.id}&from=Search` as Href,
    }));

    const rules: SearchEntry[] = UNA_USA_RULES.map((r) => ({
      id: `rule-${r.id}`,
      category: 'RULE',
      title: r.title,
      subtitle: `${r.category} · ${r.summary}`,
      searchText: `${r.title} ${r.category} ${r.summary} ${r.details.join(' ')}`.toLowerCase(),
      href: `/rules?item=${r.id}&from=Search` as Href,
    }));

    const docs: SearchEntry[] = SAMPLE_DOCUMENTS.map((d) => ({
      id: `doc-${d.id}`,
      category: 'SAMPLE',
      title: d.title,
      subtitle: d.whenUsed,
      searchText: `${d.title} ${d.tag} ${d.whenUsed}`.toLowerCase(),
      href: `/docs?doc=${d.id}&from=Search` as Href,
    }));

    const clauses: SearchEntry[] = [
      ...PREAMBULATORY_CLAUSES,
      ...OPERATIVE_CLAUSES,
    ].map((c) => ({
      id: `clause-${c.type}-${c.phrase}`,
      category: 'CLAUSE',
      title: c.phrase,
      subtitle: `${c.type} clause${c.scOnly ? ' (Security Council only)' : ''} · ${c.hint}`,
      searchText: `${c.phrase} ${c.type} ${c.hint} ${c.scOnly ? 'security council veto' : ''}`.toLowerCase(),
      href: `/docs?section=clauses&clauseType=${c.type}&from=Search` as Href,
    }));

    return [
      ...motions,
      ...rules,
      ...flow,
      ...docs,
      ...GLOSSARY_ENTRIES,
      ...clauses,
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return allEntries
      .filter((entry) => tokens.every((t) => entry.searchText.includes(t)))
      .slice(0, 30);
  }, [query, allEntries]);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ title: 'Search MUNbuddy' }} />
      <ResponsiveContainer maxWidth={820}>
        <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
          INSTANT COMMITTEE LOOKUP
        </Text>
        <Text style={[styles.heading, { color: theme.text }]}>
          Search everything in MUNbuddy
        </Text>

        <TextInput
          autoFocus
          value={query}
          onChangeText={setQuery}
          placeholder="Search any rule, motion, clause, sample, or term..."
          placeholderTextColor={theme.textSecondary}
          style={[
            styles.input,
            {
              backgroundColor: theme.surface,
              borderColor: theme.accent,
              color: theme.text,
            },
          ]}
        />

        {query.trim().length === 0 ? (
          <View style={styles.suggestionsWrap}>
            <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
              POPULAR LOOKUPS DURING COMMITTEE
            </Text>
            <View style={styles.chipsRow}>
              {QUICK_SUGGESTIONS.map((term) => (
                <Pressable
                  key={term}
                  accessibilityRole="button"
                  onPress={() => setQuery(term)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                    },
                  ]}>
                  <Text style={[styles.chipText, { color: theme.text }]}>
                    {term}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : results.length === 0 ? (
          <StateNotice
            kind="empty"
            title="No matches found"
            message={`Nothing in Flow, Motions, Rules, Samples, Clauses, or Glossary matched "${query}".`}
            actionLabel="Clear search"
            onAction={() => setQuery('')}
          />
        ) : (
          <View>
            <Text style={[styles.countText, { color: theme.textSecondary }]}>
              {results.length} RESULT{results.length === 1 ? '' : 'S'}
            </Text>
            <View
              style={[
                styles.resultsSurface,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}>
              {results.map((item, idx) => (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  onPress={() => router.push(item.href)}
                  style={({ pressed }) => [
                    styles.resultRow,
                    idx > 0 && {
                      borderTopWidth: 1,
                      borderTopColor: theme.border,
                    },
                    pressed && { backgroundColor: theme.accentSubtle },
                  ]}>
                  <View
                    style={[
                      styles.catBadge,
                      {
                        backgroundColor: theme.background,
                        borderColor: theme.border,
                      },
                    ]}>
                    <Text style={[styles.catText, { color: theme.accent }]}>
                      {item.category}
                    </Text>
                  </View>
                  <View style={styles.resultCopy}>
                    <Text style={[styles.resultTitle, { color: theme.text }]}>
                      {item.title}
                    </Text>
                    <Text
                      numberOfLines={2}
                      style={[
                        styles.resultSub,
                        { color: theme.textSecondary },
                      ]}>
                      {item.subtitle}
                    </Text>
                  </View>
                  <Text style={[styles.arrow, { color: theme.accent }]}>→</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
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
  eyebrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  heading: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
    marginBottom: 16,
  },
  input: {
    minHeight: 48,
    borderWidth: 2,
    borderRadius: Radius,
    paddingHorizontal: 14,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    marginBottom: 20,
  },
  suggestionsWrap: {
    gap: 10,
  },
  sectionLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: Radius,
    justifyContent: 'center',
  },
  chipText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  countText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    marginBottom: 8,
  },
  resultsSurface: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
    minHeight: 60,
  },
  catBadge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    minWidth: 74,
    alignItems: 'center',
  },
  catText: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  resultCopy: {
    flex: 1,
    gap: 2,
  },
  resultTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  resultSub: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    lineHeight: 19,
  },
  arrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
});
