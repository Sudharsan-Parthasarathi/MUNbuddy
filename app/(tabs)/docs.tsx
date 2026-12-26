import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import {
  Platform,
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
import {
  ResponsiveContainer,
  useResponsive,
} from '@/components/ResponsiveContainer';
import {
  DeepLinkList,
  ReturnBanner,
  type CrossLinkItem,
} from '@/components/DeepLink';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import { StateNotice } from '@/components/StateNotice';
import { SAMPLE_DOCUMENTS } from '@/data/sampleDocuments';
import { OPERATIVE_CLAUSES, PREAMBULATORY_CLAUSES } from '@/data/clauses';
import { copyOrShareText } from '@/utils/clipboard';
import { useAppPreferences } from '@/context/AppPreferencesContext';

const DOC_OUTGOING_LINKS: Record<string, CrossLinkItem[]> = {
  'draft-resolution': [
    {
      label: 'See Motion to Introduce Draft Resolution wording',
      href: '/motions?item=motion-introduce-dr&from=Docs',
    },
    {
      label: 'See Sponsors vs. Signatories rule',
      href: '/rules?item=sponsors-signatories&from=Docs',
    },
  ],
  'friendly-amendment': [
    {
      label: 'See Friendly vs. Unfriendly Amendments rule',
      href: '/rules?item=amendments&from=Docs',
    },
  ],
  'unfriendly-amendment': [
    {
      label: 'See Friendly vs. Unfriendly Amendments rule',
      href: '/rules?item=amendments&from=Docs',
    },
  ],
  'right-of-reply-note': [
    {
      label: 'See Right of Reply rule',
      href: '/rules?item=right-of-reply&from=Docs',
    },
  ],
  'gsl-speech': [
    {
      label: 'Practice with 90s GSL Timer',
      href: '/timer?preset=90&from=Docs',
    },
    {
      label: 'See Yielding Remaining Time rule',
      href: '/rules?item=yields&from=Docs',
    },
  ],
  'committee-note': [
    {
      label: 'See Roll Call step in Flow',
      href: '/flow/roll-call',
    },
  ],
};

export default function DocsScreen() {
  const {
    doc: targetDoc,
    section: targetSection,
    clauseType: targetClauseType,
    from,
  } = useLocalSearchParams<{
    doc?: string;
    section?: string;
    clauseType?: string;
    from?: string;
  }>();
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const { isWide, isDesktop } = useResponsive();
  const { isClausePinned, togglePinnedClause } = useAppPreferences();

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const paperY = useRef<number>(0);

  const [section, setSection] = useState<'samples' | 'clauses'>('samples');
  const [selectedDocId, setSelectedDocId] = useState(SAMPLE_DOCUMENTS[0].id);
  const [highlightedDoc, setHighlightedDoc] = useState(false);
  const [copiedDoc, setCopiedDoc] = useState(false);

  const [clauseType, setClauseType] = useState<'Preambulatory' | 'Operative'>(
    'Preambulatory'
  );
  const [clauseSearch, setClauseSearch] = useState('');
  const [copiedClause, setCopiedClause] = useState<string | null>(null);

  useEffect(() => {
    if (targetSection === 'clauses') {
      setSection('clauses');
      if (
        targetClauseType === 'Operative' ||
        targetClauseType === 'Preambulatory'
      ) {
        setClauseType(targetClauseType);
      }
      return;
    }
    if (targetDoc && SAMPLE_DOCUMENTS.some((d) => d.id === targetDoc)) {
      setSection('samples');
      setSelectedDocId(targetDoc);
      setHighlightedDoc(true);
      const t1 = setTimeout(() => {
        scrollRef.current?.scrollTo({
          y: Math.max(0, paperY.current - 16),
          animated: true,
        });
      }, 180);
      const t2 = setTimeout(() => setHighlightedDoc(false), 2200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [targetDoc, targetSection, targetClauseType]);

  const selectedDoc =
    SAMPLE_DOCUMENTS.find((d) => d.id === selectedDocId) ?? SAMPLE_DOCUMENTS[0];

  const filteredClauses = useMemo(() => {
    const source =
      clauseType === 'Preambulatory'
        ? PREAMBULATORY_CLAUSES
        : OPERATIVE_CLAUSES;
    const q = clauseSearch.trim().toLowerCase();
    if (!q) return source;
    return source.filter(
      (c) =>
        c.phrase.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [clauseType, clauseSearch]);

  const handleCopyDoc = async () => {
    const ok = await copyOrShareText(
      selectedDoc.content,
      `MUNbuddy Sample: ${selectedDoc.title}`
    );
    if (ok) {
      setCopiedDoc(true);
      setTimeout(() => setCopiedDoc(false), 1800);
    }
  };

  const handleCopyClause = async (phrase: string) => {
    const text =
      clauseType === 'Preambulatory' ? `${phrase} ...,` : `${phrase} ...;`;
    const ok = await copyOrShareText(text, phrase);
    if (ok) {
      setCopiedClause(phrase);
      setTimeout(() => setCopiedClause(null), 1500);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ReturnBanner from={from} pinned />
      <ScrollView
        ref={scrollRef}
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <ResponsiveContainer maxWidth={1080}>

        {/* Editorial Header + Segmented Switch */}
        <View
          style={[
            styles.headerRow,
            isWide && styles.headerRowWide,
            { borderBottomColor: theme.border },
          ]}>
          <View style={styles.headerText}>
            <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
              UNA-USA DOCUMENTS & CLAUSES
            </Text>
            <Text style={[styles.pageTitle, { color: theme.text }]}>
              Sample Documents & Clauses
            </Text>
            <Text style={[styles.lead, { color: theme.textSecondary }]}>
              Real UN-formatted templates and 83 ready-to-copy resolution
              clauses.
            </Text>
          </View>

          <View
            style={[
              styles.segmentWrap,
              isWide && styles.segmentWrapWide,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSection('samples')}
              style={[
                styles.segmentBtn,
                section === 'samples' && { backgroundColor: theme.accent },
              ]}>
              <Text
                style={[
                  styles.segmentText,
                  {
                    color:
                      section === 'samples' ? '#FFFFFF' : theme.textSecondary,
                  },
                ]}>
                Sample Docs ({SAMPLE_DOCUMENTS.length})
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSection('clauses')}
              style={[
                styles.segmentBtn,
                section === 'clauses' && { backgroundColor: theme.accent },
              ]}>
              <Text
                style={[
                  styles.segmentText,
                  {
                    color:
                      section === 'clauses' ? '#FFFFFF' : theme.textSecondary,
                  },
                ]}>
                Clauses (83)
              </Text>
            </Pressable>
          </View>
        </View>

        {section === 'samples' ? (
          <View style={[styles.splitLayout, isWide && styles.splitLayoutWide]}>
            {/* Left Sidebar / Mobile Selector + Checklist */}
            <View style={[styles.sidebar, isWide && styles.sidebarWide]}>
              {isWide ? (
                <View
                  style={[
                    styles.listSurface,
                    {
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                    },
                  ]}>
                  <View
                    style={[
                      styles.listHeader,
                      { borderBottomColor: theme.border },
                    ]}>
                    <Text
                      style={[
                        styles.monoLabel,
                        { color: theme.textSecondary },
                      ]}>
                      SELECT DOCUMENT
                    </Text>
                  </View>
                  {SAMPLE_DOCUMENTS.map((doc, idx) => {
                    const active = doc.id === selectedDoc.id;
                    return (
                      <Pressable
                        key={doc.id}
                        accessibilityRole="button"
                        onPress={() => {
                          setSelectedDocId(doc.id);
                          setCopiedDoc(false);
                        }}
                        style={[
                          styles.docNavRow,
                          idx > 0 && {
                            borderTopWidth: 1,
                            borderTopColor: theme.border,
                          },
                          active && { backgroundColor: theme.accentSubtle },
                        ]}>
                        <Text
                          style={[
                            styles.docNavTitle,
                            { color: active ? theme.accent : theme.text },
                          ]}>
                          {doc.title}
                        </Text>
                        <Text
                          style={[
                            styles.docNavTag,
                            {
                              color: active
                                ? theme.accent
                                : theme.textSecondary,
                            },
                          ]}>
                          {doc.tag}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              ) : (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.docTabsMobile}>
                  {SAMPLE_DOCUMENTS.map((doc) => {
                    const active = doc.id === selectedDoc.id;
                    return (
                      <Pressable
                        key={doc.id}
                        accessibilityRole="button"
                        onPress={() => {
                          setSelectedDocId(doc.id);
                          setCopiedDoc(false);
                        }}
                        style={[
                          styles.docChip,
                          {
                            backgroundColor: active
                              ? theme.accent
                              : theme.surface,
                            borderColor: active ? theme.accent : theme.border,
                          },
                        ]}>
                        <Text
                          style={[
                            styles.docChipText,
                            { color: active ? '#FFFFFF' : theme.text },
                          ]}>
                          {doc.title}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              )}

              {/* Checklist Box */}
              <View
                style={[
                  styles.surfaceBox,
                  {
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                  },
                ]}>
                <Text style={[styles.monoLabel, { color: theme.accent }]}>
                  {selectedDoc.tag.toUpperCase()}
                </Text>
                <Text style={[styles.docTitle, { color: theme.text }]}>
                  {selectedDoc.title}
                </Text>
                <Text style={[styles.bodyText, { color: theme.textSecondary }]}>
                  {selectedDoc.whenUsed}
                </Text>

                <Text
                  style={[
                    styles.monoLabel,
                    { color: theme.textSecondary, marginTop: 8 },
                  ]}>
                  UNA-USA FORMATTING CHECKLIST
                </Text>
                {selectedDoc.checklist.map((item, idx) => (
                  <View key={idx} style={styles.checkRow}>
                    <Text style={[styles.checkMark, { color: theme.forGreen }]}>
                      ✓
                    </Text>
                    <Text style={[styles.bodyText, { color: theme.text }]}>
                      {item}
                    </Text>
                  </View>
                ))}

                {DOC_OUTGOING_LINKS[selectedDoc.id] && (
                  <DeepLinkList links={DOC_OUTGOING_LINKS[selectedDoc.id]} />
                )}
              </View>
            </View>

            {/* Right Document Paper Pane */}
            <View
              onLayout={(e) => {
                paperY.current = e.nativeEvent.layout.y;
              }}
              style={[
                styles.paperPane,
                {
                  backgroundColor: theme.surface,
                  borderColor: highlightedDoc ? theme.accent : theme.border,
                  borderWidth: highlightedDoc ? 2 : 1,
                },
              ]}>
              <View
                style={[
                  styles.paperToolbar,
                  { borderBottomColor: theme.border },
                ]}>
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.monoLabel, { color: theme.textSecondary }]}>
                    ANNOTATED SAMPLE DOCUMENT
                  </Text>
                  <Text style={[styles.paperSubTitle, { color: theme.text }]}>
                    {selectedDoc.title}
                  </Text>
                </View>
                <DiplomaticButton
                  variant={copiedDoc ? 'for' : 'primary'}
                  label={
                    copiedDoc
                      ? 'Copied'
                      : Platform.OS === 'web'
                        ? 'Copy template'
                        : 'Copy / Share'
                  }
                  onPress={handleCopyDoc}
                />
              </View>

              <Text
                selectable
                style={[styles.paperText, { color: theme.text }]}>
                {selectedDoc.content}
              </Text>
            </View>
          </View>
        ) : (
          <View>
            <View
              style={[
                styles.clauseToolbar,
                isWide && styles.clauseToolbarWide,
              ]}>
              <View style={styles.clauseTypeRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setClauseType('Preambulatory')}
                  style={[
                    styles.clauseTypeBtn,
                    {
                      backgroundColor:
                        clauseType === 'Preambulatory'
                          ? theme.accent
                          : theme.surface,
                      borderColor:
                        clauseType === 'Preambulatory'
                          ? theme.accent
                          : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.clauseTypeText,
                      {
                        color:
                          clauseType === 'Preambulatory'
                            ? '#FFFFFF'
                            : theme.text,
                      },
                    ]}>
                    Preambulatory (Italic, ,)
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setClauseType('Operative')}
                  style={[
                    styles.clauseTypeBtn,
                    {
                      backgroundColor:
                        clauseType === 'Operative'
                          ? theme.accent
                          : theme.surface,
                      borderColor:
                        clauseType === 'Operative'
                          ? theme.accent
                          : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.clauseTypeText,
                      {
                        color:
                          clauseType === 'Operative' ? '#FFFFFF' : theme.text,
                      },
                    ]}>
                    Operative (Underlined, ;)
                  </Text>
                </Pressable>
              </View>

              <TextInput
                value={clauseSearch}
                onChangeText={setClauseSearch}
                placeholder={`Search ${clauseType.toLowerCase()} clauses...`}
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
            </View>

            <Text style={[styles.clauseHelper, { color: theme.textSecondary }]}>
              Tap any clause to copy it with proper UNA-USA punctuation.
            </Text>

            {filteredClauses.length === 0 ? (
              <StateNotice
                kind="empty"
                title="No matching clauses"
                message={`No ${clauseType.toLowerCase()} clauses matched "${clauseSearch}".`}
                actionLabel="Clear search"
                onAction={() => setClauseSearch('')}
              />
            ) : (
              <View
                style={[styles.clauseGrid, isWide && styles.clauseGridWide]}>
                {filteredClauses.map((clause) => {
                  const isCopied = copiedClause === clause.phrase;
                  const clauseKey = `${clause.type}::${clause.phrase}`;
                  const pinned = isClausePinned(clauseKey);
                  return (
                    <View
                      key={clause.phrase}
                      style={[
                        styles.clauseCard,
                        isDesktop
                          ? styles.clauseCardDesktop
                          : isWide
                            ? styles.clauseCardTablet
                            : null,
                        {
                          backgroundColor: isCopied
                            ? theme.forGreenBg
                            : theme.surface,
                          borderColor: isCopied ? theme.forGreen : theme.border,
                        },
                      ]}>
                      <View style={styles.clauseTop}>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`Copy ${clause.phrase}`}
                          onPress={() => handleCopyClause(clause.phrase)}
                          style={styles.clauseCopyArea}>
                          <View style={styles.clausePhraseRow}>
                            <Text
                              style={[
                                styles.clausePhrase,
                                {
                                  color: theme.accent,
                                  fontStyle:
                                    clause.type === 'Preambulatory'
                                      ? 'italic'
                                      : 'normal',
                                  textDecorationLine:
                                    clause.type === 'Operative'
                                      ? 'underline'
                                      : 'none',
                                },
                              ]}>
                              {clause.phrase}
                            </Text>
                            {clause.scOnly && (
                              <View
                                style={[
                                  styles.scBadge,
                                  {
                                    backgroundColor: theme.warningAmberBg,
                                    borderColor: theme.warningAmber,
                                  },
                                ]}>
                                <Text
                                  style={[
                                    styles.scBadgeText,
                                    { color: theme.warningAmber },
                                  ]}>
                                  SC Only
                                </Text>
                              </View>
                            )}
                            {isCopied && (
                              <Text
                                style={[
                                  styles.copiedBadge,
                                  { color: theme.forGreen },
                                ]}>
                                Copied
                              </Text>
                            )}
                          </View>
                          <Text
                            style={[
                              styles.clauseHint,
                              { color: theme.textSecondary },
                            ]}>
                            {clause.hint}
                          </Text>
                        </Pressable>

                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={
                            pinned ? 'Unpin clause' : 'Pin clause to kit'
                          }
                          onPress={() => togglePinnedClause(clauseKey)}
                          style={[
                            styles.pinMiniBtn,
                            {
                              borderColor: pinned
                                ? theme.forGreen
                                : theme.border,
                              backgroundColor: pinned
                                ? theme.forGreenBg
                                : theme.background,
                            },
                          ]}>
                          <Text
                            style={[
                              styles.pinMiniText,
                              {
                                color: pinned
                                  ? theme.forGreen
                                  : theme.textSecondary,
                              },
                            ]}>
                            {pinned ? 'Pinned' : 'Pin'}
                          </Text>
                        </Pressable>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        )}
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
  headerRow: {
    paddingBottom: 16,
    marginBottom: 20,
    borderBottomWidth: 1,
    gap: 14,
  },
  headerRowWide: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
    gap: 4,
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
    lineHeight: 22,
  },
  segmentWrap: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: Radius,
    borderWidth: 1,
  },
  segmentWrapWide: {
    width: 340,
  },
  segmentBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  segmentText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  splitLayout: { gap: 16 },
  splitLayoutWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 20,
  },
  sidebar: { gap: 14 },
  sidebarWide: { width: 340 },
  listSurface: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  listHeader: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  monoLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  docNavRow: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 48,
    gap: 2,
  },
  docNavTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  docNavTag: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
  },
  docTabsMobile: { gap: 8, paddingBottom: 4 },
  docChip: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: Radius,
    borderWidth: 1,
    justifyContent: 'center',
  },
  docChipText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  surfaceBox: {
    borderRadius: Radius,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  docTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  bodyText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
    flexShrink: 1,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  checkMark: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.body,
    fontWeight: '700',
  },
  paperPane: {
    flex: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  paperToolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    gap: 12,
  },
  paperSubTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
    marginTop: 2,
  },
  paperText: {
    padding: 20,
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.body,
    lineHeight: 24,
  },
  clauseToolbar: { gap: 10, marginBottom: 10 },
  clauseToolbarWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  clauseTypeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  clauseTypeBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clauseTypeText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  searchInput: {
    minHeight: 44,
    borderRadius: Radius,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  searchInputWide: { flex: 1, maxWidth: 380 },
  clauseHelper: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    marginBottom: 12,
  },
  clauseGrid: { gap: 10 },
  clauseGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  clauseCard: {
    borderRadius: Radius,
    borderWidth: 1,
    padding: 14,
    width: '100%',
    gap: 6,
  },
  clauseCardTablet: { width: '48.8%' },
  clauseCardDesktop: { width: '32.2%' },
  clauseTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  clauseCopyArea: {
    flex: 1,
    minHeight: 44,
    gap: 4,
  },
  clausePhraseRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  clausePhrase: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
    flexShrink: 1,
  },
  scBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  scBadgeText: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  copiedBadge: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  clauseHint: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
  },
  pinMiniBtn: {
    minHeight: 44,
    minWidth: 64,
    paddingHorizontal: 10,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinMiniText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
});
