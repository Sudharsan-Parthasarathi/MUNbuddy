import React, { useMemo, useState } from 'react';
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
import { DiplomaticButton } from '@/components/DiplomaticButton';
import { StateNotice } from '@/components/StateNotice';
import { POINTS_AND_MOTIONS, PointOrMotion } from '@/data/pointsAndMotions';
import { copyOrShareText } from '@/utils/clipboard';
import { useReducedMotion } from '@/hooks/useReducedMotion';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type FilterType = 'All' | 'Point' | 'Motion' | 'Interruptible';

export default function MotionsScreen() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const reducedMotion = useReducedMotion();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    POINTS_AND_MOTIONS[0].id
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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
        item.formalWording.toLowerCase().includes(q) ||
        item.voteRequired.toLowerCase().includes(q)
      );
    });
  }, [search, filter]);

  const toggleItem = (id: string) => {
    if (!reducedMotion && Platform.OS !== 'web') {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleCopy = async (key: string, text: string, title: string) => {
    const ok = await copyOrShareText(text, title);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer maxWidth={860}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            UNA-USA ORDER OF PRECEDENCE (#1 HIGHEST)
          </Text>
          <Text style={[styles.heading, { color: theme.text }]}>
            Points & Motions
          </Text>
          <Text style={[styles.lead, { color: theme.textSecondary }]}>
            Tap any point or motion to see when it is allowed, the full wording
            to say, a real example, and how the Chair responds.
          </Text>
        </View>

        {/* Search & Filters */}
        <View style={styles.controls}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search points or motions (e.g. moderated caucus, close debate)..."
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
                    accessibilityRole="button"
                    onPress={() => setFilter(f)}
                    style={[
                      styles.filterBtn,
                      {
                        backgroundColor: active
                          ? theme.accent
                          : theme.surface,
                        borderColor: active ? theme.accent : theme.border,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.filterText,
                        { color: active ? '#FFFFFF' : theme.text },
                      ]}>
                      {f}
                    </Text>
                  </Pressable>
                );
              }
            )}
          </View>
        </View>

        {/* Hairline List of Points & Motions */}
        {items.length === 0 ? (
          <StateNotice
            kind="empty"
            title="No matching points or motions"
            message={`Nothing matched "${search}". Try searching "caucus", "order", or "vote".`}
            actionLabel="Clear search"
            onAction={() => {
              setSearch('');
              setFilter('All');
            }}
          />
        ) : (
          <View
            style={[
              styles.listSurface,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            {items.map((item: PointOrMotion, idx: number) => {
              const isOpen = expandedId === item.id;
              const wordingKey = `${item.id}-wording`;
              const exampleKey = `${item.id}-example`;

              return (
                <View
                  key={item.id}
                  style={[
                    idx > 0 && {
                      borderTopWidth: 1,
                      borderTopColor: theme.border,
                    },
                  ]}>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => toggleItem(item.id)}
                    style={[
                      styles.rowHeader,
                      isOpen && { backgroundColor: theme.accentSubtle },
                    ]}>
                    <View
                      style={[
                        styles.rankBox,
                        {
                          borderColor:
                            item.kind === 'Point'
                              ? theme.warningAmber
                              : theme.border,
                          backgroundColor:
                            item.kind === 'Point'
                              ? theme.warningAmberBg
                              : theme.background,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.rankText,
                          {
                            color:
                              item.kind === 'Point'
                                ? theme.warningAmber
                                : theme.accent,
                          },
                        ]}>
                        #{item.precedence}
                      </Text>
                    </View>

                    <View style={styles.rowTitleWrap}>
                      <Text style={[styles.itemName, { color: theme.text }]}>
                        {item.name}
                      </Text>
                      <Text
                        style={[
                          styles.itemMeta,
                          { color: theme.textSecondary },
                        ]}>
                        {item.kind} · {item.voteRequired}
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
                      {/* Procedural Summary Table */}
                      <View
                        style={[
                          styles.metaTable,
                          {
                            backgroundColor: theme.background,
                            borderColor: theme.border,
                          },
                        ]}>
                        <View style={styles.metaRow}>
                          <Text
                            style={[
                              styles.metaKey,
                              { color: theme.textSecondary },
                            ]}>
                            Precedence
                          </Text>
                          <Text
                            style={[styles.metaVal, { color: theme.text }]}>
                            {item.precedenceLabel}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.metaRow,
                            { borderTopWidth: 1, borderTopColor: theme.border },
                          ]}>
                          <Text
                            style={[
                              styles.metaKey,
                              { color: theme.textSecondary },
                            ]}>
                            Needs a second?
                          </Text>
                          <Text
                            style={[styles.metaVal, { color: theme.text }]}>
                            {item.secondRequired ? 'Yes' : 'No'}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.metaRow,
                            { borderTopWidth: 1, borderTopColor: theme.border },
                          ]}>
                          <Text
                            style={[
                              styles.metaKey,
                              { color: theme.textSecondary },
                            ]}>
                            Debatable?
                          </Text>
                          <Text
                            style={[styles.metaVal, { color: theme.text }]}>
                            {item.debatable}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.metaRow,
                            { borderTopWidth: 1, borderTopColor: theme.border },
                          ]}>
                          <Text
                            style={[
                              styles.metaKey,
                              { color: theme.textSecondary },
                            ]}>
                            Vote needed
                          </Text>
                          <Text
                            style={[styles.metaVal, { color: theme.text }]}>
                            {item.voteRequired}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.metaRow,
                            { borderTopWidth: 1, borderTopColor: theme.border },
                          ]}>
                          <Text
                            style={[
                              styles.metaKey,
                              { color: theme.textSecondary },
                            ]}>
                            Can interrupt speaker?
                          </Text>
                          <Text
                            style={[
                              styles.metaVal,
                              {
                                color: item.interruptible
                                  ? theme.againstRed
                                  : theme.text,
                              },
                            ]}>
                            {item.interruptible ? 'Yes (urgent only)' : 'No'}
                          </Text>
                        </View>
                      </View>

                      {/* Purpose & When Allowed */}
                      <View style={styles.fieldGroup}>
                        <Text
                          style={[
                            styles.fieldLabel,
                            { color: theme.textSecondary },
                          ]}>
                          PURPOSE
                        </Text>
                        <Text style={[styles.bodyText, { color: theme.text }]}>
                          {item.purpose}
                        </Text>
                      </View>

                      <View style={styles.fieldGroup}>
                        <Text
                          style={[
                            styles.fieldLabel,
                            { color: theme.textSecondary },
                          ]}>
                          WHEN IT IS ALLOWED
                        </Text>
                        <Text style={[styles.bodyText, { color: theme.text }]}>
                          {item.whenAllowed}
                        </Text>
                      </View>

                      {/* Formal Wording + Copy */}
                      <View
                        style={[
                          styles.scriptBlock,
                          {
                            backgroundColor: theme.background,
                            borderColor: theme.border,
                          },
                        ]}>
                        <View style={styles.scriptHeader}>
                          <Text
                            style={[
                              styles.fieldLabel,
                              { color: theme.accent },
                            ]}>
                            FULL FORMAL WORDING
                          </Text>
                          <DiplomaticButton
                            label={
                              copiedKey === wordingKey ? 'Copied' : 'Copy wording'
                            }
                            variant={
                              copiedKey === wordingKey ? 'for' : 'secondary'
                            }
                            onPress={() =>
                              handleCopy(
                                wordingKey,
                                item.formalWording,
                                item.name
                              )
                            }
                          />
                        </View>
                        <Text
                          selectable
                          style={[styles.bodyText, { color: theme.text }]}>
                          {item.formalWording}
                        </Text>
                      </View>

                      {/* Filled-in Example + Copy */}
                      <View
                        style={[
                          styles.scriptBlock,
                          {
                            backgroundColor: theme.background,
                            borderColor: theme.border,
                          },
                        ]}>
                        <View style={styles.scriptHeader}>
                          <Text
                            style={[
                              styles.fieldLabel,
                              { color: theme.textSecondary },
                            ]}>
                            FILLED-IN EXAMPLE
                          </Text>
                          <DiplomaticButton
                            label={
                              copiedKey === exampleKey
                                ? 'Copied'
                                : 'Copy example'
                            }
                            variant={
                              copiedKey === exampleKey ? 'for' : 'secondary'
                            }
                            onPress={() =>
                              handleCopy(
                                exampleKey,
                                item.filledExample,
                                `${item.name} Example`
                              )
                            }
                          />
                        </View>
                        <Text
                          selectable
                          style={[styles.bodyText, { color: theme.text }]}>
                          {item.filledExample}
                        </Text>
                      </View>

                      {/* Chair Response */}
                      <View style={styles.fieldGroup}>
                        <Text
                          style={[
                            styles.fieldLabel,
                            { color: theme.textSecondary },
                          ]}>
                          HOW THE CHAIR RESPONDS
                        </Text>
                        <Text
                          style={[
                            styles.bodyText,
                            { color: theme.textSecondary },
                          ]}>
                          {item.chairResponse}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        <Text style={[styles.footnote, { color: theme.textSecondary }]}>
          Note: Follows standard UNA-USA Rules of Procedure. Exact precedence
          and debate rules differ slightly between conferences.
        </Text>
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
    fontWeight: '600',
    letterSpacing: 0.7,
    marginBottom: 6,
  },
  heading: {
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
  controls: {
    gap: 12,
    marginBottom: 20,
  },
  searchInput: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 14,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: Radius,
    borderWidth: 1,
    justifyContent: 'center',
  },
  filterText: {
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
    alignItems: 'center',
    padding: 16,
    gap: 12,
    minHeight: 60,
  },
  rankBox: {
    width: 40,
    height: 36,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  rowTitleWrap: {
    flex: 1,
  },
  itemName: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  itemMeta: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    marginTop: 2,
  },
  chevron: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
    paddingHorizontal: 4,
  },
  detailBody: {
    borderTopWidth: 1,
    padding: 16,
    gap: 16,
  },
  metaTable: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 12,
  },
  metaKey: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
  },
  metaVal: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    textAlign: 'right',
    flexShrink: 1,
  },
  fieldGroup: {
    gap: 4,
  },
  fieldLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  bodyText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  scriptBlock: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 14,
    gap: 10,
  },
  scriptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  footnote: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    marginTop: 18,
    lineHeight: 19,
  },
});
