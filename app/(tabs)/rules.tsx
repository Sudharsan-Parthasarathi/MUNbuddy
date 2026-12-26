import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  UIManager,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import {
  DeepLinkList,
  ReturnBanner,
  type CrossLinkItem,
} from '@/components/DeepLink';
import { StateNotice } from '@/components/StateNotice';
import {
  RULE_CATEGORIES,
  UNA_USA_RULES,
  RuleItem,
} from '@/data/rulesOfProcedure';
import { useReducedMotion } from '@/hooks/useReducedMotion';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const RULE_OUTGOING_LINKS: Record<string, CrossLinkItem[]> = {
  'roll-call': [
    { label: 'See Roll Call step in Flow', href: '/flow/roll-call' },
    { label: 'Open Quorum Calculator', href: '/timer?focus=quorum&from=Rules' },
  ],
  quorum: [
    { label: 'Open Quorum Calculator', href: '/timer?focus=quorum&from=Rules' },
  ],
  gsl: [
    {
      label: 'See sample 90s GSL Speech',
      href: '/docs?doc=gsl-speech&from=Rules',
    },
    {
      label: 'Practice with 90s GSL Timer',
      href: '/timer?preset=90&from=Rules',
    },
  ],
  'mod-caucus': [
    {
      label: 'See Moderated Caucus exact wording',
      href: '/motions?item=motion-mod-caucus&from=Rules',
    },
  ],
  'unmod-caucus': [
    {
      label: 'See Unmoderated Caucus exact wording',
      href: '/motions?item=motion-unmod-caucus&from=Rules',
    },
  ],
  yields: [
    {
      label: 'See Point of Information wording',
      href: '/motions?item=point-of-information&from=Rules',
    },
  ],
  'right-of-reply': [
    {
      label: 'See sample Written Right of Reply',
      href: '/docs?doc=right-of-reply-note&from=Rules',
    },
  ],
  'sponsors-signatories': [
    {
      label: 'See sample Draft Resolution',
      href: '/docs?doc=draft-resolution&from=Rules',
    },
  ],
  amendments: [
    {
      label: 'See sample Friendly Amendment',
      href: '/docs?doc=friendly-amendment&from=Rules',
    },
    {
      label: 'See sample Unfriendly Amendment',
      href: '/docs?doc=unfriendly-amendment&from=Rules',
    },
  ],
  'procedural-vs-substantive': [
    { label: 'Open Live Vote Tally', href: '/timer?focus=vote&from=Rules' },
  ],
  'roll-call-vote': [
    {
      label: 'See Roll Call Vote exact wording',
      href: '/motions?item=motion-roll-call-vote&from=Rules',
    },
  ],
  'security-council-veto': [
    {
      label: 'Browse Operative Clauses (see SC Only tags)',
      href: '/docs?section=clauses&clauseType=Operative&from=Rules',
    },
  ],
  decorum: [
    {
      label: 'See Dress Code & MUN Glossary',
      href: '/glossary?item=wba',
    },
  ],
};

