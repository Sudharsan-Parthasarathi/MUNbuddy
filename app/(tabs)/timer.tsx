import React, { useEffect, useState } from 'react';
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

const PRESETS = [
  { label: 'GSL 90s', seconds: 90 },
  { label: 'Mod 60s', seconds: 60 },
  { label: 'Mod 45s', seconds: 45 },
  { label: 'Unmod 10m', seconds: 600 },
  { label: 'Unmod 15m', seconds: 900 },
];

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function TimerScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];
  const isDark = colorScheme === 'dark';
  const { isWide } = useResponsive();

  const [initialSeconds, setInitialSeconds] = useState(90);
  const [remaining, setRemaining] = useState(90);
  const [running, setRunning] = useState(false);

  const [presentInput, setPresentInput] = useState('30');

  useEffect(() => {
    if (!running) return;
    if (remaining <= 0) {
      setRunning(false);
      return;
    }
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, remaining]);

  const selectPreset = (seconds: number) => {
    setRunning(false);
    setInitialSeconds(seconds);
    setRemaining(seconds);
  };

  const adjustSeconds = (delta: number) => {
    setRunning(false);
    const next = Math.max(15, initialSeconds + delta);
    setInitialSeconds(next);
    setRemaining(next);
  };

  const progress = initialSeconds > 0 ? remaining / initialSeconds : 0;
  const isWarning = remaining > 0 && remaining <= 15;
  const isFinished = remaining === 0;

  const presentCount = Math.max(0, parseInt(presentInput, 10) || 0);
  const debateQuorum = Math.ceil(presentCount / 3);
  const simpleMajority = Math.floor(presentCount / 2) + 1;
  const twoThirdsMajority = Math.ceil((presentCount * 2) / 3);
  const drSignatories = Math.max(1, Math.ceil(presentCount * 0.2));

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer>
        {isWide && (
          <View style={styles.pageHeader}>
            <Text style={[styles.pageTitle, { color: theme.text }]}>
              Speaker Timer & Quorum Calculator
            </Text>
            <Text style={[styles.pageSub, { color: theme.textSecondary }]}>
              Track GSL speeches, caucuses, and UNA-USA voting thresholds in
              real time.
            </Text>
          </View>
        )}

        <View style={[styles.layout, isWide && styles.layoutWide]}>
          {/* Speaker & Caucus Timer */}
          <View
            style={[
              styles.card,
              isWide && styles.cardHalf,
              cardShadow(isDark),
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
              SPEAKER & CAUCUS TIMER
            </Text>

            <View style={styles.presetsRow}>
              {PRESETS.map((preset) => {
                const active = initialSeconds === preset.seconds;
                return (
                  <Pressable
                    key={preset.label}
                    onPress={() => selectPreset(preset.seconds)}
                    style={[
                      styles.presetBtn,
                      {
                        backgroundColor: active ? theme.tint : theme.surfaceAlt,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.presetText,
                        { color: active ? '#FFFFFF' : theme.text },
                      ]}>
                      {preset.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text
              style={[
                styles.clockText,
                {
                  color: isFinished
                    ? theme.danger
                    : isWarning
                      ? theme.warning
                      : theme.text,
                },
              ]}>
              {formatTime(remaining)}
            </Text>

            {isFinished && (
              <Text style={[styles.statusMsg, { color: theme.danger }]}>
                Time has elapsed — yield to the Chair!
              </Text>
            )}

            <View
              style={[
                styles.progressTrack,
                { backgroundColor: theme.surfaceAlt },
              ]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.round(progress * 100)}%`,
                    backgroundColor: isFinished
                      ? theme.danger
                      : isWarning
                        ? theme.warning
                        : theme.tint,
                  },
                ]}
              />
            </View>

            <View style={styles.actionRow}>
              <Pressable
                onPress={() => adjustSeconds(-15)}
                style={[styles.secondaryBtn, { borderColor: theme.border }]}>
                <Text style={[styles.secondaryBtnText, { color: theme.text }]}>
                  -15s
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  if (remaining === 0) setRemaining(initialSeconds);
                  setRunning((r) => !r);
                }}
                style={[
                  styles.primaryBtn,
                  { backgroundColor: running ? theme.warning : theme.tint },
                ]}>
                <Text style={styles.primaryBtnText}>
                  {running ? 'Pause' : remaining === 0 ? 'Restart' : 'Start'}
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  setRunning(false);
                  setRemaining(initialSeconds);
                }}
                style={[styles.secondaryBtn, { borderColor: theme.border }]}>
                <Text style={[styles.secondaryBtnText, { color: theme.text }]}>
                  Reset
                </Text>
              </Pressable>

              <Pressable
                onPress={() => adjustSeconds(15)}
                style={[styles.secondaryBtn, { borderColor: theme.border }]}>
                <Text style={[styles.secondaryBtnText, { color: theme.text }]}>
                  +15s
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Quorum & Majority Calculator */}
          <View
            style={[
              styles.card,
              isWide && styles.cardHalf,
              cardShadow(isDark),
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
              UNA-USA QUORUM & MAJORITY CALCULATOR
            </Text>
            <Text style={[styles.calcHint, { color: theme.textSecondary }]}>
              Enter the number of delegations present in committee:
            </Text>

            <TextInput
              value={presentInput}
              onChangeText={(t) => setPresentInput(t.replace(/[^0-9]/g, ''))}
              keyboardType="number-pad"
              placeholder="e.g. 30"
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.numberInput,
                {
                  backgroundColor: theme.background,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
            />

            <View style={styles.grid}>
              <View
                style={[styles.metricBox, { backgroundColor: theme.surfaceAlt }]}>
                <Text style={[styles.metricValue, { color: theme.tint }]}>
                  {presentCount > 0 ? simpleMajority : '—'}
                </Text>
                <Text style={[styles.metricLabel, { color: theme.text }]}>
                  Simple Majority
                </Text>
                <Text
                  style={[styles.metricSub, { color: theme.textSecondary }]}>
                  50% + 1 (Caucuses & DRs)
                </Text>
              </View>

              <View
                style={[styles.metricBox, { backgroundColor: theme.surfaceAlt }]}>
                <Text style={[styles.metricValue, { color: theme.tint }]}>
                  {presentCount > 0 ? twoThirdsMajority : '—'}
                </Text>
                <Text style={[styles.metricLabel, { color: theme.text }]}>
                  2/3 Supermajority
                </Text>
                <Text
                  style={[styles.metricSub, { color: theme.textSecondary }]}>
                  Close Debate / Appeal
                </Text>
              </View>

              <View
                style={[styles.metricBox, { backgroundColor: theme.surfaceAlt }]}>
                <Text style={[styles.metricValue, { color: theme.tint }]}>
                  {presentCount > 0 ? debateQuorum : '—'}
                </Text>
                <Text style={[styles.metricLabel, { color: theme.text }]}>
                  Debate Quorum
                </Text>
                <Text
                  style={[styles.metricSub, { color: theme.textSecondary }]}>
                  1/3 of Committee
                </Text>
              </View>

              <View
                style={[styles.metricBox, { backgroundColor: theme.surfaceAlt }]}>
                <Text style={[styles.metricValue, { color: theme.tint }]}>
                  {presentCount > 0 ? drSignatories : '—'}
                </Text>
                <Text style={[styles.metricLabel, { color: theme.text }]}>
                  Est. Signatories
                </Text>
                <Text
                  style={[styles.metricSub, { color: theme.textSecondary }]}>
                  ~20% for Draft Res.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ResponsiveContainer>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 20, paddingBottom: 48 },
  pageHeader: { marginBottom: 20 },
  pageTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.4 },
  pageSub: { fontSize: 14, marginTop: 4 },
  layout: { gap: 16 },
  layoutWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 20,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
  },
  cardHalf: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 14,
  },
  presetsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  presetBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  presetText: {
    fontSize: 12,
    fontWeight: '700',
  },
  clockText: {
    fontSize: 64,
    fontWeight: '800',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
    marginBottom: 6,
  },
  statusMsg: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginVertical: 16,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  primaryBtn: {
    flex: 1.5,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  calcHint: {
    fontSize: 13,
    marginBottom: 10,
  },
  numberInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metricBox: {
    width: '48%',
    borderRadius: 12,
    padding: 14,
  },
  metricValue: {
    fontSize: 28,
    fontWeight: '800',
  },
  metricLabel: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  metricSub: {
    fontSize: 11,
    marginTop: 2,
  },
});
