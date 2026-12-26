import React, { useEffect, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import {
  Animated,
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  UIManager,
  useWindowDimensions,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import {
  CountryPlacard,
  Delegation,
  SAMPLE_DELEGATIONS,
} from '@/components/CountryPlacard';
import { TimerRing } from '@/components/TimerRing';
import { StateNotice } from '@/components/StateNotice';
import { DeepLinkList, ReturnBanner } from '@/components/DeepLink';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { triggerTimerAlert } from '@/utils/timerAlerts';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const PRESETS = [
  { label: 'GSL 90s', seconds: 90 },
  { label: 'Mod 60s', seconds: 60 },
  { label: 'Mod 45s', seconds: 45 },
  { label: 'Unmod 10m', seconds: 600 },
  { label: 'Unmod 15m', seconds: 900 },
];

export default function LiveCommitteeDashboardScreen() {
  const { preset: targetPreset, focus: targetFocus, from } =
    useLocalSearchParams<{
      preset?: string;
      focus?: string;
      from?: string;
    }>();
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const reducedMotion = useReducedMotion();
  const { width } = useWindowDimensions();

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const quorumPanelY = useRef<number>(0);
  const [highlightedPanel, setHighlightedPanel] = useState<
    'timer' | 'quorum' | 'vote' | null
  >(null);

  const isThreeCol = width >= 1120;
  const isTwoCol = width >= 768 && width < 1120;

  // Screen entry transition (220ms ease-out)
  const screenOpacity = useRef(new Animated.Value(reducedMotion ? 1 : 0)).current;
  const [initializing, setInitializing] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  // Timer state
  const [activePresetLabel, setActivePresetLabel] = useState('GSL 90s');
  const [initialSeconds, setInitialSeconds] = useState(90);
  const [remaining, setRemaining] = useState(90);
  const [running, setRunning] = useState(false);
  const [alertsMuted, setAlertsMuted] = useState(false);

  // Speakers' List & Raise Placard state
  const [speakers, setSpeakers] = useState<Delegation[]>(
    SAMPLE_DELEGATIONS.slice(0, 4)
  );
  const [selectedToRaise, setSelectedToRaise] = useState<Delegation>(
    SAMPLE_DELEGATIONS[4]
  );
  const [customCountry, setCustomCountry] = useState('');
  const [recentlyRaisedCode, setRecentlyRaisedCode] = useState<string | null>(
    null
  );

  // Quorum & Live Vote Tally state
  const [presentInput, setPresentInput] = useState('30');
  const [votesFor, setVotesFor] = useState(14);
  const [votesAgainst, setVotesAgainst] = useState(8);
  const [votesAbstain, setVotesAbstain] = useState(4);
  const [voteResultStamped, setVoteResultStamped] = useState<
    'ADOPTED' | 'REJECTED' | null
  >(null);

  const forBarAnim = useRef(new Animated.Value(0)).current;
  const againstBarAnim = useRef(new Animated.Value(0)).current;
  const stampScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitializing(false);
      if (reducedMotion) {
        screenOpacity.setValue(1);
      } else {
        Animated.timing(screenOpacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }).start();
      }
    }, 80);

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      setIsOffline(!navigator.onLine);
      const onOnline = () => setIsOffline(false);
      const onOffline = () => setIsOffline(true);
      window.addEventListener('online', onOnline);
      window.addEventListener('offline', onOffline);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
      };
    }
    return () => clearTimeout(timer);
  }, [reducedMotion, screenOpacity]);

  useEffect(() => {
    if (!running) return;
    if (remaining <= 0) {
      setRunning(false);
      return;
    }
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev === 16 && initialSeconds > 15) {
          triggerTimerAlert('warning', alertsMuted);
        }
        if (prev <= 1) {
          setRunning(false);
          triggerTimerAlert('elapsed', alertsMuted);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, remaining, initialSeconds, alertsMuted]);

  // Animate voting bars smoothly whenever tally changes
  const substantiveTotal = votesFor + votesAgainst;
  const forRatio = substantiveTotal > 0 ? votesFor / substantiveTotal : 0;
  const againstRatio = substantiveTotal > 0 ? votesAgainst / substantiveTotal : 0;

  useEffect(() => {
    if (reducedMotion) {
      forBarAnim.setValue(forRatio);
      againstBarAnim.setValue(againstRatio);
      return;
    }
    Animated.parallel([
      Animated.timing(forBarAnim, {
        toValue: forRatio,
        duration: 220,
        useNativeDriver: false,
      }),
      Animated.timing(againstBarAnim, {
        toValue: againstRatio,
        duration: 220,
        useNativeDriver: false,
      }),
    ]).start();
  }, [forRatio, againstRatio, reducedMotion, forBarAnim, againstBarAnim]);

  const animateListChange = () => {
    if (!reducedMotion && Platform.OS !== 'web') {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
  };

  const selectPreset = (label: string, seconds: number) => {
    setRunning(false);
    setActivePresetLabel(label);
    setInitialSeconds(seconds);
    setRemaining(seconds);
  };

  const adjustSeconds = (delta: number) => {
    setRunning(false);
    const next = Math.max(15, initialSeconds + delta);
    setInitialSeconds(next);
    setRemaining(next);
  };

  const handleRaisePlacard = () => {
    animateListChange();
    const alreadyInList = speakers.some((d) => d.code === selectedToRaise.code);
    if (!alreadyInList) {
      setSpeakers((prev) => [...prev, selectedToRaise]);
    }
    setRecentlyRaisedCode(selectedToRaise.code);
    setTimeout(() => setRecentlyRaisedCode(null), 900);

    // Cycle next available delegation for fast repeated adds
    const nextCandidate = SAMPLE_DELEGATIONS.find(
      (d) =>
        d.code !== selectedToRaise.code &&
        !speakers.some((s) => s.code === d.code)
    );
    if (nextCandidate) setSelectedToRaise(nextCandidate);
  };

  const handleRaiseCustomCountry = () => {
    const trimmed = customCountry.trim();
    if (!trimmed) return;
    const words = trimmed.split(/\s+/);
    const code = (
      words.length >= 2
        ? `${words[0][0]}${words[1][0]}`
        : trimmed.slice(0, 2)
    ).toUpperCase();
    const customDel: Delegation = {
      code,
      name: trimmed,
      stripes: ['#1F5FBF', '#FFFFFF', '#101828'],
    };
    animateListChange();
    setSpeakers((prev) => {
      if (prev.some((d) => d.name.toLowerCase() === trimmed.toLowerCase())) {
        return prev;
      }
      return [...prev, customDel];
    });
    setRecentlyRaisedCode(code);
    setCustomCountry('');
    setTimeout(() => setRecentlyRaisedCode(null), 900);
  };

  const handleNextSpeaker = () => {
    if (speakers.length === 0) return;
    animateListChange();
    setRunning(false);
    setRemaining(initialSeconds);
    setSpeakers((prev) => prev.slice(1));
  };

  const moveSpeaker = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= speakers.length) return;
    animateListChange();
    setSpeakers((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[target];
      copy[target] = temp;
      return copy;
    });
  };

  const removeSpeaker = (index: number) => {
    animateListChange();
    setSpeakers((prev) => prev.filter((_, i) => i !== index));
  };

  const presentCount = parseInt(presentInput, 10) || 0;
  const debateQuorum = Math.ceil(presentCount / 3);
  const simpleMajority = Math.floor(presentCount / 2) + 1;
  const twoThirdsMajority = Math.ceil((presentCount * 2) / 3);
  const drSignatories = Math.max(1, Math.ceil(presentCount * 0.2));

  const totalVotesCast = votesFor + votesAgainst + votesAbstain;
  const voteCountError =
    presentCount > 0 && totalVotesCast > presentCount
      ? `Total votes cast (${totalVotesCast}) exceed delegations present (${presentCount}).`
      : null;

  const handleStampResult = () => {
    if (substantiveTotal === 0) return;
    const outcome = votesFor > votesAgainst ? 'ADOPTED' : 'REJECTED';
    setVoteResultStamped(outcome);
    if (!reducedMotion) {
      stampScale.setValue(1.16);
      Animated.spring(stampScale, {
        toValue: 1,
        speed: 20,
        bounciness: 6,
        useNativeDriver: true,
      }).start();
    }
  };

  const currentSpeaker = speakers[0] ?? null;

  useEffect(() => {
    if (targetPreset) {
      const secs = parseInt(targetPreset, 10);
      const found = PRESETS.find((p) => p.seconds === secs);
      if (found) {
        setRunning(false);
        setActivePresetLabel(found.label);
        setInitialSeconds(found.seconds);
        setRemaining(found.seconds);
        setHighlightedPanel('timer');
        const t = setTimeout(() => setHighlightedPanel(null), 2200);
        return () => clearTimeout(t);
      }
    }
    if (targetFocus === 'quorum' || targetFocus === 'vote') {
      setHighlightedPanel(targetFocus);
      const t1 = setTimeout(() => {
        scrollRef.current?.scrollTo({
          y: Math.max(0, quorumPanelY.current - 16),
          animated: true,
        });
      }, 200);
      const t2 = setTimeout(() => setHighlightedPanel(null), 2200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [targetPreset, targetFocus]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ReturnBanner from={from} pinned />
      <ScrollView
        ref={scrollRef}
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.container,
            {
              opacity: screenOpacity,
              paddingHorizontal: isThreeCol || isTwoCol ? 24 : 16,
            },
          ]}>
        {/* Editorial Left-Aligned Header */}
        <View style={[styles.headerRow, { borderBottomColor: theme.border }]}>
          <View style={styles.headerText}>
            <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
              UNA-USA COMMITTEE FLOOR
            </Text>
            <Text style={[styles.pageTitle, { color: theme.text }]}>
              Chair & Speaker Dashboard
            </Text>
          </View>
          <View
            style={[
              styles.statusChip,
              {
                borderColor: isOffline ? theme.warningAmber : theme.border,
                backgroundColor: isOffline ? theme.warningAmberBg : theme.surface,
              },
            ]}>
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: isOffline
                    ? theme.warningAmber
                    : theme.forGreen,
                },
              ]}
            />
            <Text
              style={[
                styles.statusChipText,
                { color: isOffline ? theme.warningAmber : theme.textSecondary },
              ]}>
              {isOffline ? 'OFFLINE MODE' : 'LOCAL RULES READY'}
            </Text>
          </View>
        </View>

        {isOffline && (
          <View style={styles.bannerSlot}>
            <StateNotice
              kind="offline"
              title="Working Offline"
              message="No internet connection detected. All UNA-USA timers, quorum formulas, and speakers' lists continue running locally."
            />
          </View>
        )}

        {initializing ? (
          <StateNotice
            kind="loading"
            title="Preparing Committee Floor"
            message="Loading active speakers' list and quorum thresholds."
          />
        ) : (
          <View
            style={[
              styles.dashboardGrid,
              (isThreeCol || isTwoCol) && styles.dashboardGridWide,
            ]}>
            {/* COLUMN 1: CURRENT SPEAKER & COUNTDOWN */}
            <View
              style={[
                styles.panel,
                isThreeCol && styles.colThird,
                isTwoCol && styles.colHalf,
                {
                  backgroundColor: theme.surface,
                  borderColor:
                    highlightedPanel === 'timer' ? theme.accent : theme.border,
                  borderWidth: highlightedPanel === 'timer' ? 2 : 1,
                },
              ]}>
              <View style={styles.panelHeaderRow}>
                <Text style={[styles.sectionTag, { color: theme.textSecondary }]}>
                  01 / FLOOR & COUNTDOWN
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setAlertsMuted((m) => !m)}
                  style={[
                    styles.mutePill,
                    {
                      borderColor: alertsMuted ? theme.border : theme.accent,
                      backgroundColor: alertsMuted
                        ? theme.background
                        : theme.accentSubtle,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.mutePillText,
                      {
                        color: alertsMuted
                          ? theme.textSecondary
                          : theme.accent,
                      },
                    ]}>
                    {alertsMuted ? 'ALERTS MUTED' : 'ALERTS ON (15s/0s)'}
                  </Text>
                </Pressable>
              </View>

              {currentSpeaker ? (
                <CountryPlacard
                  delegation={currentSpeaker}
                  size="large"
                  raised={recentlyRaisedCode === currentSpeaker.code}
                  subtitle="CURRENT SPEAKER"
                />
              ) : (
                <StateNotice
                  kind="empty"
                  title="Floor Is Open"
                  message="No delegation is currently on the Speakers' List. Raise a placard to recognize the next speaker."
                  actionLabel="Load Sample List"
                  onAction={() => {
                    animateListChange();
                    setSpeakers(SAMPLE_DELEGATIONS.slice(0, 4));
                  }}
                />
              )}

              <TimerRing
                remaining={remaining}
                total={initialSeconds}
                label={activePresetLabel}
              />

              {/* Preset Strip */}
              <View style={styles.presetRow}>
                {PRESETS.map((p) => {
                  const active = activePresetLabel === p.label;
                  return (
                    <Pressable
                      key={p.label}
                      onPress={() => selectPreset(p.label, p.seconds)}
                      style={[
                        styles.presetChip,
                        {
                          backgroundColor: active
                            ? theme.accentSubtle
                            : theme.background,
                          borderColor: active ? theme.accent : theme.border,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.presetChipText,
                          { color: active ? theme.accent : theme.textSecondary },
                        ]}>
                        {p.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* ONE Primary Action on the Screen */}
              <View style={styles.primaryActionWrap}>
                <DiplomaticButton
                  variant="primary"
                  label={
                    running
                      ? 'Pause Countdown'
                      : remaining === 0
                        ? 'Restart Countdown'
                        : 'Start Countdown'
                  }
                  onPress={() => {
                    if (remaining === 0) setRemaining(initialSeconds);
                    setRunning((r) => !r);
                  }}
                />
              </View>

              {/* Secondary Precision Controls */}
              <View style={styles.secondaryRow}>
                <DiplomaticButton
                  label="-15s"
                  onPress={() => adjustSeconds(-15)}
                  disabled={initialSeconds <= 15}
                  style={styles.flexOne}
                />
                <DiplomaticButton
                  label="Reset"
                  onPress={() => {
                    setRunning(false);
                    setRemaining(initialSeconds);
                  }}
                  style={styles.flexOne}
                />
                <DiplomaticButton
                  label="+15s"
                  onPress={() => adjustSeconds(15)}
                  style={styles.flexOne}
                />
              </View>

              <DiplomaticButton
                label="Next Speaker on List"
                onPress={handleNextSpeaker}
                disabled={speakers.length === 0}
              />
            </View>

            {/* COLUMN 2: SPEAKERS' LIST & RAISE PLACARD */}
            <View
              style={[
                styles.panel,
                isThreeCol && styles.colThird,
                isTwoCol && styles.colHalf,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                },
              ]}>
              <View style={styles.panelHeaderRow}>
                <Text
                  style={[styles.sectionTag, { color: theme.textSecondary }]}>
                  02 / SPEAKERS' LIST
                </Text>
                <Text style={[styles.monoCount, { color: theme.text }]}>
                  {String(speakers.length).padStart(2, '0')} QUEUED
                </Text>
              </View>

              {/* Raise Placard Selector */}
              <View
                style={[
                  styles.raiseBox,
                  {
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                  },
                ]}>
                <Text
                  style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                  ADD ANY COUNTRY TO SPEAKERS’ LIST
                </Text>
                <View style={styles.customCountryRow}>
                  <TextInput
                    value={customCountry}
                    onChangeText={setCustomCountry}
                    onSubmitEditing={handleRaiseCustomCountry}
                    placeholder="Type country (e.g. Canada, South Africa)..."
                    placeholderTextColor={theme.textSecondary}
                    style={[
                      styles.customCountryInput,
                      {
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                        color: theme.text,
                      },
                    ]}
                  />
                  <DiplomaticButton
                    label="Add"
                    onPress={handleRaiseCustomCountry}
                    disabled={!customCountry.trim()}
                  />
                </View>

                <Text
                  style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                  OR QUICK-PICK A DELEGATION
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.countryPickerRow}>
                  {SAMPLE_DELEGATIONS.map((del) => {
                    const selected = selectedToRaise.code === del.code;
                    return (
                      <Pressable
                        key={del.code}
                        onPress={() => setSelectedToRaise(del)}
                        style={[
                          styles.countryPill,
                          {
                            backgroundColor: selected
                              ? theme.accentSubtle
                              : theme.surface,
                            borderColor: selected ? theme.accent : theme.border,
                          },
                        ]}>
                        <Text
                          style={[
                            styles.countryPillCode,
                            {
                              color: selected
                                ? theme.accent
                                : theme.textSecondary,
                            },
                          ]}>
                          {del.code}
                        </Text>
                        <Text
                          style={[
                            styles.countryPillName,
                            { color: theme.text },
                          ]}>
                          {del.shortName ?? del.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                <DiplomaticButton
                  label={`Raise Placard — ${selectedToRaise.name}`}
                  onPress={handleRaisePlacard}
                />
              </View>

              {/* Dense Hairline Table of Queued Speakers */}
              {speakers.length === 0 ? (
                <StateNotice
                  kind="empty"
                  title="Speakers' List Exhausted"
                  message="Under UNA-USA procedure, if no delegations remain on the GSL, debate automatically closes and moves to Voting Procedure."
                  actionLabel="Restore Default List"
                  onAction={() => {
                    animateListChange();
                    setSpeakers(SAMPLE_DELEGATIONS.slice(0, 4));
                  }}
                />
              ) : (
                <View
                  style={[
                    styles.listTable,
                    { borderColor: theme.border },
                  ]}>
                  {speakers.map((del, idx) => {
                    const isFirst = idx === 0;
                    const isRaised = recentlyRaisedCode === del.code;
                    return (
                      <View
                        key={del.code}
                        style={[
                          styles.speakerRow,
                          idx > 0 && {
                            borderTopWidth: 1,
                            borderTopColor: theme.border,
                          },
                          isFirst && { backgroundColor: theme.accentSubtle },
                        ]}>
                        <Text
                          style={[
                            styles.orderIndex,
                            {
                              color: isFirst
                                ? theme.accent
                                : theme.textSecondary,
                            },
                          ]}>
                          {String(idx + 1).padStart(2, '0')}
                        </Text>

                        <View style={styles.speakerPlacardCell}>
                          <CountryPlacard
                            delegation={del}
                            size="compact"
                            raised={isRaised}
                            subtitle={isFirst ? 'ON FLOOR' : 'UP NEXT'}
                            style={styles.borderlessPlacard}
                          />
                        </View>

                        <View style={styles.rowActions}>
                          <Pressable
                            accessibilityLabel={`Move ${del.name} up`}
                            disabled={idx === 0}
                            onPress={() => moveSpeaker(idx, -1)}
                            style={[
                              styles.iconBtn,
                              {
                                borderColor: theme.border,
                                opacity: idx === 0 ? 0.35 : 1,
                              },
                            ]}>
                            <Text style={[styles.iconBtnText, { color: theme.text }]}>
                              ↑
                            </Text>
                          </Pressable>
                          <Pressable
                            accessibilityLabel={`Move ${del.name} down`}
                            disabled={idx === speakers.length - 1}
                            onPress={() => moveSpeaker(idx, 1)}
                            style={[
                              styles.iconBtn,
                              {
                                borderColor: theme.border,
                                opacity: idx === speakers.length - 1 ? 0.35 : 1,
                              },
                            ]}>
                            <Text style={[styles.iconBtnText, { color: theme.text }]}>
                              ↓
                            </Text>
                          </Pressable>
                          <Pressable
                            accessibilityLabel={`Remove ${del.name}`}
                            onPress={() => removeSpeaker(idx)}
                            style={[
                              styles.iconBtn,
                              { borderColor: theme.border },
                            ]}>
                            <Text
                              style={[
                                styles.iconBtnText,
                                { color: theme.againstRed },
                              ]}>
                              ×
                            </Text>
                          </Pressable>
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}
            </View>

            {/* COLUMN 3: QUORUM TABLE & LIVE VOTE TALLY */}
            <View
              onLayout={(e) => {
                quorumPanelY.current = e.nativeEvent.layout.y;
              }}
              style={[
                styles.panel,
                isThreeCol && styles.colThird,
                isTwoCol && styles.colFull,
                {
                  backgroundColor: theme.surface,
                  borderColor:
                    highlightedPanel === 'quorum' || highlightedPanel === 'vote'
                      ? theme.accent
                      : theme.border,
                  borderWidth:
                    highlightedPanel === 'quorum' || highlightedPanel === 'vote'
                      ? 2
                      : 1,
                },
              ]}>
              <Text style={[styles.sectionTag, { color: theme.textSecondary }]}>
                03 / QUORUM & VOTE TALLY
              </Text>

              {/* Delegations Present Input */}
              <View style={styles.quorumInputRow}>
                <View style={styles.flexOne}>
                  <Text
                    style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                    DELEGATIONS PRESENT
                  </Text>
                  <Text style={[styles.bodyText, { color: theme.textSecondary }]}>
                    Roll call count for quorum
                  </Text>
                </View>
                <TextInput
                  value={presentInput}
                  onChangeText={(t) => {
                    setPresentInput(t.replace(/[^0-9]/g, ''));
                    setVoteResultStamped(null);
                  }}
                  keyboardType="number-pad"
                  accessibilityLabel="Delegations present"
                  style={[
                    styles.monoInput,
                    {
                      backgroundColor: theme.background,
                      borderColor:
                        presentCount === 0 ? theme.againstRed : theme.border,
                      color: theme.text,
                    },
                  ]}
                />
              </View>

              {presentCount === 0 ? (
                <StateNotice
                  kind="error"
                  title="Quorum Count Required"
                  message="Enter at least 1 present delegation to compute UNA-USA majorities."
                />
              ) : (
                <View style={[styles.dataTable, { borderColor: theme.border }]}>
                  {[
                    { label: 'Simple Majority (50% + 1)', value: simpleMajority },
                    { label: 'Two-Thirds Majority (2/3)', value: twoThirdsMajority },
                    { label: 'Debate Quorum (1/3)', value: debateQuorum },
                    { label: 'Draft Res. Signatories (20%)', value: drSignatories },
                  ].map((row, idx) => (
                    <View
                      key={row.label}
                      style={[
                        styles.tableRow,
                        idx > 0 && {
                          borderTopWidth: 1,
                          borderTopColor: theme.border,
                        },
                      ]}>
                      <Text style={[styles.tableLabel, { color: theme.text }]}>
                        {row.label}
                      </Text>
                      <Text style={[styles.tableValue, { color: theme.text }]}>
                        {row.value}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              <DeepLinkList
                links={[
                  {
                    label: 'See Quorum Thresholds rule',
                    href: '/rules?item=quorum&from=Timer',
                  },
                ]}
              />

              {/* Live Substantive Vote Tally */}
              <View
                style={[
                  styles.voteSection,
                  { borderTopColor: theme.border },
                ]}>
                <View style={styles.panelHeaderRow}>
                  <Text
                    style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                    SUBSTANTIVE VOTE TALLY
                  </Text>
                  <Text
                    style={[styles.monoCount, { color: theme.textSecondary }]}>
                    {totalVotesCast} CAST
                  </Text>
                </View>

                {voteCountError ? (
                  <StateNotice
                    kind="error"
                    title="Vote Count Mismatch"
                    message={voteCountError}
                  />
                ) : null}

                {/* Animated For / Against Progress Bars */}
                <View style={styles.barsWrap}>
                  <View style={styles.barHeader}>
                    <Text style={[styles.barLabel, { color: theme.forGreen }]}>
                      FOR
                    </Text>
                    <Text style={[styles.barMono, { color: theme.forGreen }]}>
                      {votesFor}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.voteTrack,
                      { backgroundColor: theme.forGreenBg },
                    ]}>
                    <Animated.View
                      style={[
                        styles.voteFill,
                        {
                          backgroundColor: theme.forGreen,
                          width: forBarAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0%', '100%'],
                          }),
                        },
                      ]}
                    />
                  </View>

                  <View style={styles.barHeader}>
                    <Text
                      style={[styles.barLabel, { color: theme.againstRed }]}>
                      AGAINST
                    </Text>
                    <Text style={[styles.barMono, { color: theme.againstRed }]}>
                      {votesAgainst}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.voteTrack,
                      { backgroundColor: theme.againstRedBg },
                    ]}>
                    <Animated.View
                      style={[
                        styles.voteFill,
                        {
                          backgroundColor: theme.againstRed,
                          width: againstBarAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0%', '100%'],
                          }),
                        },
                      ]}
                    />
                  </View>
                </View>

                {/* Stepper Row */}
                <View style={styles.voteSteppers}>
                  <View style={styles.stepperCol}>
                    <Text style={[styles.stepperTitle, { color: theme.forGreen }]}>
                      For
                    </Text>
                    <View style={styles.stepperBtns}>
                      <Pressable
                        disabled={votesFor === 0}
                        onPress={() => {
                          setVotesFor((v) => Math.max(0, v - 1));
                          setVoteResultStamped(null);
                        }}
                        style={[
                          styles.stepBtn,
                          {
                            borderColor: theme.border,
                            opacity: votesFor === 0 ? 0.4 : 1,
                          },
                        ]}>
                        <Text style={[styles.stepBtnText, { color: theme.text }]}>
                          −
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          setVotesFor((v) => v + 1);
                          setVoteResultStamped(null);
                        }}
                        style={[
                          styles.stepBtn,
                          { borderColor: theme.forGreen },
                        ]}>
                        <Text
                          style={[
                            styles.stepBtnText,
                            { color: theme.forGreen },
                          ]}>
                          +
                        </Text>
                      </Pressable>
                    </View>
                  </View>

                  <View style={styles.stepperCol}>
                    <Text
                      style={[styles.stepperTitle, { color: theme.againstRed }]}>
                      Against
                    </Text>
                    <View style={styles.stepperBtns}>
                      <Pressable
                        disabled={votesAgainst === 0}
                        onPress={() => {
                          setVotesAgainst((v) => Math.max(0, v - 1));
                          setVoteResultStamped(null);
                        }}
                        style={[
                          styles.stepBtn,
                          {
                            borderColor: theme.border,
                            opacity: votesAgainst === 0 ? 0.4 : 1,
                          },
                        ]}>
                        <Text style={[styles.stepBtnText, { color: theme.text }]}>
                          −
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          setVotesAgainst((v) => v + 1);
                          setVoteResultStamped(null);
                        }}
                        style={[
                          styles.stepBtn,
                          { borderColor: theme.againstRed },
                        ]}>
                        <Text
                          style={[
                            styles.stepBtnText,
                            { color: theme.againstRed },
                          ]}>
                          +
                        </Text>
                      </Pressable>
                    </View>
                  </View>

                  <View style={styles.stepperCol}>
                    <Text
                      style={[
                        styles.stepperTitle,
                        { color: theme.textSecondary },
                      ]}>
                      Abstain ({votesAbstain})
                    </Text>
                    <View style={styles.stepperBtns}>
                      <Pressable
                        disabled={votesAbstain === 0}
                        onPress={() => {
                          setVotesAbstain((v) => Math.max(0, v - 1));
                          setVoteResultStamped(null);
                        }}
                        style={[
                          styles.stepBtn,
                          {
                            borderColor: theme.border,
                            opacity: votesAbstain === 0 ? 0.4 : 1,
                          },
                        ]}>
                        <Text style={[styles.stepBtnText, { color: theme.text }]}>
                          −
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          setVotesAbstain((v) => v + 1);
                          setVoteResultStamped(null);
                        }}
                        style={[
                          styles.stepBtn,
                          { borderColor: theme.border },
                        ]}>
                        <Text style={[styles.stepBtnText, { color: theme.text }]}>
                          +
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                </View>

                <View style={styles.voteActionsRow}>
                  <DiplomaticButton
                    label="Record Outcome"
                    onPress={handleStampResult}
                    disabled={substantiveTotal === 0 || Boolean(voteCountError)}
                    style={styles.flexOne}
                  />
                  <DiplomaticButton
                    label="Clear"
                    onPress={() => {
                      setVotesFor(0);
                      setVotesAgainst(0);
                      setVotesAbstain(0);
                      setVoteResultStamped(null);
                    }}
                  />
                </View>

                {voteResultStamped && (
                  <Animated.View
                    style={[
                      styles.resultStamp,
                      {
                        transform: [{ scale: stampScale }],
                        borderColor:
                          voteResultStamped === 'ADOPTED'
                            ? theme.forGreen
                            : theme.againstRed,
                        backgroundColor:
                          voteResultStamped === 'ADOPTED'
                            ? theme.forGreenBg
                            : theme.againstRedBg,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.resultStampTitle,
                        {
                          color:
                            voteResultStamped === 'ADOPTED'
                              ? theme.forGreen
                              : theme.againstRed,
                        },
                      ]}>
                      {voteResultStamped}
                    </Text>
                    <Text
                      style={[
                        styles.resultStampMeta,
                        { color: theme.textSecondary },
                      ]}>
                      {votesFor} For · {votesAgainst} Against · {votesAbstain}{' '}
                      Abstaining (Abstentions excluded from majority)
                    </Text>
                  </Animated.View>
                )}

                <DeepLinkList
                  links={[
                    {
                      label: 'See Procedural vs. Substantive Votes rule',
                      href: '/rules?item=procedural-vs-substantive&from=Timer',
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        )}
      </Animated.View>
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
  container: {
    width: '100%',
    maxWidth: 1320,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingBottom: 16,
    marginBottom: 24,
    borderBottomWidth: 1,
    gap: 12,
  },
  headerText: {
    flexShrink: 1,
  },
  eyebrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  pageTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    minHeight: 44,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusChipText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
  },
  bannerSlot: {
    marginBottom: 16,
  },
  dashboardGrid: {
    gap: 16,
  },
  dashboardGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  panel: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    gap: 16,
    width: '100%',
  },
  colThird: {
    width: '32.2%',
  },
  colHalf: {
    width: '48.8%',
  },
  colFull: {
    width: '100%',
  },
  panelHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTag: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.6,
  },
  monoCount: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  presetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  presetChip: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetChipText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
  },
  primaryActionWrap: {
    width: '100%',
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  flexOne: {
    flex: 1,
  },
  raiseBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    gap: 12,
  },
  fieldLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  bodyText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  countryPickerRow: {
    gap: 8,
  },
  countryPill: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: Radius,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  countryPillCode: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  countryPillName: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '500',
  },
  listTable: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  speakerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 8,
  },
  orderIndex: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    width: 24,
    textAlign: 'center',
  },
  speakerPlacardCell: {
    flex: 1,
  },
  borderlessPlacard: {
    borderWidth: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: 4,
    paddingVertical: 6,
  },
  rowActions: {
    flexDirection: 'row',
    gap: 4,
  },
  iconBtn: {
    width: 36,
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.body,
    fontWeight: '700',
  },
  quorumInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  monoInput: {
    width: 96,
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
    textAlign: 'right',
  },
  dataTable: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    minHeight: 44,
  },
  tableLabel: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  tableValue: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
  voteSection: {
    borderTopWidth: 1,
    paddingTop: 16,
    gap: 12,
  },
  barsWrap: {
    gap: 6,
  },
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  barMono: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
  voteTrack: {
    height: 10,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  voteFill: {
    height: '100%',
    borderRadius: 4,
  },
  voteSteppers: {
    flexDirection: 'row',
    gap: 8,
  },
  stepperCol: {
    flex: 1,
    gap: 6,
  },
  stepperTitle: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    fontWeight: '600',
  },
  stepperBtns: {
    flexDirection: 'row',
    gap: 6,
  },
  stepBtn: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
  voteActionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  resultStamp: {
    borderWidth: 2,
    borderRadius: Radius,
    padding: 12,
    gap: 4,
  },
  resultStampTitle: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  resultStampMeta: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
  },
  mutePill: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: Radius,
    justifyContent: 'center',
  },
  mutePillText: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  customCountryRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  customCountryInput: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
});
