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
import { SAMPLE_DOCUMENTS } from '@/data/sampleDocuments';
import { OPERATIVE_CLAUSES, PREAMBULATORY_CLAUSES } from '@/data/clauses';
import { copyOrShareText } from '@/utils/clipboard';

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
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const isDark = colorScheme === 'dark';
  const { isWide, isDesktop } = useResponsive();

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
      if (targetClauseType === 'Operative' || targetClauseType === 'Preambulatory') {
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
      clauseType === 'Preambulatory' ? PREAMBULATORY_CLAUSES : OPERATIVE_CLAUSES;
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
    <ScrollView
      ref={scrollRef}
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer>
        <ReturnBanner from={from} />
        {/* Top Header + Segmented Switch */}
        <View style={[styles.topBar, isWide && styles.topBarWide]}>
          {isWide && (
            <View>
              <Text style={[styles.pageTitle, { color: theme.text }]}>
                Sample Documents & Clauses
              </Text>
              <Text style={[styles.pageSub, { color: theme.textSecondary }]}>
                UNA-USA formatted templates and 83 ready-to-copy UN resolution
                clauses.
              </Text>
            </View>
          )}

          <View
            style={[
              styles.segmentWrap,
              isWide && styles.segmentWrapWide,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Pressable
              onPress={() => setSection('samples')}
              style={[
                styles.segmentBtn,
                section === 'samples' && { backgroundColor: theme.tint },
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
              onPress={() => setSection('clauses')}
              style={[
                styles.segmentBtn,
                section === 'clauses' && { backgroundColor: theme.tint },
              ]}>
              <Text
                style={[
                  styles.segmentText,
                  {
                    color:
                      section === 'clauses' ? '#FFFFFF' : theme.textSecondary,
                  },
                ]}>
                Clauses Bank (83)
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
                    styles.card,
                    cardShadow(isDark),
                    {
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                    },
                  ]}>
                  <Text
                    style={[styles.sidebarLabel, { color: theme.textSecondary }]}>
                    SELECT DOCUMENT
                  </Text>
                  <View style={styles.docListVertical}>
                    {SAMPLE_DOCUMENTS.map((doc) => {
                      const active = doc.id === selectedDoc.id;
                      return (
                        <Pressable
                          key={doc.id}
                          onPress={() => {
                            setSelectedDocId(doc.id);
                            setCopiedDoc(false);
                          }}
                          style={[
                            styles.docNavItem,
                            {
                              backgroundColor: active
                                ? theme.tint
                                : 'transparent',
                            },
                          ]}>
                          <Text
                            style={[
                              styles.docNavTitle,
                              { color: active ? '#FFFFFF' : theme.text },
                            ]}>
                            {doc.title}
                          </Text>
                          <Text
                            style={[
                              styles.docNavTag,
                              {
                                color: active
                                  ? '#DBEAFE'
                                  : theme.textSecondary,
                              },
                            ]}>
                            {doc.tag}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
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
                        onPress={() => {
                          setSelectedDocId(doc.id);
                          setCopiedDoc(false);
                        }}
                        style={[
                          styles.docChip,
                          {
                            backgroundColor: active
                              ? theme.tint
                              : theme.surface,
                            borderColor: active ? theme.tint : theme.border,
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

              {/* Checklist Card */}
              <View
                style={[
                  styles.card,
                  cardShadow(isDark),
                  {
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                  },
                ]}>
                <Text style={[styles.docTag, { color: theme.tint }]}>
                  {selectedDoc.tag.toUpperCase()}
                </Text>
                <Text style={[styles.docTitle, { color: theme.text }]}>
                  {selectedDoc.title}
                </Text>
                <Text
                  style={[styles.whenUsed, { color: theme.textSecondary }]}>
                  {selectedDoc.whenUsed}
                </Text>

                <Text
                  style={[
                    styles.checklistTitle,
                    { color: theme.textSecondary },
                  ]}>
                  UNA-USA FORMATTING CHECKLIST
                </Text>
                {selectedDoc.checklist.map((item, idx) => (
                  <View key={idx} style={styles.checkRow}>
                    <Text style={[styles.checkMark, { color: theme.success }]}>
                      ✓
                    </Text>
                    <Text style={[styles.checkText, { color: theme.text }]}>
                      {item}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Right Document Paper Pane */}
            <View
              onLayout={(e) => {
                paperY.current = e.nativeEvent.layout.y;
              }}
              style={[
                styles.paperPane,
                cardShadow(isDark),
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
                <View>
                  <Text
                    style={[styles.paperLabel, { color: theme.textSecondary }]}>
                    ANNOTATED SAMPLE TEMPLATE
                  </Text>
                  <Text style={[styles.paperSubTitle, { color: theme.text }]}>
                    {selectedDoc.title}
                  </Text>
                </View>
                <Pressable
                  onPress={handleCopyDoc}
                  style={[
                    styles.copyDocBtn,
                    {
                      backgroundColor: copiedDoc ? theme.success : theme.tint,
                    },
                  ]}>
                  <Text style={styles.copyDocBtnText}>
                    {copiedDoc
                      ? 'Copied ✓'
                      : Platform.OS === 'web'
                        ? 'Copy Template'
                        : 'Copy / Share'}
                  </Text>
                </Pressable>
              </View>

              <Text selectable style={[styles.paperText, { color: theme.text }]}>
                {selectedDoc.content}
              </Text>

              {DOC_OUTGOING_LINKS[selectedDoc.id] && (
                <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
                  <DeepLinkList
                    heading="RELATED RULES & TOOLS"
                    links={DOC_OUTGOING_LINKS[selectedDoc.id]}
                  />
                </View>
              )}
            </View>
          </View>
        ) : (
          <View>
            <View style={[styles.clauseToolbar, isWide && styles.clauseToolbarWide]}>
              <View style={styles.clauseTypeRow}>
                <Pressable
                  onPress={() => setClauseType('Preambulatory')}
                  style={[
                    styles.clauseTypeBtn,
                    {
                      backgroundColor:
                        clauseType === 'Preambulatory'
                          ? theme.tint
                          : theme.surface,
                      borderColor:
                        clauseType === 'Preambulatory'
                          ? theme.tint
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
                  onPress={() => setClauseType('Operative')}
                  style={[
                    styles.clauseTypeBtn,
                    {
                      backgroundColor:
                        clauseType === 'Operative' ? theme.tint : theme.surface,
                      borderColor:
                        clauseType === 'Operative' ? theme.tint : theme.border,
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
              Tap any clause card to copy it with proper UNA-USA punctuation.
            </Text>

            <View style={[styles.clauseGrid, isWide && styles.clauseGridWide]}>
              {filteredClauses.map((clause) => {
                const isCopied = copiedClause === clause.phrase;
                return (
                  <Pressable
                    key={clause.phrase}
                    onPress={() => handleCopyClause(clause.phrase)}
                    style={[
                      styles.clauseCard,
                      isDesktop
                        ? styles.clauseCardDesktop
                        : isWide
                          ? styles.clauseCardTablet
                          : null,
                      cardShadow(isDark),
                      {
                        backgroundColor: theme.surface,
                        borderColor: isCopied ? theme.success : theme.border,
                      },
                    ]}>
                    <View style={styles.clauseTop}>
                      <Text
                        style={[
                          styles.clausePhrase,
                          {
                            color: theme.tint,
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
                      <View style={styles.clauseBadges}>
                        {clause.scOnly && (
                          <View
                            style={[
                              styles.scBadge,
                              { backgroundColor: theme.warningBg },
                            ]}>
                            <Text
                              style={[
                                styles.scBadgeText,
                                { color: theme.warning },
                              ]}>
                              SC Only
                            </Text>
                          </View>
                        )}
                        {isCopied && (
                          <Text
                            style={[
                              styles.copiedBadge,
                              { color: theme.success },
                            ]}>
                            Copied ✓
                          </Text>
                        )}
                      </View>
                    </View>
                    <Text
                      style={[
                        styles.clauseHint,
                        { color: theme.textSecondary },
                      ]}>
                      {clause.hint}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
      </ResponsiveContainer>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 20, paddingBottom: 48 },
  topBar: { marginBottom: 16, gap: 12 },
  topBarWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  pageTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.4 },
  pageSub: { fontSize: 14, marginTop: 4 },
  segmentWrap: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  segmentWrapWide: {
    width: 340,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
  },
  segmentText: { fontSize: 13, fontWeight: '700' },
  splitLayout: { gap: 14 },
  splitLayoutWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 20,
  },
  sidebar: { gap: 12 },
  sidebarWide: { width: 320 },
  sidebarLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  docListVertical: { gap: 4 },
  docNavItem: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  docNavTitle: { fontSize: 14, fontWeight: '700' },
  docNavTag: { fontSize: 11, fontWeight: '600' },
  docTabsMobile: { gap: 8, paddingBottom: 4 },
  docChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  docChipText: { fontSize: 13, fontWeight: '600' },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  docTag: { fontSize: 11, fontWeight: '800', letterSpacing: 0.7 },
  docTitle: { fontSize: 18, fontWeight: '800', marginTop: 2, marginBottom: 6 },
  whenUsed: { fontSize: 13, lineHeight: 19, marginBottom: 12 },
  checklistTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginBottom: 6,
  },
  checkRow: { flexDirection: 'row', marginBottom: 6 },
  checkMark: { fontWeight: '800', marginRight: 8 },
  checkText: { flex: 1, fontSize: 13, lineHeight: 19 },
  paperPane: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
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
  paperLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  paperSubTitle: { fontSize: 16, fontWeight: '700', marginTop: 2 },
  copyDocBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 9,
  },
  copyDocBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  paperText: {
    padding: 20,
    fontSize: 14,
    lineHeight: 23,
    fontFamily: Platform.OS === 'web' ? "'JetBrains Mono', monospace" : undefined,
  },
  clauseToolbar: { gap: 10, marginBottom: 10 },
  clauseToolbarWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  clauseTypeRow: { flexDirection: 'row', gap: 8 },
  clauseTypeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  clauseTypeText: { fontSize: 13, fontWeight: '700' },
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
  },
  searchInputWide: { flex: 1, maxWidth: 380 },
  clauseHelper: { fontSize: 12, marginBottom: 12 },
  clauseGrid: { gap: 10 },
  clauseGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  clauseCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    width: '100%',
  },
  clauseCardTablet: { width: '48.8%' },
  clauseCardDesktop: { width: '32.2%' },
  clauseTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
    gap: 8,
  },
  clausePhrase: { fontSize: 16, fontWeight: '700', flexShrink: 1 },
  clauseBadges: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  scBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6 },
  scBadgeText: { fontSize: 10, fontWeight: '700' },
  copiedBadge: { fontSize: 11, fontWeight: '800' },
  clauseHint: { fontSize: 13, lineHeight: 18 },
});
