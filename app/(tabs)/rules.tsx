import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import {
  cardShadow,
  ResponsiveContainer,
  useResponsive,
} from '@/components/ResponsiveContainer';
import {
  DeepLinkList,
  ReturnBanner,
  type CrossLinkItem,
} from '@/components/DeepLink';
import { RULE_CATEGORIES, UNA_USA_RULES, RuleItem } from '@/data/rulesOfProcedure';

const RULE_OUTGOING_LINKS: Record<string, CrossLinkItem[]> = {
  'roll-call': [
    { label: 'See Roll Call step in Flow', href: '/flow/roll-call' },
    { label: 'Open Quorum Calculator', href: '/timer?focus=quorum&from=Rules' },
  ],
  quorum: [
    { label: 'Open Quorum Calculator', href: '/timer?focus=quorum&from=Rules' },
  ],
  gsl: [
    { label: 'See sample 90s GSL Speech', href: '/docs?doc=gsl-speech&from=Rules' },
    { label: 'Practice with 90s GSL Timer', href: '/timer?preset=90&from=Rules' },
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
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const isDark = colorScheme === 'dark';
  const { isWide } = useResponsive();

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const gridTopOffset = useRef<number>(0);
  const itemOffsets = useRef<Record<string, number>>({});

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedIds, setExpandedIds] = useState<string[]>(
    isWide ? UNA_USA_RULES.map((r) => r.id) : [UNA_USA_RULES[0].id]
  );
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!targetItem) return;
    setSearch('');
    setSelectedCategory('All');
    setExpandedIds((prev) =>
      prev.includes(targetItem) ? prev : [...prev, targetItem]
    );
    setHighlightedId(targetItem);
    const t1 = setTimeout(() => {
      const y = itemOffsets.current[targetItem];
      if (typeof y === 'number') {
        scrollRef.current?.scrollTo({
          y: Math.max(0, gridTopOffset.current + y - 16),
          animated: true,
        });
      }
    }, 180);
    const t2 = setTimeout(() => setHighlightedId(null), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [targetItem]);

  const toggleRule = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
    <ScrollView
      ref={scrollRef}
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer>
        <ReturnBanner from={from} />
        {isWide && (
          <View style={styles.pageHeader}>
            <Text style={[styles.pageTitle, { color: theme.text }]}>
              UNA-USA Rules of Procedure
            </Text>
            <Text style={[styles.pageSub, { color: theme.textSecondary }]}>
              Core procedural rules covering quorum, formal/informal debate,
              yields, amendments, and voting.
            </Text>
          </View>
        )}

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
                  onPress={() => setSelectedCategory(cat)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? theme.tint : theme.surface,
                      borderColor: active ? theme.tint : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.chipText,
                      { color: active ? '#FFFFFF' : theme.textSecondary },
                    ]}>
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          onLayout={(e) => {
            gridTopOffset.current = e.nativeEvent.layout.y;
          }}
          style={[styles.grid, isWide && styles.gridWide]}>
          {filteredRules.map((rule: RuleItem) => {
            const isOpen = expandedIds.includes(rule.id);
            const isHighlighted = highlightedId === rule.id;
            return (
              <Pressable
                key={rule.id}
                onLayout={(e) => {
                  itemOffsets.current[rule.id] = e.nativeEvent.layout.y;
                }}
                onPress={() => toggleRule(rule.id)}
                style={[
                  styles.card,
                  isWide && styles.cardWide,
                  cardShadow(isDark),
                  {
                    backgroundColor: isHighlighted
                      ? theme.accentSubtle
                      : theme.surface,
                    borderColor:
                      isHighlighted || isOpen ? theme.tint : theme.border,
                    borderWidth: isHighlighted ? 2 : 1,
                  },
                ]}>
                <View style={styles.cardTop}>
                  <View
                    style={[
                      styles.catBadge,
                      { backgroundColor: theme.surfaceAlt },
                    ]}>
                    <Text style={[styles.catBadgeText, { color: theme.tint }]}>
                      {rule.category}
                    </Text>
                  </View>
                  <Text style={[styles.chevron, { color: theme.textSecondary }]}>
                    {isOpen ? '▲' : '▼'}
                  </Text>
                </View>

                <Text style={[styles.title, { color: theme.text }]}>
                  {rule.title}
                </Text>
                <Text style={[styles.summary, { color: theme.textSecondary }]}>
                  {rule.summary}
                </Text>

                {isOpen && (
                  <View style={styles.expanded}>
                    {rule.details.map((line, idx) => (
                      <View key={idx} style={styles.bulletRow}>
                        <Text style={[styles.bullet, { color: theme.tint }]}>
                          •
                        </Text>
                        <Text style={[styles.bulletText, { color: theme.text }]}>
                          {line}
                        </Text>
                      </View>
                    ))}

                    <View
                      style={[
                        styles.tipBox,
                        {
                          backgroundColor: theme.successBg,
                          borderColor: theme.success,
                        },
                      ]}>
                      <Text style={[styles.tipLabel, { color: theme.success }]}>
                        DELEGATE TIP
                      </Text>
                      <Text style={[styles.tipText, { color: theme.text }]}>
                        {rule.remember}
                      </Text>
                    </View>

                    {RULE_OUTGOING_LINKS[rule.id] && (
                      <DeepLinkList links={RULE_OUTGOING_LINKS[rule.id]} />
                    )}
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        {filteredRules.length === 0 && (
          <Text style={[styles.empty, { color: theme.textSecondary }]}>
            No UNA-USA rules matched "{search}".
          </Text>
        )}
      </ResponsiveContainer>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 20, paddingBottom: 48 },
  pageHeader: {
    marginBottom: 18,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  pageSub: {
    fontSize: 14,
    marginTop: 4,
  },
  controls: { marginBottom: 18 },
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    marginBottom: 12,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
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
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  catBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
  },
  catBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  chevron: { fontSize: 11 },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  summary: {
    fontSize: 13,
    lineHeight: 19,
  },
  expanded: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#94A3B844',
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 7,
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
  tipBox: {
    marginTop: 8,
    borderRadius: 10,
    borderWidth: 1,
    padding: 11,
  },
  tipLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    lineHeight: 19,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 15,
  },
});
