import React, { useEffect, useRef, useState } from 'react';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { DeepLinkList, type CrossLinkItem } from '@/components/DeepLink';
import { DiplomaticButton } from '@/components/DiplomaticButton';

interface GlossaryItem {
  id: string;
  term: string;
  plainMeaning: string;
  sample: string;
  links?: CrossLinkItem[];
}

const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    id: 'wba',
    term: 'Western Business Attire (WBA)',
    plainMeaning:
      'Formal diplomatic clothing worn at MUN conferences so delegates look professional—such as a suit, blazer with dress pants or knee-length skirt, collared shirt, and closed-toe formal shoes. Jeans, sneakers, and T-shirts are usually not allowed.',
    sample:
      'Sample outfit: Navy blazer, white button-down shirt, dark dress trousers, and dark dress shoes.',
    links: [
      {
        label: 'See Diplomatic Language & Decorum rule',
        href: '/rules?item=decorum&from=Glossary',
      },
    ],
  },
  {
    id: 'placard',
    term: 'Placard',
    plainMeaning:
      'A stiff rectangular card printed with your country’s name. Raise it straight up whenever the Chair asks for speakers, motions, or votes.',
    sample:
      'Sample moment: Chair asks "Are there any motions on the floor?" — you hold your "ESTONIA" placard up clearly.',
    links: [
      {
        label: 'See Roll Call step in Flow',
        href: '/flow/roll-call',
      },
    ],
  },
  {
    id: 'dais',
    term: 'The Dais',
    plainMeaning:
      'The front table where the Chair, Vice-Chair, and Rapporteur sit to run the committee, keep time, and approve Draft Resolutions.',
    sample:
      'Sample note: "To the Dais — Please add Japan to the General Speakers’ List."',
    links: [
      {
        label: 'See sample Committee Note',
        href: '/docs?doc=committee-note&from=Glossary',
      },
    ],
  },
  {
    id: 'bloc',
    term: 'Bloc',
    plainMeaning:
      'A team of countries that share similar goals on the topic and work together during Unmoderated Caucuses to write a Working Paper and Draft Resolution.',
    sample:
      'Sample bloc: Estonia, Japan, Kenya, and Germany team up to write Draft Resolution 1.1 on cyber defense.',
    links: [
      {
        label: 'See sample Working Paper',
        href: '/docs?doc=working-paper&from=Glossary',
      },
    ],
  },
  {
    id: 'quorum',
    term: 'Quorum',
    plainMeaning:
      'The minimum number of countries that must be present in the room for committee debate (1/3) or substantive voting (50% + 1) to be valid under UNA-USA rules.',
    sample:
      'Sample calculation: In a 30-country committee, Debate Quorum is 10 countries and Voting Quorum is 16 countries.',
    links: [
      {
        label: 'Open Quorum Calculator',
        href: '/timer?focus=quorum&from=Glossary',
      },
    ],
  },
  {
    id: 'yield',
    term: 'Yield',
    plainMeaning:
      'What you do with leftover seconds at the end of a General Speakers’ List speech: return them to the Chair, give them to another delegate, or open the floor to questions.',
    sample:
      'Sample line: "With our remaining 15 seconds, the delegation of Estonia yields to the Chair."',
    links: [
      {
        label: 'See Yielding Remaining Time rule',
        href: '/rules?item=yields&from=Glossary',
      },
    ],
  },
];

export default function GlossaryScreen() {
  const { item } = useLocalSearchParams<{ item?: string }>();
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const positions = useRef<Record<string, number>>({});
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!item) return;
    setHighlightedId(item);
    const t1 = setTimeout(() => {
      const y = positions.current[item];
      if (typeof y === 'number') {
        scrollRef.current?.scrollTo({ y: Math.max(0, y - 16), animated: true });
      }
    }, 150);
    const t2 = setTimeout(() => setHighlightedId(null), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [item]);

  return (
    <ScrollView
      ref={scrollRef}
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ title: 'MUN Glossary & Etiquette' }} />
      <ResponsiveContainer maxWidth={780}>
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            BEGINNER REFERENCE · UNA-USA TERMS
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>
            MUN Glossary & Dress Code
          </Text>
          <Text style={[styles.lead, { color: theme.textSecondary }]}>
            Plain-English explanations of common conference terms, each with a
            realistic sample.
          </Text>
        </View>

        <View
          style={[
            styles.listSurface,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          {GLOSSARY_ITEMS.map((entry, idx) => {
            const isHighlighted = highlightedId === entry.id;
            return (
              <View
                key={entry.id}
                onLayout={(e) => {
                  positions.current[entry.id] = e.nativeEvent.layout.y;
                }}
                style={[
                  styles.itemRow,
                  idx > 0 && {
                    borderTopWidth: 1,
                    borderTopColor: theme.border,
                  },
                  isHighlighted && {
                    backgroundColor: theme.accentSubtle,
                  },
                ]}>
                <Text style={[styles.term, { color: theme.text }]}>
                  {entry.term}
                </Text>
                <Text style={[styles.body, { color: theme.text }]}>
                  {entry.plainMeaning}
                </Text>
                <View
                  style={[
                    styles.sampleBox,
                    {
                      backgroundColor: theme.background,
                      borderLeftColor: theme.accent,
                    },
                  ]}>
                  <Text style={[styles.sampleText, { color: theme.textSecondary }]}>
                    {entry.sample}
                  </Text>
                </View>
                {entry.links ? <DeepLinkList links={entry.links} /> : null}
              </View>
            );
          })}
        </View>

        <View style={styles.footer}>
          <DiplomaticButton
            variant="secondary"
            label="← Go Back"
            onPress={() => router.back()}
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
  title: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
  },
  lead: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  listSurface: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
    marginBottom: 24,
  },
  itemRow: {
    padding: 16,
    gap: 8,
  },
  term: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  body: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  sampleBox: {
    borderLeftWidth: 3,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
  },
  sampleText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
  },
  footer: {
    alignSelf: 'flex-start',
  },
});
