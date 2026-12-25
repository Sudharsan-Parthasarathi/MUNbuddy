import React, { useMemo, useState } from 'react';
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
import { RULE_CATEGORIES, UNA_USA_RULES, RuleItem } from '@/data/rulesOfProcedure';

export default function RulesScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(UNA_USA_RULES[0].id);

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
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.controls}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search rules (e.g. quorum, yield, abstain)..."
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
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}>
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
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}>
        {filteredRules.map((rule: RuleItem) => {
          const isOpen = expandedId === rule.id;
          return (
            <Pressable
              key={rule.id}
              onPress={() => setExpandedId(isOpen ? null : rule.id)}
              style={[
                styles.card,
                {
                  backgroundColor: theme.surface,
                  borderColor: isOpen ? theme.tint : theme.border,
                },
              ]}>
              <View style={styles.cardTop}>
                <View style={[styles.catBadge, { backgroundColor: theme.surfaceAlt }]}>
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
                      <Text style={[styles.bullet, { color: theme.tint }]}>•</Text>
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
                </View>
              )}
            </Pressable>
          );
        })}

        {filteredRules.length === 0 && (
          <Text style={[styles.empty, { color: theme.textSecondary }]}>
            No UNA-USA rules matched "{search}".
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  controls: { paddingTop: 12, paddingBottom: 4 },
  searchInput: {
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 10,
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 6,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  catBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  catBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  chevron: { fontSize: 12 },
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
    padding: 10,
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
