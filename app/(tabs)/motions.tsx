import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { POINTS_AND_MOTIONS, PointOrMotion } from '@/data/pointsAndMotions';

type FilterType = 'All' | 'Point' | 'Motion' | 'Interruptible';

export default function MotionsScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    POINTS_AND_MOTIONS[0].id
  );

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return POINTS_AND_MOTIONS.filter((item) => {
      if (filter === 'Point' && item.kind !== 'Point') return false;
      if (filter === 'Motion' && item.kind !== 'Motion') return false;
      if (filter === 'Interruptible' && !item.interruptible) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.voteRequired.toLowerCase().includes(q)
      );
    });
  }, [search, filter]);

  const shareScript = async (item: PointOrMotion) => {
    try {
      await Share.share({
        message: `${item.name} (${item.voteRequired})\n${item.script}`,
      });
    } catch {
      // ignore
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.controls}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search points & motions (e.g. caucus, close, order)..."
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
        <View style={styles.filterRow}>
          {(['All', 'Point', 'Motion', 'Interruptible'] as FilterType[]).map(
            (f) => {
              const active = filter === f;
              return (
                <Pressable
                  key={f}
                  onPress={() => setFilter(f)}
                  style={[
                    styles.filterBtn,
                    {
                      backgroundColor: active ? theme.tint : theme.surface,
                      borderColor: active ? theme.tint : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.filterText,
                      { color: active ? '#FFFFFF' : theme.textSecondary },
                    ]}>
                    {f}
                  </Text>
                </Pressable>
              );
            }
          )}
        </View>
        <Text style={[styles.precedenceNote, { color: theme.textSecondary }]}>
          Ordered by UNA-USA precedence (#1 = highest priority / most disruptive)
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}>
        {items.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => setExpandedId(isOpen ? null : item.id)}
              style={[
                styles.card,
                {
                  backgroundColor: theme.surface,
                  borderColor: isOpen ? theme.tint : theme.border,
                },
              ]}>
              <View style={styles.headerRow}>
                <View
                  style={[
                    styles.rankBadge,
                    {
                      backgroundColor:
                        item.kind === 'Point' ? theme.goldBg : theme.surfaceAlt,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.rankText,
                      {
                        color: item.kind === 'Point' ? theme.gold : theme.tint,
                      },
                    ]}>
                    #{item.precedence}
                  </Text>
                </View>
                <View style={styles.titleWrap}>
                  <Text style={[styles.name, { color: theme.text }]}>
                    {item.name}
                  </Text>
                  <Text style={[styles.voteSub, { color: theme.textSecondary }]}>
                    {item.kind} • Vote: {item.voteRequired}
                  </Text>
                </View>
                <Text style={[styles.chevron, { color: theme.textSecondary }]}>
                  {isOpen ? '▲' : '▼'}
                </Text>
              </View>

              {/* Quick Badges */}
              <View style={styles.badgesRow}>
                <View
                  style={[
                    styles.pill,
                    {
                      backgroundColor: item.interruptible
                        ? theme.dangerBg
                        : theme.surfaceAlt,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.pillText,
                      {
                        color: item.interruptible
                          ? theme.danger
                          : theme.textSecondary,
                      },
                    ]}>
                    {item.interruptible ? 'Can Interrupt' : 'No Interrupt'}
                  </Text>
                </View>
                <View style={[styles.pill, { backgroundColor: theme.surfaceAlt }]}>
                  <Text style={[styles.pillText, { color: theme.textSecondary }]}>
                    Second: {item.secondRequired ? 'Yes' : 'No'}
                  </Text>
                </View>
                <View style={[styles.pill, { backgroundColor: theme.surfaceAlt }]}>
                  <Text style={[styles.pillText, { color: theme.textSecondary }]}>
                    Debate: {item.debatable}
                  </Text>
                </View>
              </View>

              {isOpen && (
                <View style={styles.expanded}>
                  <Text style={[styles.purpose, { color: theme.text }]}>
                    {item.purpose}
                  </Text>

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
                        EXACT PHRASING
                      </Text>
                      <Pressable onPress={() => shareScript(item)}>
                        <Text style={[styles.shareText, { color: theme.tint }]}>
                          Share
                        </Text>
                      </Pressable>
                    </View>
                    <Text style={[styles.scriptText, { color: theme.text }]}>
                      {item.script}
                    </Text>
                  </View>

                  <Text style={[styles.proTip, { color: theme.textSecondary }]}>
                    Tip: {item.proTip}
                  </Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  controls: { paddingTop: 12, paddingHorizontal: 16 },
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 10,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  filterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '700',
  },
  precedenceNote: {
    fontSize: 12,
    marginBottom: 6,
  },
  list: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 32,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankBadge: {
    minWidth: 36,
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 10,
  },
  rankText: {
    fontSize: 13,
    fontWeight: '800',
  },
  titleWrap: { flex: 1 },
  name: { fontSize: 15, fontWeight: '700' },
  voteSub: { fontSize: 12, marginTop: 2 },
  chevron: { fontSize: 12, marginLeft: 8 },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '600',
  },
  expanded: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#94A3B844',
  },
  purpose: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  scriptBox: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
  scriptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  scriptLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  shareText: {
    fontSize: 12,
    fontWeight: '700',
  },
  scriptText: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  proTip: {
    fontSize: 13,
    lineHeight: 19,
  },
});
