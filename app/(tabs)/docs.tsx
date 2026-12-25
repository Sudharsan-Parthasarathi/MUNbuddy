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
import { SAMPLE_DOCUMENTS } from '@/data/sampleDocuments';
import { OPERATIVE_CLAUSES, PREAMBULATORY_CLAUSES } from '@/data/clauses';

export default function DocsScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];

  const [section, setSection] = useState<'samples' | 'clauses'>('samples');
  const [selectedDocId, setSelectedDocId] = useState(SAMPLE_DOCUMENTS[0].id);

  const [clauseType, setClauseType] = useState<'Preambulatory' | 'Operative'>(
    'Preambulatory'
  );
  const [clauseSearch, setClauseSearch] = useState('');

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

  const handleShareDoc = async () => {
    try {
      await Share.share({
        title: `MUNbuddy Sample: ${selectedDoc.title}`,
        message: selectedDoc.content,
      });
    } catch {
      // ignore
    }
  };

  const handleShareClause = async (phrase: string) => {
    try {
      await Share.share({
        message:
          clauseType === 'Preambulatory' ? `${phrase} ...,` : `${phrase} ...;`,
      });
    } catch {
      // ignore
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Top Segmented Toggle */}
      <View
        style={[
          styles.segmentWrap,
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
            Sample Documents (6)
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

      {section === 'samples' ? (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Doc Selector Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.docTabs}>
            {SAMPLE_DOCUMENTS.map((doc) => {
              const active = doc.id === selectedDoc.id;
              return (
                <Pressable
                  key={doc.id}
                  onPress={() => setSelectedDocId(doc.id)}
                  style={[
                    styles.docChip,
                    {
                      backgroundColor: active ? theme.tint : theme.surface,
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

          {/* Doc Info & Checklist */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <View style={styles.docHeader}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.docTag, { color: theme.tint }]}>
                  {selectedDoc.tag.toUpperCase()}
                </Text>
                <Text style={[styles.docTitle, { color: theme.text }]}>
                  {selectedDoc.title}
                </Text>
              </View>
              <Pressable
                onPress={handleShareDoc}
                style={[styles.shareBtn, { backgroundColor: theme.tint }]}>
                <Text style={styles.shareBtnText}>Copy / Share</Text>
              </Pressable>
            </View>

            <Text style={[styles.whenUsed, { color: theme.textSecondary }]}>
              {selectedDoc.whenUsed}
            </Text>

            <Text style={[styles.checklistTitle, { color: theme.textSecondary }]}>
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

          {/* Full Sample Document Paper */}
          <View
            style={[
              styles.paperBox,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}>
            <Text style={[styles.paperLabel, { color: theme.textSecondary }]}>
              ANNOTATED SAMPLE TEMPLATE
            </Text>
            <Text selectable style={[styles.paperText, { color: theme.text }]}>
              {selectedDoc.content}
            </Text>
          </View>
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>
          <View style={styles.clauseControls}>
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
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
            />
          </View>

          <ScrollView
            contentContainerStyle={styles.clauseList}
            showsVerticalScrollIndicator={false}>
            {filteredClauses.map((clause) => (
              <Pressable
                key={clause.phrase}
                onPress={() => handleShareClause(clause.phrase)}
                style={[
                  styles.clauseCard,
                  {
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                  },
                ]}>
                <View style={styles.clauseTop}>
                  <Text
                    style={[
                      styles.clausePhrase,
                      {
                        color: theme.tint,
                        fontStyle:
                          clause.type === 'Preambulatory' ? 'italic' : 'normal',
                        textDecorationLine:
                          clause.type === 'Operative' ? 'underline' : 'none',
                      },
                    ]}>
                    {clause.phrase}
                  </Text>
                  {clause.scOnly && (
                    <View
                      style={[
                        styles.scBadge,
                        { backgroundColor: theme.warningBg },
                      ]}>
                      <Text style={[styles.scBadgeText, { color: theme.warning }]}>
                        SC Only
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.clauseHint, { color: theme.textSecondary }]}>
                  {clause.hint}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  segmentWrap: {
    flexDirection: 'row',
    margin: 16,
    marginBottom: 10,
    padding: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  docTabs: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },
  docChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  docChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  docHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 10,
  },
  docTag: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  docTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 2,
  },
  shareBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  shareBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  whenUsed: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  checklistTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginBottom: 6,
  },
  checkRow: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  checkMark: {
    fontWeight: '800',
    marginRight: 8,
  },
  checkText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
  paperBox: {
    marginHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  paperLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  paperText: {
    fontSize: 13,
    lineHeight: 20,
  },
  clauseControls: {
    paddingHorizontal: 16,
  },
  clauseTypeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  clauseTypeBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  clauseTypeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 8,
  },
  clauseList: {
    padding: 16,
    paddingTop: 6,
    paddingBottom: 32,
  },
  clauseCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
  },
  clauseTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  clausePhrase: {
    fontSize: 16,
    fontWeight: '700',
  },
  scBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  scBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  clauseHint: {
    fontSize: 13,
    lineHeight: 18,
  },
});
