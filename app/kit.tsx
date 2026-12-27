import React, { useState } from 'react';
import { router, Stack } from 'expo-router';
import {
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
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import { CountryPlacard, Delegation } from '@/components/CountryPlacard';
import { StateNotice } from '@/components/StateNotice';
import { useAppPreferences } from '@/context/AppPreferencesContext';
import { POINTS_AND_MOTIONS } from '@/data/pointsAndMotions';
import { OPERATIVE_CLAUSES, PREAMBULATORY_CLAUSES } from '@/data/clauses';
import { findCountryByCodeOrName } from '@/data/unCountries';
import { copyOrShareText } from '@/utils/clipboard';

export default function ConferenceKitScreen() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const {
    kit,
    updateKitProfile,
    togglePinnedMotion,
    togglePinnedClause,
  } = useAppPreferences();

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const countryName = kit.country.trim();
  const matchedCountry = findCountryByCodeOrName(countryName);
  const code = matchedCountry
    ? matchedCountry.code
    : countryName
      ? (countryName.split(/\s+/).length >= 2
          ? `${countryName.split(/\s+/)[0][0]}${countryName.split(/\s+/)[1][0]}`
          : countryName.slice(0, 2)
        ).toUpperCase()
      : 'UN';

  const myPlacard: Delegation = {
    code,
    name: matchedCountry ? matchedCountry.name : countryName || 'Your Assigned Country',
    isObserver: matchedCountry?.isObserver,
  };

  const pinnedMotionItems = POINTS_AND_MOTIONS.filter((m) =>
    kit.pinnedMotions.includes(m.id)
  );

  const allClauses = [...PREAMBULATORY_CLAUSES, ...OPERATIVE_CLAUSES];
  const pinnedClauseItems = kit.pinnedClauses
    .map((key) => {
      const [type, phrase] = key.split('::');
      return allClauses.find((c) => c.type === type && c.phrase === phrase);
    })
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const handleCopy = async (id: string, text: string, title: string) => {
    const ok = await copyOrShareText(text, title);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  const introScript = `Honorable Chair, fellow delegates, the delegation of ${countryName || '[Your Country]'} is ${kit.rollCallStatus}${kit.committee ? ` in ${kit.committee}` : ''}${kit.topic ? ` on the topic of ${kit.topic}` : ''}.`;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ title: 'My Conference Kit' }} />
      <ResponsiveContainer maxWidth={860}>
        {/* Editorial Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            SAVED OFFLINE · PERSONAL COMMITTEE KIT
          </Text>
          <Text style={[styles.pageTitle, { color: theme.text }]}>
            My Conference Kit
          </Text>
          <Text style={[styles.lead, { color: theme.textSecondary }]}>
            Keep your assigned country, go-to motions, and favorite resolution
            clauses pinned in one place during live debate.
          </Text>
        </View>

        {/* 1. My Delegation Profile */}
        <View
          style={[
            styles.panel,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.sectionTag, { color: theme.accent }]}>
            01 / MY ASSIGNMENT
          </Text>

          <CountryPlacard
            delegation={myPlacard}
            size="large"
            subtitle={kit.committee ? kit.committee.toUpperCase() : 'DELEGATE PLACARD'}
          />

          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
              ASSIGNED COUNTRY
            </Text>
            <TextInput
              value={kit.country}
              onChangeText={(text) => updateKitProfile({ country: text })}
              placeholder="e.g. Republic of Estonia"
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.input,
                {
                  backgroundColor: theme.background,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
            />
          </View>

          <View style={styles.twoColRow}>
            <View style={[styles.fieldGroup, { flex: 1 }]}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                COMMITTEE
              </Text>
              <TextInput
                value={kit.committee}
                onChangeText={(text) => updateKitProfile({ committee: text })}
                placeholder="e.g. DISEC"
                placeholderTextColor={theme.textSecondary}
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                    color: theme.text,
                  },
                ]}
              />
            </View>

            <View style={[styles.fieldGroup, { flex: 1.5 }]}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                TOPIC
              </Text>
              <TextInput
                value={kit.topic}
                onChangeText={(text) => updateKitProfile({ topic: text })}
                placeholder="e.g. Securing Critical Infrastructure"
                placeholderTextColor={theme.textSecondary}
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                    color: theme.text,
                  },
                ]}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
              ROLL CALL CHOICE
            </Text>
            <View style={styles.toggleRow}>
              {(['Present', 'Present and Voting'] as const).map((status) => {
                const active = kit.rollCallStatus === status;
                return (
                  <Pressable
                    key={status}
                    accessibilityRole="button"
                    onPress={() => updateKitProfile({ rollCallStatus: status })}
                    style={[
                      styles.statusBtn,
                      {
                        backgroundColor: active
                          ? theme.accent
                          : theme.background,
                        borderColor: active ? theme.accent : theme.border,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.statusBtnText,
                        { color: active ? '#FFFFFF' : theme.text },
                      ]}>
                      {status}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <DiplomaticButton
            variant={copiedId === 'intro' ? 'for' : 'secondary'}
            label={
              copiedId === 'intro'
                ? 'Copied Intro Script'
                : 'Copy My Opening Intro Line'
            }
            onPress={() => handleCopy('intro', introScript, 'My Intro Line')}
          />
        </View>

        {/* 2. Pinned Go-To Motions */}
        <View
          style={[
            styles.panel,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <View style={styles.panelHeaderRow}>
            <Text style={[styles.sectionTag, { color: theme.accent }]}>
              02 / PINNED MOTIONS ({pinnedMotionItems.length})
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/motions')}
              style={styles.smallLinkBtn}>
              <Text style={[styles.smallLinkText, { color: theme.accent }]}>
                Browse all →
              </Text>
            </Pressable>
          </View>

          {pinnedMotionItems.length === 0 ? (
            <StateNotice
              kind="empty"
              title="No motions pinned yet"
              message="Tap 'Pin to Kit' on any motion in the Motions tab so your go-to wording is always one tap away."
              actionLabel="Open Motions"
              onAction={() => router.push('/motions')}
            />
          ) : (
            <View style={[styles.listTable, { borderColor: theme.border }]}>
              {pinnedMotionItems.map((m, idx) => (
                <View
                  key={m.id}
                  style={[
                    styles.itemRow,
                    idx > 0 && {
                      borderTopWidth: 1,
                      borderTopColor: theme.border,
                    },
                  ]}>
                  <View style={styles.itemCopy}>
                    <Pressable
                      onPress={() =>
                        router.push(`/motions?item=${m.id}&from=Conference+Kit`)
                      }>
                      <Text style={[styles.itemTitle, { color: theme.text }]}>
                        #{m.precedence} {m.name}
                      </Text>
                    </Pressable>
                    <Text
                      style={[styles.itemSub, { color: theme.textSecondary }]}>
                      {m.formalWording}
                    </Text>
                  </View>
                  <View style={styles.rowActions}>
                    <DiplomaticButton
                      label={copiedId === m.id ? 'Copied' : 'Copy'}
                      variant={copiedId === m.id ? 'for' : 'secondary'}
                      onPress={() =>
                        handleCopy(
                          m.id,
                          countryName
                            ? m.formalWording.replace('[Country]', countryName)
                            : m.formalWording,
                          m.name
                        )
                      }
                    />
                    <DiplomaticButton
                      label="Unpin"
                      onPress={() => togglePinnedMotion(m.id)}
                    />
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* 3. Pinned Favorite Clauses */}
        <View
          style={[
            styles.panel,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <View style={styles.panelHeaderRow}>
            <Text style={[styles.sectionTag, { color: theme.accent }]}>
              03 / PINNED CLAUSES ({pinnedClauseItems.length})
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/docs?section=clauses')}
              style={styles.smallLinkBtn}>
              <Text style={[styles.smallLinkText, { color: theme.accent }]}>
                Browse all →
              </Text>
            </Pressable>
          </View>

          {pinnedClauseItems.length === 0 ? (
            <StateNotice
              kind="empty"
              title="No clauses pinned yet"
              message="Pin your favorite Preambulatory and Operative verbs in the Docs → Clauses tab for fast resolution drafting."
              actionLabel="Browse Clauses"
              onAction={() => router.push('/docs?section=clauses')}
            />
          ) : (
            <View style={[styles.listTable, { borderColor: theme.border }]}>
              {pinnedClauseItems.map((c, idx) => {
                const key = `${c.type}::${c.phrase}`;
                const formatted =
                  c.type === 'Preambulatory'
                    ? `${c.phrase} ...,`
                    : `${c.phrase} ...;`;
                return (
                  <View
                    key={key}
                    style={[
                      styles.itemRow,
                      idx > 0 && {
                        borderTopWidth: 1,
                        borderTopColor: theme.border,
                      },
                    ]}>
                    <View style={styles.itemCopy}>
                      <Text
                        style={[
                          styles.itemTitle,
                          {
                            color: theme.accent,
                            fontStyle:
                              c.type === 'Preambulatory' ? 'italic' : 'normal',
                            textDecorationLine:
                              c.type === 'Operative' ? 'underline' : 'none',
                          },
                        ]}>
                        {c.phrase}
                      </Text>
                      <Text
                        style={[styles.itemSub, { color: theme.textSecondary }]}>
                        {c.type} · {c.hint}
                      </Text>
                    </View>
                    <View style={styles.rowActions}>
                      <DiplomaticButton
                        label={copiedId === key ? 'Copied' : 'Copy'}
                        variant={copiedId === key ? 'for' : 'secondary'}
                        onPress={() => handleCopy(key, formatted, c.phrase)}
                      />
                      <DiplomaticButton
                        label="Unpin"
                        onPress={() => togglePinnedClause(key)}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          )}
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
  pageTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
  },
  lead: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  panel: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    gap: 14,
    marginBottom: 20,
  },
  panelHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTag: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  smallLinkBtn: {
    minHeight: 44,
    justifyContent: 'center',
  },
  smallLinkText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  twoColRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statusBtn: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  statusBtnText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  listTable: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  itemRow: {
    padding: 14,
    gap: 10,
  },
  itemCopy: {
    gap: 4,
  },
  itemTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  itemSub: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
  },
  rowActions: {
    flexDirection: 'row',
    gap: 8,
  },
});
