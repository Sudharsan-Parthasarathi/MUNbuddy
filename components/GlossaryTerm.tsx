import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export const MUN_GLOSSARY: Record<string, GlossaryEntry> = {
  delegate: {
    term: 'Delegate',
    definition:
      'A student who speaks and votes on behalf of an assigned country during a Model UN conference.',
  },
  committee: {
    term: 'Committee',
    definition:
      'A group of countries (usually 15 to 60 delegates) debating one specific global topic, such as cybersecurity or climate.',
  },
  placard: {
    term: 'Placard',
    definition:
      'A stiff card with your country’s name printed on it. You raise it high to ask to speak, propose a motion, or vote.',
  },
  chair: {
    term: 'Chair',
    definition:
      'The student leader sitting at the front desk who runs the meeting, calls on speakers, and enforces the Rules of Procedure.',
  },
  dais: {
    term: 'Dais',
    definition:
      'The front table where the Chair, Vice-Chair, and Rapporteur sit to manage the committee room.',
  },
  resolution: {
    term: 'Resolution',
    definition:
      'The formal written solution that delegates draft together and vote on at the end of debate.',
  },
  caucus: {
    term: 'Caucus',
    definition:
      'A timed discussion block—either structured speeches (Moderated) or walking around to negotiate (Unmoderated).',
  },
};

interface GlossaryChipsProps {
  terms: (keyof typeof MUN_GLOSSARY)[];
  activeKey: string | null;
  onSelect: (key: string | null) => void;
}

export function GlossaryBar({ terms, activeKey, onSelect }: GlossaryChipsProps) {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const activeEntry = activeKey ? MUN_GLOSSARY[activeKey] : null;

  return (
    <View style={styles.wrap}>
      <Text style={[styles.hint, { color: theme.textSecondary }]}>
        TAP A TERM FOR ITS DEFINITION
      </Text>
      <View style={styles.chipsRow}>
        {terms.map((key) => {
          const entry = MUN_GLOSSARY[key];
          if (!entry) return null;
          const selected = activeKey === key;
          return (
            <Pressable
              key={key}
              accessibilityRole="button"
              onPress={() => onSelect(selected ? null : key)}
              style={[
                styles.chip,
                {
                  backgroundColor: selected
                    ? theme.accentSubtle
                    : theme.surface,
                  borderColor: selected ? theme.accent : theme.border,
                },
              ]}>
              <Text
                style={[
                  styles.chipText,
                  { color: selected ? theme.accent : theme.text },
                ]}>
                {entry.term}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {activeEntry && (
        <View
          style={[
            styles.definitionBox,
            {
              backgroundColor: theme.accentSubtle,
              borderColor: theme.accent,
            },
          ]}>
          <View style={styles.defHeader}>
            <Text style={[styles.defTerm, { color: theme.accent }]}>
              {activeEntry.term}
            </Text>
            <Pressable
              accessibilityLabel="Close definition"
              onPress={() => onSelect(null)}
              style={styles.closeBtn}>
              <Text style={[styles.closeText, { color: theme.accent }]}>
                Close
              </Text>
            </Pressable>
          </View>
          <Text style={[styles.defBody, { color: theme.text }]}>
            {activeEntry.definition}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
  },
  hint: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: Radius,
    borderWidth: 1,
    justifyContent: 'center',
  },
  chipText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  definitionBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 14,
    gap: 6,
  },
  defHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  defTerm: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  closeBtn: {
    minHeight: 36,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  closeText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  defBody: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
  },
});
