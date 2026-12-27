import React, { useEffect, useMemo, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { useKeepAwake } from 'expo-keep-awake';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import { CountryPlacard } from '@/components/CountryPlacard';
import { FlagSvg } from '@/components/FlagSvg';
import { DeepLinkList, ReturnBanner } from '@/components/DeepLink';
import { StateNotice } from '@/components/StateNotice';
import {
  AttendanceStatus,
  SessionMode,
  useSession,
} from '@/context/SessionContext';
import {
  UN_COUNTRIES,
  UN_COUNTRY_BY_CODE,
  UN_REGIONS,
  UNRegion,
} from '@/data/unCountries';

const MODE_TABS: { id: SessionMode; label: string }[] = [
  { id: 'gsl', label: 'GSL' },
  { id: 'mod', label: 'Mod Caucus' },
  { id: 'unmod', label: 'Unmod' },
  { id: 'for-against', label: 'For / Against' },
  { id: 'custom', label: 'Custom' },
];

type PanelTab = 'speakers' | 'rollcall' | 'voting';

function formatClock(totalSec: number): string {
  const isNeg = totalSec < 0;
  const abs = Math.abs(totalSec);
  const m = Math.floor(abs / 60);
  const s = abs % 60;
  return `${isNeg ? '-' : ''}${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function LiveSessionScreen() {
  useKeepAwake();

  const { preset: targetPreset, focus: targetFocus, from } =
    useLocalSearchParams<{
      preset?: string;
      focus?: string;
      from?: string;
    }>();

  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const { width } = useWindowDimensions();
  const isLaptop = width >= 960;

  const {
    session,
    undoAvailable,
    setMode,
    toggleRunning,
    resetTimer,
    undoReset,
    addSeconds,
    nextSpeaker,
    setAlertsMuted,
    setAlertThresholds,
    setDirectTime,
    configureGslTime,
    configureModCaucus,
    configureUnmod,
    configureForAgainst,
    configureCustom,
    yieldToChair,
    yieldToQuestions,
    yieldToDelegate,
    addSpeaker,
    moveSpeaker,
    removeSpeaker,
    setCountryAttendance,
    clearAttendance,
    setCountryVote,
    recordVoteOutcome,
    clearVotes,
  } = useSession();

  const [panelTab, setPanelTab] = useState<PanelTab>('speakers');
  const [fullScreen, setFullScreen] = useState(false);
  const [showModeConfig, setShowModeConfig] = useState(false);
  const [showYieldPicker, setShowYieldPicker] = useState(false);

  // Mode & alert config inputs
  const [directMin, setDirectMin] = useState(
    String(Math.floor(session.speakerInitial / 60))
  );
  const [directSec, setDirectSec] = useState(
    String(session.speakerInitial % 60)
  );
  const [warnInput, setWarnInput] = useState(String(session.warningAtSec ?? 15));
  const [urgentInput, setUrgentInput] = useState(
    String(session.urgentAtSec ?? 5)
  );
  const [modTotalMin, setModTotalMin] = useState('10');
  const [modSpeakerSec, setModSpeakerSec] = useState('60');
  const [modTopicInput, setModTopicInput] = useState(session.modTopic);
  const [customMin, setCustomMin] = useState('0');
  const [customSec, setCustomSec] = useState('30');
  const [customLabelInput, setCustomLabelInput] = useState(session.customLabel);

  // Country searches
  const [speakerQuery, setSpeakerQuery] = useState('');
  const [yieldQuery, setYieldQuery] = useState('');
  const [rollQuery, setRollQuery] = useState('');
  const [rollRegion, setRollRegion] = useState<'All' | UNRegion>('All');

  // Deep-link parameter handling
  useEffect(() => {
    if (targetPreset) {
      const secs = parseInt(targetPreset, 10);
      if (secs === 90) configureGslTime(90);
      else if (secs === 60) configureModCaucus(600, 60, session.modTopic);
      else if (secs === 900) configureUnmod(900, session.unmodPurpose);
    }
    if (targetFocus === 'quorum') setPanelTab('rollcall');
    if (targetFocus === 'vote') setPanelTab('voting');
  }, [targetPreset, targetFocus]);

  const currentCountry = session.speakers[0]
    ? UN_COUNTRY_BY_CODE[session.speakers[0]]
    : null;

  // Timer color states: customizable amber warning, red urgent warning, and red negative overtime
  const warnAt = session.warningAtSec ?? 15;
  const urgentAt = session.urgentAtSec ?? 5;
  const isOvertime = session.speakerRemaining < 0;
  const isRed = session.speakerRemaining <= urgentAt;
  const isAmber =
    session.speakerRemaining > urgentAt &&
    warnAt > 0 &&
    session.speakerRemaining <= warnAt;
  const clockColor = isRed
    ? theme.againstRed
    : isAmber
      ? theme.warningAmber
      : theme.text;
  const barColor = isRed
    ? theme.againstRed
    : isAmber
      ? theme.warningAmber
      : theme.accent;

  const progressPct = isOvertime
    ? 100
    : session.speakerInitial > 0
      ? Math.max(
          0,
          Math.min(
            100,
            Math.round((session.speakerRemaining / session.speakerInitial) * 100)
          )
        )
      : 0;

  // Roll Call calculations across all 195 UN countries
  const attendanceStats = useMemo(() => {
    let present = 0;
    let presentVoting = 0;
    const presentCodes: string[] = [];
    for (const c of UN_COUNTRIES) {
      const st = session.attendance[c.code] ?? 'absent';
      if (st === 'present') {
        present++;
        presentCodes.push(c.code);
      } else if (st === 'present_voting') {
        presentVoting++;
        presentCodes.push(c.code);
      }
    }
    const totalPresent = present + presentVoting;
    return {
      present,
      presentVoting,
      totalPresent,
      presentCodes,
      debateQuorum: Math.ceil(totalPresent / 3),
      simpleMajority: totalPresent > 0 ? Math.floor(totalPresent / 2) + 1 : 0,
      twoThirds: Math.ceil((totalPresent * 2) / 3),
    };
  }, [session.attendance]);

  const presentCountries = useMemo(
    () =>
      UN_COUNTRIES.filter((c) => {
        const st = session.attendance[c.code] ?? 'absent';
        return st === 'present' || st === 'present_voting';
      }),
    [session.attendance]
  );

  const speakerSearchMatches = useMemo(() => {
    const q = speakerQuery.trim().toLowerCase();
    if (!q) return [];
    return presentCountries
      .filter(
        (c) =>
          !session.speakers.includes(c.code) &&
          (c.name.toLowerCase().includes(q) ||
            c.shortName.toLowerCase().includes(q) ||
            c.code.toLowerCase() === q)
      )
      .slice(0, 8);
  }, [speakerQuery, presentCountries, session.speakers]);

  const yieldMatches = useMemo(() => {
    const q = yieldQuery.trim().toLowerCase();
    return presentCountries
      .filter((c) => {
        if (c.code === session.speakers[0]) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.shortName.toLowerCase().includes(q) ||
          c.code.toLowerCase() === q
        );
      })
      .slice(0, 6);
  }, [yieldQuery, presentCountries, session.speakers]);

  const filteredRollCountries = useMemo(() => {
    const q = rollQuery.trim().toLowerCase();
    return UN_COUNTRIES.filter((c) => {
      if (rollRegion !== 'All' && c.region !== rollRegion) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.code.toLowerCase() === q
      );
    });
  }, [rollQuery, rollRegion]);

  const cycleAttendance = (code: string) => {
    const cur = session.attendance[code] ?? 'absent';
    const next: AttendanceStatus =
      cur === 'absent'
        ? 'present'
        : cur === 'present'
          ? 'present_voting'
          : 'absent';
    setCountryAttendance(code, next);
  };

  const applyDirectTimeAndAlerts = () => {
    const m = Math.max(0, parseInt(directMin, 10) || 0);
    const s = Math.max(0, parseInt(directSec, 10) || 0);
    const total = m * 60 + s;
    if (total >= 5) {
      setDirectTime(total);
    }
    const w = Math.max(0, parseInt(warnInput, 10) || 0);
    const u = Math.max(0, parseInt(urgentInput, 10) || 0);
    setAlertThresholds(w, u);
    setShowModeConfig(false);
  };

  const applyModConfig = () => {
    const totalMin = Math.max(1, parseInt(modTotalMin, 10) || 10);
    const spSec = Math.max(15, parseInt(modSpeakerSec, 10) || 60);
    configureModCaucus(totalMin * 60, spSec, modTopicInput.trim() || 'Moderated Caucus');
    setShowModeConfig(false);
  };

  const applyCustomConfig = () => {
    const m = Math.max(0, parseInt(customMin, 10) || 0);
    const s = Math.max(0, parseInt(customSec, 10) || 0);
    configureCustom(Math.max(10, m * 60 + s), customLabelInput.trim() || 'Custom Timer');
    setShowModeConfig(false);
  };

  const modeSubtitle =
    session.mode === 'gsl'
      ? 'GENERAL SPEAKERS’ LIST'
      : session.mode === 'mod'
        ? `MOD CAUCUS · ${session.modTopic.toUpperCase()}`
        : session.mode === 'unmod'
          ? `UNMOD CAUCUS · ${session.unmodPurpose.toUpperCase()}`
          : session.mode === 'for-against'
            ? `SPEAKING ${session.forAgainstStance}`
            : session.customLabel.toUpperCase();

  const totalSubstantiveVotes = session.votesFor + session.votesAgainst;
  const forPct =
    totalSubstantiveVotes > 0
      ? Math.round((session.votesFor / totalSubstantiveVotes) * 100)
      : 0;
  const againstPct =
    totalSubstantiveVotes > 0
      ? Math.round((session.votesAgainst / totalSubstantiveVotes) * 100)
      : 0;

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <ReturnBanner from={from} pinned />

      <ScrollView
        style={styles.root}
        contentContainerStyle={[
          styles.scrollContent,
          isLaptop && styles.scrollContentLaptop,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={[styles.container, isLaptop && styles.containerLaptop]}>
          {/* LEFT / TOP STAGE: TIMER & PRIMARY CONTROLS (visible without scrolling on phone!) */}
          <View
            style={[
              styles.stagePanel,
              isLaptop && styles.stagePanelLaptop,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            {/* Mode Switcher Row */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.modeRow}>
              {MODE_TABS.map((m) => {
                const active = session.mode === m.id;
                return (
                  <Pressable
                    key={m.id}
                    accessibilityRole="button"
                    onPress={() => {
                      setMode(m.id);
                      setShowModeConfig(false);
                      setShowYieldPicker(false);
                    }}
                    style={[
                      styles.modePill,
                      {
                        backgroundColor: active
                          ? theme.accent
                          : theme.background,
                        borderColor: active ? theme.accent : theme.border,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.modePillText,
                        { color: active ? '#FFFFFF' : theme.text },
                      ]}>
                      {m.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Compact Utility Strip */}
            <View style={styles.utilityRow}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setDirectMin(String(Math.floor(Math.max(0, session.speakerInitial) / 60)));
                  setDirectSec(String(Math.max(0, session.speakerInitial) % 60));
                  setWarnInput(String(warnAt));
                  setUrgentInput(String(urgentAt));
                  setShowModeConfig((v) => !v);
                }}
                style={[
                  styles.utilBtn,
                  {
                    borderColor: showModeConfig ? theme.accent : theme.border,
                    backgroundColor: theme.background,
                  },
                ]}>
                <Text style={[styles.utilBtnText, { color: theme.text }]}>
                  {showModeConfig ? 'Close Setup' : 'Edit Timer & Alerts'}
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={() => setAlertsMuted(!session.alertsMuted)}
                style={[
                  styles.utilBtn,
                  {
                    borderColor: session.alertsMuted
                      ? theme.border
                      : theme.accent,
                    backgroundColor: session.alertsMuted
                      ? theme.background
                      : theme.accentSubtle,
                  },
                ]}>
                <Text
                  style={[
                    styles.utilBtnText,
                    {
                      color: session.alertsMuted
                        ? theme.textSecondary
                        : theme.accent,
                    },
                  ]}>
                  {session.alertsMuted
                    ? 'Alerts: Off'
                    : `Alerts: ${warnAt}s / ${urgentAt}s`}
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={() => setFullScreen(true)}
                style={[
                  styles.utilBtn,
                  {
                    borderColor: theme.accent,
                    backgroundColor: theme.accentSubtle,
                  },
                ]}>
                <Text style={[styles.utilBtnText, { color: theme.accent }]}>
                  Full Screen
                </Text>
              </Pressable>
            </View>

            {/* Collapsible Mode, Timer & Alert Settings Drawer */}
            {showModeConfig && (
              <View
                style={[
                  styles.configBox,
                  {
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                  },
                ]}>
                {/* Universal Editable Timer + Alert Thresholds */}
                <Text style={[styles.smallLabel, { color: theme.accent }]}>
                  EDIT ACTIVE TIMER & ALERT THRESHOLDS
                </Text>
                <View style={styles.configRow}>
                  <View style={styles.flexOne}>
                    <Text
                      style={[
                        styles.smallLabel,
                        { color: theme.textSecondary },
                      ]}>
                      MIN
                    </Text>
                    <TextInput
                      value={directMin}
                      onChangeText={(t) =>
                        setDirectMin(t.replace(/[^0-9]/g, ''))
                      }
                      keyboardType="number-pad"
                      style={[
                        styles.configInput,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                          color: theme.text,
                        },
                      ]}
                    />
                  </View>
                  <View style={styles.flexOne}>
                    <Text
                      style={[
                        styles.smallLabel,
                        { color: theme.textSecondary },
                      ]}>
                      SEC
                    </Text>
                    <TextInput
                      value={directSec}
                      onChangeText={(t) =>
                        setDirectSec(t.replace(/[^0-9]/g, ''))
                      }
                      keyboardType="number-pad"
                      style={[
                        styles.configInput,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                          color: theme.text,
                        },
                      ]}
                    />
                  </View>
                  <View style={styles.flexOne}>
                    <Text
                      style={[
                        styles.smallLabel,
                        { color: theme.warningAmber },
                      ]}>
                      AMBER (S)
                    </Text>
                    <TextInput
                      value={warnInput}
                      onChangeText={(t) =>
                        setWarnInput(t.replace(/[^0-9]/g, ''))
                      }
                      keyboardType="number-pad"
                      style={[
                        styles.configInput,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.warningAmber,
                          color: theme.text,
                        },
                      ]}
                    />
                  </View>
                  <View style={styles.flexOne}>
                    <Text
                      style={[
                        styles.smallLabel,
                        { color: theme.againstRed },
                      ]}>
                      RED (S)
                    </Text>
                    <TextInput
                      value={urgentInput}
                      onChangeText={(t) =>
                        setUrgentInput(t.replace(/[^0-9]/g, ''))
                      }
                      keyboardType="number-pad"
                      style={[
                        styles.configInput,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.againstRed,
                          color: theme.text,
                        },
                      ]}
                    />
                  </View>
                </View>

                <DiplomaticButton
                  label="Save Timer & Alerts"
                  variant="primary"
                  onPress={applyDirectTimeAndAlerts}
                />

                {session.mode === 'gsl' && (
                  <View style={styles.configPresetRow}>
                    {[60, 90, 120].map((sec) => (
                      <DiplomaticButton
                        key={sec}
                        label={`${sec}s GSL`}
                        variant={
                          session.speakerInitial === sec
                            ? 'primary'
                            : 'secondary'
                        }
                        onPress={() => {
                          configureGslTime(sec);
                          setShowModeConfig(false);
                        }}
                        style={styles.flexOne}
                      />
                    ))}
                  </View>
                )}

                {session.mode === 'mod' && (
                  <View style={styles.configStack}>
                    <View style={styles.configRow}>
                      <View style={styles.flexOne}>
                        <Text
                          style={[
                            styles.smallLabel,
                            { color: theme.textSecondary },
                          ]}>
                          TOTAL (MIN)
                        </Text>
                        <TextInput
                          value={modTotalMin}
                          onChangeText={(t) =>
                            setModTotalMin(t.replace(/[^0-9]/g, ''))
                          }
                          keyboardType="number-pad"
                          style={[
                            styles.configInput,
                            {
                              backgroundColor: theme.surface,
                              borderColor: theme.border,
                              color: theme.text,
                            },
                          ]}
                        />
                      </View>
                      <View style={styles.flexOne}>
                        <Text
                          style={[
                            styles.smallLabel,
                            { color: theme.textSecondary },
                          ]}>
                          PER SPEAKER (SEC)
                        </Text>
                        <TextInput
                          value={modSpeakerSec}
                          onChangeText={(t) =>
                            setModSpeakerSec(t.replace(/[^0-9]/g, ''))
                          }
                          keyboardType="number-pad"
                          style={[
                            styles.configInput,
                            {
                              backgroundColor: theme.surface,
                              borderColor: theme.border,
                              color: theme.text,
                            },
                          ]}
                        />
                      </View>
                    </View>
                    <TextInput
                      value={modTopicInput}
                      onChangeText={setModTopicInput}
                      placeholder="Moderated caucus topic..."
                      placeholderTextColor={theme.textSecondary}
                      style={[
                        styles.configInput,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                          color: theme.text,
                        },
                      ]}
                    />
                    <DiplomaticButton
                      label="Apply Moderated Caucus"
                      variant="primary"
                      onPress={applyModConfig}
                    />
                  </View>
                )}

                {session.mode === 'unmod' && (
                  <View style={styles.configPresetRow}>
                    {[600, 900, 1200].map((sec) => (
                      <DiplomaticButton
                        key={sec}
                        label={`${sec / 60} min`}
                        variant={
                          session.unmodInitial === sec ? 'primary' : 'secondary'
                        }
                        onPress={() => {
                          configureUnmod(sec, session.unmodPurpose);
                          setShowModeConfig(false);
                        }}
                        style={styles.flexOne}
                      />
                    ))}
                  </View>
                )}

                {session.mode === 'for-against' && (
                  <View style={styles.configPresetRow}>
                    <DiplomaticButton
                      label="2 For / 2 Against (60s)"
                      onPress={() => {
                        configureForAgainst('FOR', 2, 2, 60);
                        setShowModeConfig(false);
                      }}
                      style={styles.flexOne}
                    />
                    <DiplomaticButton
                      label="2 Against Only (Close Debate)"
                      onPress={() => {
                        configureForAgainst('AGAINST', 0, 2, 60);
                        setShowModeConfig(false);
                      }}
                      style={styles.flexOne}
                    />
                  </View>
                )}

                {session.mode === 'custom' && (
                  <View style={styles.configStack}>
                    <TextInput
                      value={customLabelInput}
                      onChangeText={setCustomLabelInput}
                      placeholder="Timer label (e.g. Right of Reply)"
                      placeholderTextColor={theme.textSecondary}
                      style={[
                        styles.configInput,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                          color: theme.text,
                        },
                      ]}
                    />
                    <View style={styles.configRow}>
                      <View style={styles.flexOne}>
                        <Text
                          style={[
                            styles.smallLabel,
                            { color: theme.textSecondary },
                          ]}>
                          MINUTES
                        </Text>
                        <TextInput
                          value={customMin}
                          onChangeText={(t) =>
                            setCustomMin(t.replace(/[^0-9]/g, ''))
                          }
                          keyboardType="number-pad"
                          style={[
                            styles.configInput,
                            {
                              backgroundColor: theme.surface,
                              borderColor: theme.border,
                              color: theme.text,
                            },
                          ]}
                        />
                      </View>
                      <View style={styles.flexOne}>
                        <Text
                          style={[
                            styles.smallLabel,
                            { color: theme.textSecondary },
                          ]}>
                          SECONDS
                        </Text>
                        <TextInput
                          value={customSec}
                          onChangeText={(t) =>
                            setCustomSec(t.replace(/[^0-9]/g, ''))
                          }
                          keyboardType="number-pad"
                          style={[
                            styles.configInput,
                            {
                              backgroundColor: theme.surface,
                              borderColor: theme.border,
                              color: theme.text,
                            },
                          ]}
                        />
                      </View>
                    </View>
                    <DiplomaticButton
                      label="Apply Custom Timer"
                      variant="primary"
                      onPress={applyCustomConfig}
                    />
                  </View>
                )}
              </View>
            )}

            {/* Current Speaker Placard (shown for speaking modes) */}
            {session.mode !== 'unmod' && (
              <View>
                {currentCountry ? (
                  <CountryPlacard
                    delegation={currentCountry}
                    size="large"
                    subtitle={modeSubtitle}
                  />
                ) : (
                  <View
                    style={[
                      styles.openFloorBanner,
                      {
                        backgroundColor: theme.background,
                        borderColor: theme.border,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.smallLabel,
                        { color: theme.textSecondary },
                      ]}>
                      {modeSubtitle}
                    </Text>
                    <Text style={[styles.openFloorText, { color: theme.text }]}>
                      Floor is open — add a country from Speakers’ List below.
                    </Text>
                  </View>
                )}
              </View>
            )}

            {/* Moderated Caucus Dual-Timer Bar */}
            {session.mode === 'mod' && (
              <View
                style={[
                  styles.dualTimerBar,
                  {
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                  },
                ]}>
                <View>
                  <Text
                    style={[styles.smallLabel, { color: theme.textSecondary }]}>
                    TOTAL CAUCUS REMAINING
                  </Text>
                  <Text style={[styles.dualTimerClock, { color: theme.accent }]}>
                    {formatClock(session.caucusRemaining)}
                  </Text>
                </View>
                <View style={styles.slotsBadge}>
                  <Text style={[styles.dualTimerClock, { color: theme.text }]}>
                    {session.modSlotsRemaining}
                  </Text>
                  <Text
                    style={[styles.smallLabel, { color: theme.textSecondary }]}>
                    SLOTS LEFT
                  </Text>
                </View>
              </View>
            )}

            {/* Speaking For / Against Stance Bar */}
            {session.mode === 'for-against' && (
              <View
                style={[
                  styles.stanceBar,
                  {
                    backgroundColor:
                      session.forAgainstStance === 'FOR'
                        ? theme.forGreenBg
                        : theme.againstRedBg,
                    borderColor:
                      session.forAgainstStance === 'FOR'
                        ? theme.forGreen
                        : theme.againstRed,
                  },
                ]}>
                <Text
                  style={[
                    styles.stanceTitle,
                    {
                      color:
                        session.forAgainstStance === 'FOR'
                          ? theme.forGreen
                          : theme.againstRed,
                    },
                  ]}>
                  SPEAKING {session.forAgainstStance}
                </Text>
                <Text
                  style={[styles.smallLabel, { color: theme.textSecondary }]}>
                  FOR LEFT: {session.forRemaining} · AGAINST LEFT:{' '}
                  {session.againstRemaining}
                </Text>
              </View>
            )}

            {/* GIANT ROOM-READABLE COUNTDOWN (tap to edit) */}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Tap to edit timer and alerts"
              onPress={() => {
                setDirectMin(String(Math.floor(Math.max(0, session.speakerInitial) / 60)));
                setDirectSec(String(Math.max(0, session.speakerInitial) % 60));
                setWarnInput(String(warnAt));
                setUrgentInput(String(urgentAt));
                setShowModeConfig((v) => !v);
              }}
              style={styles.clockArea}>
              <Text
                style={[
                  styles.giantClock,
                  isLaptop && styles.giantClockLaptop,
                  { color: clockColor },
                ]}>
                {formatClock(session.speakerRemaining)}
              </Text>
              <Text
                style={[
                  styles.clockStatus,
                  {
                    color: isRed
                      ? theme.againstRed
                      : isAmber
                        ? theme.warningAmber
                        : theme.textSecondary,
                  },
                ]}>
                {isOvertime
                  ? 'OVERTIME'
                  : session.speakerRemaining === 0
                    ? 'TIME ELAPSED'
                    : isRed
                      ? `FINAL ${urgentAt} SECONDS`
                      : isAmber
                        ? `${warnAt}-SECOND WARNING`
                        : session.running
                          ? 'RUNNING'
                          : 'PAUSED · TAP CLOCK TO EDIT'}
              </Text>

              <View
                style={[
                  styles.progressTrack,
                  { backgroundColor: theme.border },
                ]}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${progressPct}%`,
                      backgroundColor: barColor,
                    },
                  ]}
                />
              </View>
            </Pressable>

            {/* Primary Controls (Always above the fold on Phone!) */}
            <DiplomaticButton
              variant="primary"
              label={session.running ? 'Pause' : 'Start'}
              onPress={toggleRunning}
              style={styles.bigPrimaryWrap}
            />

            <View style={styles.secondaryControlsRow}>
              <DiplomaticButton
                label="Reset"
                onPress={resetTimer}
                style={styles.flexOne}
              />
              <DiplomaticButton
                label="+15s"
                onPress={() => addSeconds(15)}
                style={styles.flexOne}
              />
              <DiplomaticButton
                label="Next Speaker →"
                onPress={nextSpeaker}
                disabled={
                  session.mode === 'unmod' ||
                  (session.speakers.length === 0 &&
                    session.mode !== 'for-against')
                }
                style={styles.flexWide}
              />
            </View>

            {/* Undo Accidental Reset Bar */}
            {undoAvailable && (
              <View
                style={[
                  styles.undoBar,
                  {
                    backgroundColor: theme.warningAmberBg,
                    borderColor: theme.warningAmber,
                  },
                ]}>
                <Text style={[styles.undoText, { color: theme.text }]}>
                  Timer was reset.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={undoReset}
                  style={styles.undoBtn}>
                  <Text
                    style={[styles.undoBtnText, { color: theme.warningAmber }]}>
                    UNDO RESET
                  </Text>
                </Pressable>
              </View>
            )}

            {/* GSL Yield Bar */}
            {session.mode === 'gsl' && (
              <View
                style={[styles.yieldSection, { borderTopColor: theme.border }]}>
                <Text
                  style={[styles.smallLabel, { color: theme.textSecondary }]}>
                  YIELD REMAINING TIME (GSL ONLY)
                </Text>
                <View style={styles.yieldRow}>
                  <DiplomaticButton
                    label="To Chair"
                    variant={
                      session.yieldStatus?.type === 'chair'
                        ? 'for'
                        : 'secondary'
                    }
                    onPress={() => {
                      setShowYieldPicker(false);
                      yieldToChair();
                    }}
                    style={styles.flexOne}
                  />
                  <DiplomaticButton
                    label="To Delegate"
                    variant={
                      session.yieldStatus?.type === 'delegate'
                        ? 'for'
                        : 'secondary'
                    }
                    onPress={() => setShowYieldPicker((v) => !v)}
                    style={styles.flexOne}
                  />
                  <DiplomaticButton
                    label="To Questions"
                    variant={
                      session.yieldStatus?.type === 'questions'
                        ? 'for'
                        : 'secondary'
                    }
                    onPress={() => {
                      setShowYieldPicker(false);
                      yieldToQuestions();
                    }}
                    style={styles.flexOne}
                  />
                </View>

                {session.yieldStatus && (
                  <Text
                    style={[styles.yieldNote, { color: theme.forGreen }]}>
                    {session.yieldStatus.type === 'chair'
                      ? 'Remaining time yielded to the Chair.'
                      : session.yieldStatus.type === 'questions'
                        ? 'Floor open to Points of Information (only answers count against time).'
                        : `Yielded to ${UN_COUNTRY_BY_CODE[session.yieldStatus.toCode]?.name ?? session.yieldStatus.toCode} (cannot yield again).`}
                  </Text>
                )}

                {showYieldPicker && (
                  <View
                    style={[
                      styles.yieldPickerBox,
                      {
                        backgroundColor: theme.background,
                        borderColor: theme.border,
                      },
                    ]}>
                    <TextInput
                      value={yieldQuery}
                      onChangeText={setYieldQuery}
                      placeholder="Search country to yield to..."
                      placeholderTextColor={theme.textSecondary}
                      style={[
                        styles.configInput,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                          color: theme.text,
                        },
                      ]}
                    />
                    {yieldMatches.map((c) => (
                      <Pressable
                        key={c.code}
                        onPress={() => {
                          yieldToDelegate(c.code);
                          setShowYieldPicker(false);
                          setYieldQuery('');
                        }}
                        style={[
                          styles.searchResultRow,
                          { borderTopColor: theme.border },
                        ]}>
                        <FlagSvg code={c.code} height={18} />
                        <Text style={[styles.bodyText, { color: theme.text }]}>
                          {c.name}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>
            )}
          </View>

          {/* RIGHT / BOTTOM PANEL: SPEAKERS' LIST · ROLL CALL (195) · VOTING */}
          <View
            style={[
              styles.sidePanel,
              isLaptop && styles.sidePanelLaptop,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <View
              style={[
                styles.subTabBar,
                { backgroundColor: theme.background, borderColor: theme.border },
              ]}>
              {(
                [
                  { id: 'speakers', label: `Speakers (${session.speakers.length})` },
                  {
                    id: 'rollcall',
                    label: `Roll Call (${attendanceStats.totalPresent}/195)`,
                  },
                  { id: 'voting', label: 'Voting' },
                ] as { id: PanelTab; label: string }[]
              ).map((t) => {
                const active = panelTab === t.id;
                return (
                  <Pressable
                    key={t.id}
                    accessibilityRole="button"
                    onPress={() => setPanelTab(t.id)}
                    style={[
                      styles.subTabBtn,
                      active && { backgroundColor: theme.accent },
                    ]}>
                    <Text
                      style={[
                        styles.subTabText,
                        { color: active ? '#FFFFFF' : theme.text },
                      ]}
                      numberOfLines={1}>
                      {t.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* SUB-TAB 1: SPEAKERS' LIST */}
            {panelTab === 'speakers' && (
              <View style={styles.tabBody}>
                <TextInput
                  value={speakerQuery}
                  onChangeText={setSpeakerQuery}
                  placeholder={`Search ${presentCountries.length} present delegations to add...`}
                  placeholderTextColor={theme.textSecondary}
                  style={[
                    styles.searchInput,
                    {
                      backgroundColor: theme.background,
                      borderColor: theme.border,
                      color: theme.text,
                    },
                  ]}
                />

                {speakerQuery.trim().length > 0 &&
                  speakerSearchMatches.length === 0 && (
                    <StateNotice
                      kind="empty"
                      title="No present delegation matched"
                      message="Only countries marked Present or Present & Voting in Roll Call can be added to the Speakers’ List."
                      actionLabel="Open Roll Call"
                      onAction={() => {
                        setRollQuery(speakerQuery);
                        setPanelTab('rollcall');
                      }}
                    />
                  )}

                {speakerSearchMatches.length > 0 && (
                  <View
                    style={[
                      styles.dropdownBox,
                      {
                        backgroundColor: theme.background,
                        borderColor: theme.accent,
                      },
                    ]}>
                    {speakerSearchMatches.map((c, idx) => (
                      <Pressable
                        key={c.code}
                        accessibilityRole="button"
                        onPress={() => {
                          addSpeaker(c.code);
                          setSpeakerQuery('');
                        }}
                        style={[
                          styles.searchResultRow,
                          idx > 0 && {
                            borderTopWidth: 1,
                            borderTopColor: theme.border,
                          },
                        ]}>
                        <FlagSvg code={c.code} height={20} />
                        <View style={styles.flexOne}>
                          <Text
                            style={[styles.bodyText, { color: theme.text }]}>
                            {c.name}
                          </Text>
                          {c.isObserver && (
                            <Text
                              style={[
                                styles.observerMini,
                                { color: theme.warningAmber },
                              ]}>
                              OBSERVER STATE
                            </Text>
                          )}
                        </View>
                        <Text
                          style={[styles.addTag, { color: theme.accent }]}>
                          + Add
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}

                {session.speakers.length === 0 ? (
                  <StateNotice
                    kind="empty"
                    title="Speakers’ List Is Empty"
                    message="Search any of the 195 UN countries above to add speakers to the floor."
                  />
                ) : (
                  <View
                    style={[styles.listTable, { borderColor: theme.border }]}>
                    {session.speakers.map((code, idx) => {
                      const c = UN_COUNTRY_BY_CODE[code];
                      if (!c) return null;
                      const isFirst = idx === 0;
                      return (
                        <View
                          key={code}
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
                              styles.orderNum,
                              {
                                color: isFirst
                                  ? theme.accent
                                  : theme.textSecondary,
                              },
                            ]}>
                            {String(idx + 1).padStart(2, '0')}
                          </Text>
                          <FlagSvg code={c.code} height={20} />
                          <View style={styles.flexOne}>
                            <Text
                              style={[styles.speakerName, { color: theme.text }]}
                              numberOfLines={1}>
                              {c.name}
                            </Text>
                            {c.isObserver && (
                              <Text
                                style={[
                                  styles.observerMini,
                                  { color: theme.warningAmber },
                                ]}>
                                OBSERVER STATE
                              </Text>
                            )}
                          </View>
                          <View style={styles.rowBtns}>
                            <Pressable
                              accessibilityLabel={`Move ${c.name} up`}
                              disabled={idx === 0}
                              onPress={() => moveSpeaker(idx, -1)}
                              style={[
                                styles.miniIconBtn,
                                {
                                  borderColor: theme.border,
                                  opacity: idx === 0 ? 0.35 : 1,
                                },
                              ]}>
                              <Text
                                style={[
                                  styles.miniIconText,
                                  { color: theme.text },
                                ]}>
                                ↑
                              </Text>
                            </Pressable>
                            <Pressable
                              accessibilityLabel={`Move ${c.name} down`}
                              disabled={idx === session.speakers.length - 1}
                              onPress={() => moveSpeaker(idx, 1)}
                              style={[
                                styles.miniIconBtn,
                                {
                                  borderColor: theme.border,
                                  opacity:
                                    idx === session.speakers.length - 1
                                      ? 0.35
                                      : 1,
                                },
                              ]}>
                              <Text
                                style={[
                                  styles.miniIconText,
                                  { color: theme.text },
                                ]}>
                                ↓
                              </Text>
                            </Pressable>
                            <Pressable
                              accessibilityLabel={`Remove ${c.name}`}
                              onPress={() => removeSpeaker(idx)}
                              style={[
                                styles.miniIconBtn,
                                { borderColor: theme.border },
                              ]}>
                              <Text
                                style={[
                                  styles.miniIconText,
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
            )}

            {/* SUB-TAB 2: ROLL CALL (ALL 193 MEMBERS + 2 OBSERVERS = 195) */}
            {panelTab === 'rollcall' && (
              <View style={styles.tabBody}>
                <View style={styles.quorumSummaryRow}>
                  <View
                    style={[
                      styles.qTile,
                      {
                        backgroundColor: theme.background,
                        borderColor: theme.border,
                      },
                    ]}>
                    <Text style={[styles.qNum, { color: theme.accent }]}>
                      {attendanceStats.totalPresent}
                    </Text>
                    <Text
                      style={[styles.qLabel, { color: theme.textSecondary }]}>
                      Present
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.qTile,
                      {
                        backgroundColor: theme.background,
                        borderColor: theme.border,
                      },
                    ]}>
                    <Text style={[styles.qNum, { color: theme.text }]}>
                      {attendanceStats.simpleMajority}
                    </Text>
                    <Text
                      style={[styles.qLabel, { color: theme.textSecondary }]}>
                      50% + 1
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.qTile,
                      {
                        backgroundColor: theme.background,
                        borderColor: theme.border,
                      },
                    ]}>
                    <Text style={[styles.qNum, { color: theme.text }]}>
                      {attendanceStats.twoThirds}
                    </Text>
                    <Text
                      style={[styles.qLabel, { color: theme.textSecondary }]}>
                      2/3 Maj.
                    </Text>
                  </View>
                </View>

                <TextInput
                  value={rollQuery}
                  onChangeText={setRollQuery}
                  placeholder="Search 193 UN members + 2 observers..."
                  placeholderTextColor={theme.textSecondary}
                  style={[
                    styles.searchInput,
                    {
                      backgroundColor: theme.background,
                      borderColor: theme.border,
                      color: theme.text,
                    },
                  ]}
                />

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.regionRow}>
                  {UN_REGIONS.map((reg) => {
                    const active = rollRegion === reg;
                    return (
                      <Pressable
                        key={reg}
                        accessibilityRole="button"
                        onPress={() => setRollRegion(reg)}
                        style={[
                          styles.regionChip,
                          {
                            backgroundColor: active
                              ? theme.accent
                              : theme.background,
                            borderColor: active ? theme.accent : theme.border,
                          },
                        ]}>
                        <Text
                          style={[
                            styles.regionChipText,
                            { color: active ? '#FFFFFF' : theme.text },
                          ]}>
                          {reg}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                <View style={styles.rollActionsRow}>
                  <Text
                    style={[styles.smallLabel, { color: theme.textSecondary }]}>
                    SHOWING {filteredRollCountries.length} OF 195 · TAP TO CYCLE
                  </Text>
                  <Pressable onPress={clearAttendance}>
                    <Text
                      style={[
                        styles.smallLabel,
                        { color: theme.againstRed },
                      ]}>
                      CLEAR ALL
                    </Text>
                  </Pressable>
                </View>

                <View
                  style={[styles.listTable, { borderColor: theme.border }]}>
                  {filteredRollCountries.slice(0, 60).map((c, idx) => {
                    const st = session.attendance[c.code] ?? 'absent';
                    const badgeLabel =
                      st === 'present_voting'
                        ? 'P&V'
                        : st === 'present'
                          ? 'Present'
                          : 'Absent';
                    const badgeColor =
                      st === 'present_voting'
                        ? theme.accent
                        : st === 'present'
                          ? theme.forGreen
                          : theme.textSecondary;
                    const badgeBg =
                      st === 'present_voting'
                        ? theme.accentSubtle
                        : st === 'present'
                          ? theme.forGreenBg
                          : theme.background;
                    return (
                      <Pressable
                        key={c.code}
                        accessibilityRole="button"
                        onPress={() => cycleAttendance(c.code)}
                        style={[
                          styles.rollRow,
                          idx > 0 && {
                            borderTopWidth: 1,
                            borderTopColor: theme.border,
                          },
                        ]}>
                        <FlagSvg code={c.code} height={20} />
                        <View style={styles.flexOne}>
                          <Text
                            style={[styles.speakerName, { color: theme.text }]}
                            numberOfLines={1}>
                            {c.name}
                          </Text>
                          {c.isObserver && (
                            <Text
                              style={[
                                styles.observerMini,
                                { color: theme.warningAmber },
                              ]}>
                              OBSERVER STATE
                            </Text>
                          )}
                        </View>
                        <View
                          style={[
                            styles.attBadge,
                            {
                              backgroundColor: badgeBg,
                              borderColor: badgeColor,
                            },
                          ]}>
                          <Text
                            style={[styles.attBadgeText, { color: badgeColor }]}>
                            {badgeLabel}
                          </Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>

                {filteredRollCountries.length > 60 && (
                  <Text
                    style={[styles.smallLabel, { color: theme.textSecondary }]}>
                    Showing first 60 matches — type a country name or pick a
                    region to narrow down all 195 states.
                  </Text>
                )}

                <DeepLinkList
                  links={[
                    {
                      label: 'See Quorum Thresholds rule',
                      href: '/rules?item=quorum&from=Session',
                    },
                  ]}
                />
              </View>
            )}

            {/* SUB-TAB 3: VOTING & QUORUM */}
            {panelTab === 'voting' && (
              <View style={styles.tabBody}>
                <View style={[styles.listTable, { borderColor: theme.border }]}>
                  {[
                    {
                      label: 'Present Delegations (from Roll Call)',
                      val: attendanceStats.totalPresent,
                    },
                    {
                      label: 'Simple Majority (50% + 1)',
                      val: attendanceStats.simpleMajority,
                    },
                    {
                      label: 'Two-Thirds Majority (2/3)',
                      val: attendanceStats.twoThirds,
                    },
                    {
                      label: 'Debate Quorum (1/3)',
                      val: attendanceStats.debateQuorum,
                    },
                  ].map((r, i) => (
                    <View
                      key={r.label}
                      style={[
                        styles.tableRow,
                        i > 0 && {
                          borderTopWidth: 1,
                          borderTopColor: theme.border,
                        },
                      ]}>
                      <Text style={[styles.bodyText, { color: theme.text }]}>
                        {r.label}
                      </Text>
                      <Text style={[styles.tableVal, { color: theme.text }]}>
                        {r.val}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* For / Against Bars */}
                <View style={styles.barsBlock}>
                  <View style={styles.barHeader}>
                    <Text
                      style={[styles.smallLabel, { color: theme.forGreen }]}>
                      FOR ({session.votesFor})
                    </Text>
                    <Text
                      style={[styles.smallLabel, { color: theme.forGreen }]}>
                      {forPct}%
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.voteTrack,
                      { backgroundColor: theme.forGreenBg },
                    ]}>
                    <View
                      style={[
                        styles.voteFill,
                        {
                          width: `${forPct}%`,
                          backgroundColor: theme.forGreen,
                        },
                      ]}
                    />
                  </View>

                  <View style={styles.barHeader}>
                    <Text
                      style={[styles.smallLabel, { color: theme.againstRed }]}>
                      AGAINST ({session.votesAgainst})
                    </Text>
                    <Text
                      style={[styles.smallLabel, { color: theme.againstRed }]}>
                      {againstPct}%
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.voteTrack,
                      { backgroundColor: theme.againstRedBg },
                    ]}>
                    <View
                      style={[
                        styles.voteFill,
                        {
                          width: `${againstPct}%`,
                          backgroundColor: theme.againstRed,
                        },
                      ]}
                    />
                  </View>
                </View>

                {/* Per-Delegation Roll Call Voting (Present Delegations Only) */}
                <Text
                  style={[styles.smallLabel, { color: theme.textSecondary }]}>
                  PRESENT DELEGATIONS ({presentCountries.length}) · CAST VOTES
                </Text>

                {presentCountries.length === 0 ? (
                  <StateNotice
                    kind="empty"
                    title="No present delegations yet"
                    message="Mark countries Present or Present & Voting in Roll Call first so they appear in the voting list."
                    actionLabel="Open Roll Call"
                    onAction={() => setPanelTab('rollcall')}
                  />
                ) : (
                  <View
                    style={[styles.listTable, { borderColor: theme.border }]}>
                    {presentCountries.map((c, idx) => {
                      const att = session.attendance[c.code];
                      const isPV = att === 'present_voting';
                      const vote = session.countryVotes?.[c.code];
                      return (
                        <View
                          key={c.code}
                          style={[
                            styles.voteCountryRow,
                            idx > 0 && {
                              borderTopWidth: 1,
                              borderTopColor: theme.border,
                            },
                          ]}>
                          <View style={styles.voteCountryTop}>
                            <FlagSvg code={c.code} height={20} />
                            <View style={styles.flexOne}>
                              <Text
                                style={[
                                  styles.speakerName,
                                  { color: theme.text },
                                ]}
                                numberOfLines={1}>
                                {c.name}
                              </Text>
                              <Text
                                style={[
                                  styles.observerMini,
                                  {
                                    color: isPV
                                      ? theme.accent
                                      : theme.textSecondary,
                                  },
                                ]}>
                                {isPV ? 'PRESENT & VOTING' : 'PRESENT'}
                                {c.isObserver ? ' · OBSERVER STATE' : ''}
                              </Text>
                            </View>
                          </View>

                          <View style={styles.voteChoiceRow}>
                            <Pressable
                              accessibilityRole="button"
                              accessibilityLabel={`${c.name} vote For`}
                              onPress={() => setCountryVote(c.code, 'for')}
                              style={[
                                styles.voteChoiceBtn,
                                {
                                  backgroundColor:
                                    vote === 'for'
                                      ? theme.forGreen
                                      : theme.background,
                                  borderColor:
                                    vote === 'for'
                                      ? theme.forGreen
                                      : theme.border,
                                },
                              ]}>
                              <Text
                                style={[
                                  styles.voteChoiceText,
                                  {
                                    color:
                                      vote === 'for' ? '#FFFFFF' : theme.text,
                                  },
                                ]}>
                                For
                              </Text>
                            </Pressable>

                            <Pressable
                              accessibilityRole="button"
                              accessibilityLabel={`${c.name} vote Against`}
                              onPress={() => setCountryVote(c.code, 'against')}
                              style={[
                                styles.voteChoiceBtn,
                                {
                                  backgroundColor:
                                    vote === 'against'
                                      ? theme.againstRed
                                      : theme.background,
                                  borderColor:
                                    vote === 'against'
                                      ? theme.againstRed
                                      : theme.border,
                                },
                              ]}>
                              <Text
                                style={[
                                  styles.voteChoiceText,
                                  {
                                    color:
                                      vote === 'against'
                                        ? '#FFFFFF'
                                        : theme.text,
                                  },
                                ]}>
                                Against
                              </Text>
                            </Pressable>

                            <Pressable
                              accessibilityRole="button"
                              accessibilityLabel={`${c.name} Abstain`}
                              disabled={isPV}
                              onPress={() => setCountryVote(c.code, 'abstain')}
                              style={[
                                styles.voteChoiceBtn,
                                {
                                  backgroundColor:
                                    vote === 'abstain'
                                      ? theme.warningAmber
                                      : theme.background,
                                  borderColor:
                                    vote === 'abstain'
                                      ? theme.warningAmber
                                      : theme.border,
                                  opacity: isPV ? 0.35 : 1,
                                },
                              ]}>
                              <Text
                                style={[
                                  styles.voteChoiceText,
                                  {
                                    color:
                                      vote === 'abstain'
                                        ? '#FFFFFF'
                                        : theme.textSecondary,
                                  },
                                ]}>
                                Abstain
                              </Text>
                            </Pressable>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                )}

                <View style={styles.secondaryControlsRow}>
                  <DiplomaticButton
                    label="Record Outcome"
                    variant="primary"
                    disabled={totalSubstantiveVotes === 0}
                    onPress={recordVoteOutcome}
                    style={styles.flexWide}
                  />
                  <DiplomaticButton
                    label="Clear Votes"
                    onPress={clearVotes}
                    style={styles.flexOne}
                  />
                </View>

                {session.voteResult && (
                  <View
                    style={[
                      styles.resultStamp,
                      {
                        borderColor:
                          session.voteResult === 'ADOPTED'
                            ? theme.forGreen
                            : theme.againstRed,
                        backgroundColor:
                          session.voteResult === 'ADOPTED'
                            ? theme.forGreenBg
                            : theme.againstRedBg,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.resultTitle,
                        {
                          color:
                            session.voteResult === 'ADOPTED'
                              ? theme.forGreen
                              : theme.againstRed,
                        },
                      ]}>
                      {session.voteResult}
                    </Text>
                    <Text
                      style={[styles.bodyText, { color: theme.textSecondary }]}>
                      {session.votesFor} For · {session.votesAgainst} Against ·{' '}
                      {session.votesAbstain} Abstaining
                    </Text>
                  </View>
                )}

                <DeepLinkList
                  links={[
                    {
                      label: 'See Procedural vs. Substantive Votes rule',
                      href: '/rules?item=procedural-vs-substantive&from=Session',
                    },
                  ]}
                />
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* FULL-SCREEN PROJECTOR MODAL */}
      <Modal
        visible={fullScreen}
        animationType="fade"
        onRequestClose={() => setFullScreen(false)}>
        <View
          style={[
            styles.projectorScreen,
            { backgroundColor: theme.background },
          ]}>
          <View style={styles.projectorHeader}>
            <Text style={[styles.smallLabel, { color: theme.textSecondary }]}>
              {modeSubtitle}
            </Text>
            <DiplomaticButton
              label="Exit Full Screen"
              onPress={() => setFullScreen(false)}
            />
          </View>

          <View style={styles.projectorCenter}>
            {currentCountry && session.mode !== 'unmod' && (
              <View style={styles.projectorPlacardWrap}>
                <CountryPlacard delegation={currentCountry} size="projector" />
              </View>
            )}

            <Text style={[styles.projectorClock, { color: clockColor }]}>
              {formatClock(session.speakerRemaining)}
            </Text>

            {session.mode === 'mod' && (
              <Text
                style={[styles.projectorSubClock, { color: theme.accent }]}>
                Caucus Total: {formatClock(session.caucusRemaining)} ·{' '}
                {session.modSlotsRemaining} slots remaining
              </Text>
            )}

            <View
              style={[
                styles.projectorTrack,
                { backgroundColor: theme.border },
              ]}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progressPct}%`, backgroundColor: barColor },
                ]}
              />
            </View>
          </View>

          <View style={styles.projectorFooter}>
            <DiplomaticButton
              variant="primary"
              label={session.running ? 'Pause' : 'Start'}
              onPress={toggleRunning}
              style={styles.flexOne}
            />
            <DiplomaticButton
              label="+15s"
              onPress={() => addSeconds(15)}
              style={styles.flexOne}
            />
            <DiplomaticButton
              label="Next Speaker →"
              onPress={nextSpeaker}
              disabled={session.mode === 'unmod'}
              style={styles.flexOne}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scrollContent: {
    padding: 12,
    paddingBottom: 40,
  },
  scrollContentLaptop: {
    padding: 24,
  },
  container: {
    width: '100%',
    maxWidth: 1320,
    alignSelf: 'center',
    gap: 16,
  },
  containerLaptop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 20,
  },
  stagePanel: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 14,
    gap: 12,
    width: '100%',
  },
  stagePanelLaptop: {
    flex: 1.18,
    padding: 20,
    gap: 16,
  },
  sidePanel: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 14,
    gap: 12,
    width: '100%',
  },
  sidePanelLaptop: {
    flex: 1,
    padding: 18,
  },
  modeRow: {
    gap: 6,
  },
  modePill: {
    minHeight: 44,
    paddingHorizontal: 13,
    borderRadius: Radius,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modePillText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  utilityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  utilBtn: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: Radius,
    justifyContent: 'center',
  },
  utilBtnText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  configBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    gap: 10,
  },
  configPresetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  configStack: {
    gap: 10,
  },
  configRow: {
    flexDirection: 'row',
    gap: 10,
  },
  configInput: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    marginTop: 4,
  },
  openFloorBanner: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    gap: 4,
  },
  openFloorText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  dualTimerBar: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dualTimerClock: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.title,
    fontWeight: '700',
  },
  slotsBadge: {
    alignItems: 'flex-end',
  },
  stanceBar: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  stanceTitle: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.body,
    fontWeight: '700',
  },
  clockArea: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  giantClock: {
    fontFamily: FontFamily.mono,
    fontSize: 64,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    letterSpacing: -1,
  },
  giantClockLaptop: {
    fontSize: 84,
  },
  clockStatus: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  progressTrack: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  bigPrimaryWrap: {
    width: '100%',
  },
  secondaryControlsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  flexOne: {
    flex: 1,
  },
  flexWide: {
    flex: 1.5,
  },
  undoBar: {
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  undoText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  undoBtn: {
    minHeight: 44,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  undoBtnText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  yieldSection: {
    borderTopWidth: 1,
    paddingTop: 12,
    gap: 8,
  },
  yieldRow: {
    flexDirection: 'row',
    gap: 8,
  },
  yieldNote: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    fontWeight: '600',
  },
  yieldPickerBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 8,
    gap: 6,
  },
  smallLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  subTabBar: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: Radius,
    padding: 4,
    gap: 4,
  },
  subTabBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  subTabText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  tabBody: {
    gap: 12,
  },
  searchInput: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  dropdownBox: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  searchResultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    minHeight: 48,
    paddingVertical: 8,
  },
  addTag: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  listTable: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  speakerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    minHeight: 54,
  },
  orderNum: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
    width: 24,
  },
  speakerName: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  observerMini: {
    fontFamily: FontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  rowBtns: {
    flexDirection: 'row',
    gap: 4,
  },
  miniIconBtn: {
    width: 36,
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniIconText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.body,
    fontWeight: '700',
  },
  quorumSummaryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  qTile: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Radius,
    padding: 10,
    alignItems: 'center',
  },
  qNum: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.title,
    fontWeight: '700',
  },
  qLabel: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
  },
  regionRow: {
    gap: 6,
  },
  regionChip: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: Radius,
    justifyContent: 'center',
  },
  regionChipText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    fontWeight: '600',
  },
  rollActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rollRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 52,
  },
  attBadge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 74,
    alignItems: 'center',
  },
  attBadgeText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    minHeight: 44,
  },
  tableVal: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
  bodyText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
  },
  barsBlock: {
    gap: 6,
  },
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  voteTrack: {
    height: 10,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  voteFill: {
    height: '100%',
  },
  voteSteppersRow: {
    flexDirection: 'row',
    gap: 8,
  },
  voteCountryRow: {
    padding: 12,
    gap: 10,
  },
  voteCountryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  voteChoiceRow: {
    flexDirection: 'row',
    gap: 6,
  },
  voteChoiceBtn: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voteChoiceText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  resultStamp: {
    borderWidth: 2,
    borderRadius: Radius,
    padding: 12,
    gap: 4,
  },
  resultTitle: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
    letterSpacing: 1,
  },
  projectorScreen: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  projectorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  projectorCenter: {
    alignItems: 'center',
    gap: 20,
  },
  projectorPlacardWrap: {
    width: '100%',
    maxWidth: 680,
  },
  projectorClock: {
    fontFamily: FontFamily.mono,
    fontSize: 112,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  projectorSubClock: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
  projectorTrack: {
    width: '100%',
    maxWidth: 680,
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
  },
  projectorFooter: {
    flexDirection: 'row',
    gap: 12,
    maxWidth: 680,
    width: '100%',
    alignSelf: 'center',
  },
});