export default function RulesScreen() {
  const { item: targetItem, from } = useLocalSearchParams<{
    item?: string;
    from?: string;
  }>();
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const reducedMotion = useReducedMotion();

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const listTopOffset = useRef<number>(0);
  const itemOffsets = useRef<Record<string, number>>({});

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    UNA_USA_RULES[0].id
  );
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!targetItem) return;
    setSearch('');
    setSelectedCategory('All');
    setExpandedId(targetItem);
    setHighlightedId(targetItem);
    const t1 = setTimeout(() => {
      const y = itemOffsets.current[targetItem];
      if (typeof y === 'number') {
        scrollRef.current?.scrollTo({
          y: Math.max(0, listTopOffset.current + y - 16),
          animated: true,
        });
      }
    }, 300);
    const t2 = setTimeout(() => setHighlightedId(null), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [targetItem]);

  const toggleRule = (id: string) => {
    if (!reducedMotion && Platform.OS !== 'web') {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const filteredRules = useMemo(() => {
    const q = search.trim().toLowerCase();
    return UNA_USA_RULES.filter((rule) => {
      const matchesCat =
        selectedCategory === 'All' || rule.category === selectedCategory;
      const matchesSearch =
        !q ||
        rule.title.toLowerCase().includes(q) ||
        rule.summary.toLowerCase().includes(q) ||
        rule.details.some((d) => d.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [search, selectedCategory]);

  const categories = ['All', ...RULE_CATEGORIES];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ReturnBanner from={from} pinned />
      <ScrollView
        ref={scrollRef}
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <ResponsiveContainer maxWidth={860}>

        {/* Editorial Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            UNA-USA PROCEDURAL HANDBOOK
          </Text>
          <Text style={[styles.pageTitle, { color: theme.text }]}>
            Rules of Procedure
          </Text>
          <Text style={[styles.lead, { color: theme.textSecondary }]}>
            Core rules for quorum, debate, yields, right of reply, amendments,
            and voting. Tap any rule to expand.
          </Text>
        </View>

        {/* Search & Category Filter */}
        <View style={styles.controls}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search rules (e.g. quorum, yield, abstain, right of reply)..."
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.searchInput,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
          />
          <View style={styles.chipsWrap}>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <Pressable
                  key={cat}
                  accessibilityRole="button"
                  onPress={() => setSelectedCategory(cat)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? theme.accent : theme.surface,
                      borderColor: active ? theme.accent : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.chipText,
                      { color: active ? '#FFFFFF' : theme.text },
                    ]}>
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Hairline List Surface */}
        {filteredRules.length === 0 ? (
          <StateNotice
            kind="empty"
            title="No matching rules"
            message={`No UNA-USA rules matched "${search}".`}
            actionLabel="Clear search"
            onAction={() => {
              setSearch('');
              setSelectedCategory('All');
            }}
          />
        ) : (
          <View
            onLayout={(e) => {
              listTopOffset.current = e.nativeEvent.layout.y;
            }}
            style={[
              styles.listSurface,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            {filteredRules.map((rule: RuleItem, idx: number) => {
              const isOpen = expandedId === rule.id;
              const isHighlighted = highlightedId === rule.id;
              return (
                <View
                  key={rule.id}
                  onLayout={(e) => {
                    itemOffsets.current[rule.id] = e.nativeEvent.layout.y;
                  }}
                  style={[
                    idx > 0 && {
                      borderTopWidth: 1,
                      borderTopColor: theme.border,
                    },
                    isHighlighted && {
                      borderLeftWidth: 4,
                      borderLeftColor: theme.accent,
                    },
                  ]}>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => toggleRule(rule.id)}
                    style={[
                      styles.rowHeader,
                      (isOpen || isHighlighted) && {
                        backgroundColor: theme.accentSubtle,
                      },
                    ]}>
                    <View style={styles.rowTitleWrap}>
                      <Text
                        style={[styles.catLabel, { color: theme.accent }]}>
                        {rule.category.toUpperCase()}
                      </Text>
                      <Text style={[styles.ruleTitle, { color: theme.text }]}>
                        {rule.title}
                      </Text>
                      <Text
                        style={[
                          styles.ruleSummary,
                          { color: theme.textSecondary },
                        ]}>
                        {rule.summary}
                      </Text>
                    </View>
                    <Text
                      style={[styles.chevron, { color: theme.textSecondary }]}>
                      {isOpen ? '−' : '+'}
                    </Text>
                  </Pressable>

                  {isOpen && (
                    <View
                      style={[
                        styles.detailBody,
                        { borderTopColor: theme.border },
                      ]}>
                      {rule.details.map((line, lineIdx) => (
                        <View key={lineIdx} style={styles.bulletRow}>
                          <Text
                            style={[styles.bullet, { color: theme.accent }]}>
                            •
                          </Text>
                          <Text
                            style={[styles.bodyText, { color: theme.text }]}>
                            {line}
                          </Text>
                        </View>
                      ))}

                      <View
                        style={[
                          styles.tipBox,
                          {
                            backgroundColor: theme.forGreenBg,
                            borderColor: theme.forGreen,
                          },
                        ]}>
                        <Text
                          style={[styles.tipLabel, { color: theme.forGreen }]}>
                          DELEGATE TIP
                        </Text>
                        <Text style={[styles.bodyText, { color: theme.text }]}>
                          {rule.remember}
                        </Text>
                      </View>

                      {RULE_OUTGOING_LINKS[rule.id] && (
                        <DeepLinkList links={RULE_OUTGOING_LINKS[rule.id]} />
                      )}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        <Text style={[styles.footnote, { color: theme.textSecondary }]}>
          Note: Follows standard UNA-USA Rules of Procedure. Exact rules differ
          between conferences.
        </Text>
      </ResponsiveContainer>
      </ScrollView>
    </View>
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
    gap: 6,
  },
  eyebrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.7,
  },
  pageTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
  },
  lead: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  controls: {
    gap: 12,
    marginBottom: 20,
  },
  searchInput: {
    minHeight: 44,
    borderRadius: Radius,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 13,
    borderRadius: Radius,
    borderWidth: 1,
    justifyContent: 'center',
  },
  chipText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  listSurface: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 12,
  },
  rowTitleWrap: {
    flex: 1,
    gap: 3,
  },
  catLabel: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  ruleTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  ruleSummary: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
  },
  chevron: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
    paddingHorizontal: 4,
    paddingTop: 2,
  },
  detailBody: {
    borderTopWidth: 1,
    padding: 16,
    gap: 12,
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
  bodyText: {
    flex: 1,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  tipBox: {
    borderRadius: Radius,
    borderWidth: 1,
    padding: 12,
    gap: 4,
  },
  tipLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  footnote: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    marginTop: 18,
    lineHeight: 19,
  },
});
