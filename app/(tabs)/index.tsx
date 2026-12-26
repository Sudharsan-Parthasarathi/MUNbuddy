import React, { useState } from 'react';
import { router } from 'expo-router';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import { HOME_SECTIONS, RELIABLE_SOURCES } from '@/data/homeContent';
import { useReducedMotion } from '@/hooks/useReducedMotion';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function HomeScreen() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const reducedMotion = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [showSources, setShowSources] = useState(false);

  const toggleSection = (id: string) => {
    if (!reducedMotion && Platform.OS !== 'web') {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer maxWidth={820}>
        {/* Left-aligned Editorial Heading */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            BEGINNER GUIDE · UNA-USA PROCEDURE
          </Text>
          <Text style={[styles.heading, { color: theme.text }]}>
            Welcome to MUN
          </Text>
          <Text style={[styles.lead, { color: theme.textSecondary }]}>
            Everything a first-time delegate needs to understand Model United
            Nations in plain English.
          </Text>
        </View>

        {/* Scannable Hairline-Divided Sections */}
        <View
          style={[
            styles.listSurface,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          {HOME_SECTIONS.map((section, idx) => {
            const isOpen = expandedIds.includes(section.id);
            return (
              <View
                key={section.id}
                style={[
                  styles.sectionRow,
                  idx > 0 && {
                    borderTopWidth: 1,
                    borderTopColor: theme.border,
                  },
                ]}>
                <Text style={[styles.sectionIndex, { color: theme.accent }]}>
                  0{idx + 1}
                </Text>
                <View style={styles.sectionContent}>
                  <Text style={[styles.question, { color: theme.text }]}>
                    {section.question}
                  </Text>
                  <Text style={[styles.shortAnswer, { color: theme.text }]}>
                    {section.shortAnswer}
                  </Text>

                  {isOpen && (
                    <View
                      style={[
                        styles.detailWrap,
                        { borderLeftColor: theme.border },
                      ]}>
                      {section.readMore.map((para, pIdx) => (
                        <Text
                          key={pIdx}
                          style={[
                            styles.detailPara,
                            { color: theme.textSecondary },
                          ]}>
                          {para}
                        </Text>
                      ))}
                    </View>
                  )}

                  <Pressable
                    accessibilityRole="button"
                    onPress={() => toggleSection(section.id)}
                    style={styles.readMoreBtn}>
                    <Text
                      style={[styles.readMoreText, { color: theme.accent }]}>
                      {isOpen ? 'Show less' : 'Read more'}
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>

        {/* Rules Notice & Reliable Sources */}
        <View
          style={[
            styles.noticeBox,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.noticeLabel, { color: theme.textSecondary }]}>
            NOTE ON ACCURACY
          </Text>
          <Text style={[styles.noticeBody, { color: theme.text }]}>
            This app follows standard UNA-USA Rules of Procedure. Rules differ
            between conferences, so always check your own conference’s official
            guide before committee starts.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => setShowSources((s) => !s)}
            style={styles.readMoreBtn}>
            <Text style={[styles.readMoreText, { color: theme.accent }]}>
              {showSources ? 'Hide sources' : 'View historical & rules sources'}
            </Text>
          </Pressable>

          {showSources && (
            <View
              style={[styles.sourcesList, { borderTopColor: theme.border }]}>
              {RELIABLE_SOURCES.map((src) => (
                <View key={src.name} style={styles.sourceItem}>
                  <Text style={[styles.sourceName, { color: theme.text }]}>
                    {src.name}
                  </Text>
                  <Text
                    style={[styles.sourceNote, { color: theme.textSecondary }]}>
                    {src.note}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Primary CTA to Flow */}
        <View style={styles.ctaWrap}>
          <DiplomaticButton
            variant="primary"
            label="Explore Flow of Debate →"
            onPress={() => router.push('/flow')}
          />
        </View>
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
    marginBottom: 24,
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
    fontSize: TypeScale.display,
    fontWeight: '600',
    marginBottom: 8,
  },
  lead: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  listSurface: {
    borderWidth: 1,
    borderRadius: Radius,
    marginBottom: 24,
  },
  sectionRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 14,
  },
  sectionIndex: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    paddingTop: 4,
    width: 24,
  },
  sectionContent: {
    flex: 1,
  },
  question: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
    marginBottom: 6,
  },
  shortAnswer: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  detailWrap: {
    marginTop: 12,
    paddingLeft: 12,
    borderLeftWidth: 2,
    gap: 10,
  },
  detailPara: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  readMoreBtn: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: 6,
    marginTop: 4,
  },
  readMoreText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  noticeBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    marginBottom: 24,
  },
  noticeLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  noticeBody: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  sourcesList: {
    marginTop: 10,
    paddingTop: 12,
    borderTopWidth: 1,
    gap: 10,
  },
  sourceItem: {
    gap: 2,
  },
  sourceName: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  sourceNote: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    lineHeight: 19,
  },
  ctaWrap: {
    width: '100%',
  },
});
