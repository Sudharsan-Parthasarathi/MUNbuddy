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
import {
  cardShadow,
  ResponsiveContainer,
  useResponsive,
} from '@/components/ResponsiveContainer';
import { POINTS_AND_MOTIONS, PointOrMotion } from '@/data/pointsAndMotions';
import { copyOrShareText } from '@/utils/clipboard';

type FilterType = 'All' | 'Point' | 'Motion' | 'Interruptible';

export default function MotionsScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const isDark = colorScheme === 'dark';
  const { isWide } = useResponsive();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');
  const [expandedIds, setExpandedIds] = useState<string[]>(
    isWide ? POINTS_AND_MOTIONS.map((m) => m.id) : [POINTS_AND_MOTIONS[0].id]
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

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

  const handleCopyScript = async (item: PointOrMotion) => {
    const ok = await copyOrShareText(item.script, item.name);
    if (ok) {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer>
        {isWide && (
          <View style={styles.pageHeader}>
            <Text style={[styles.pageTitle, { color: theme.text }]}>
              Points & Motions Cheat Sheet
            </Text>
            <Text style={[styles.pageSub, { color: theme.textSecondary }]}>
              Ordered strictly by UNA-USA precedence (#1 = highest priority /
              most disruptive).
            </Text>
          </View>
        )}

        <View style={[styles.toolbar, isWide && styles.toolbarWide]}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search points & motions (e.g. caucus, close, order, roll call)..."
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.searchInput,
              isWide && styles.searchInputWide,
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
        </View>

        {!isWide && (
          <Text style={[styles.precedenceNote, { color: theme.textSecondary }]}>
            Ordered by UNA-USA precedence (#1 = highest priority)
          </Text>
        )}

        <View style={[styles.grid, isWide && styles.gridWide]}>
          {items.map((item) => {
            const isOpen = expandedIds.includes(item.id);
            const isCopied = copiedId === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => toggleItem(item.id)}
                style={[
                  styles.card,
                  isWide && styles.cardWide,
                  cardShadow(isDark),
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
                          item.kind === 'Point'
                            ? theme.goldBg
                            : theme.surfaceAlt,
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
                    <Text
                      style={[styles.voteSub, { color: theme.textSecondary }]}>
                      {item.kind} • Vote: {item.voteRequired}
                    </Text>
                  </View>
                  <Text style={[styles.chevron, { color: theme.textSecondary }]}>
                    {isOpen ? '▲' : '▼'}
                  </Text>
                </View>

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
                  <View
                    style={[styles.pill, { backgroundColor: theme.surfaceAlt }]}>
                    <Text
                      style={[styles.pillText, { color: theme.textSecondary }]}>
                      Second: {item.secondRequired ? 'Yes' : 'No'}
                    </Text>
                  </View>
                  <View
                    style={[styles.pill, { backgroundColor: theme.surfaceAlt }]}>
                    <Text
                      style={[styles.pillText, { color: theme.textSecondary }]}>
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
                        <Text
                          style={[styles.scriptLabel, { color: theme.gold }]}>
                          EXACT PHRASING
                        </Text>
                        <Pressable
                          onPress={() => handleCopyScript(item)}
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
                        {item.script}
                      </Text>
                    </View>

                    <Text
                      style={[styles.proTip, { color: theme.textSecondary }]}>
                      Tip: {item.proTip}
                    </Text>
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
  pageHeader: { marginBottom: 18 },
  pageTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.4 },
  pageSub: { fontSize: 14, marginTop: 4 },
  toolbar: { marginBottom: 14, gap: 10 },
  toolbarWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
  },
  searchInputWide: {
    flex: 1,
    maxWidth: 460,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '700',
  },
  precedenceNote: {
    fontSize: 12,
    marginBottom: 10,
  },
  grid: { gap: 14 },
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankBadge: {
    minWidth: 38,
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
  chevron: { fontSize: 11, marginLeft: 8 },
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
    padding: 11,
    marginBottom: 10,
  },
  scriptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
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
  proTip: {
    fontSize: 13,
    lineHeight: 19,
  },
});
