import React, { useRef, useState } from 'react';
import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import Colors from '@/constants/Colors';
import { FontFamily, Radius, TypeScale } from '@/constants/Typography';
import { useColorScheme } from '@/components/useColorScheme';
import { ResponsiveContainer } from '@/components/ResponsiveContainer';
import { DiplomaticButton } from '@/components/DiplomaticButton';
import {
  CommitteeRoomIllustration,
  NegotiationIllustration,
  ResearchIllustration,
  SpeakingIllustration,
} from '@/components/DiplomaticIllustrations';
import { GlossaryBar } from '@/components/GlossaryTerm';
import {
  BenefitItem,
  MUN_BENEFITS,
  MUN_TIMELINE,
  RELIABLE_SOURCES,
  ROOM_ROLES,
  RoomRole,
  WHAT_IS_MUN_FLOW,
  WhatIsMunNode,
} from '@/data/homeContent';

type DetailLayer = 'summary' | 'how' | 'example';

export default function HomeScreen() {
  const scheme = useColorScheme();
  const theme = Colors[scheme];
  const { width } = useWindowDimensions();
  const isWide = width >= 768;

  // Glossary state
  const [activeTerm, setActiveTerm] = useState<string | null>(null);

  // What is MUN diagram state
  const [selectedMunId, setSelectedMunId] =
    useState<WhatIsMunNode['id']>('student');
  const [munLayer, setMunLayer] = useState<DetailLayer>('summary');

  // Timeline state
  const timelineScrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [activeYearIdx, setActiveYearIdx] = useState(0);
  const [expandedTimelineYear, setExpandedTimelineYear] = useState<
    string | null
  >(null);

  // Benefits layered state (per benefit id)
  const [benefitLayer, setBenefitLayer] = useState<
    Record<string, DetailLayer>
  >({});

  // Seating plan state
  const [selectedSeatId, setSelectedSeatId] = useState<RoomRole['id']>('chair');
  const [seatLayer, setSeatLayer] = useState<DetailLayer>('summary');

  // Sources toggle
  const [showSources, setShowSources] = useState(false);

  const selectedMunNode =
    WHAT_IS_MUN_FLOW.find((n) => n.id === selectedMunId) ??
    WHAT_IS_MUN_FLOW[0];

  const selectedRole =
    ROOM_ROLES.find((r) => r.id === selectedSeatId) ?? ROOM_ROLES[0];

  const jumpToTimeline = (idx: number) => {
    const clamped = Math.max(0, Math.min(MUN_TIMELINE.length - 1, idx));
    setActiveYearIdx(clamped);
    timelineScrollRef.current?.scrollTo({
      x: clamped * 276,
      animated: true,
    });
  };

  const renderBenefitArt = (id: BenefitItem['id']) => {
    if (id === 'speaking') return <SpeakingIllustration size={46} />;
    if (id === 'research') return <ResearchIllustration size={46} />;
    return <NegotiationIllustration size={46} />;
  };

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <ResponsiveContainer maxWidth={960}>
        {/* 1. HERO: Welcome to MUN + Committee Room Illustration */}
        <View
          style={[
            styles.heroBlock,
            isWide && styles.heroBlockWide,
            { borderBottomColor: theme.border },
          ]}>
          <View style={styles.heroCopy}>
            <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
              FIRST-TIMER GUIDE · UNA-USA PROCEDURE
            </Text>
            <Text style={[styles.heroHeading, { color: theme.text }]}>
              Welcome to MUN
            </Text>
            <Text style={[styles.leadText, { color: theme.textSecondary }]}>
              Step into a real diplomatic hall. Learn every role, word, and rule
              step by step—no experience needed.
            </Text>
          </View>
          <View style={styles.heroArt}>
            <CommitteeRoomIllustration />
          </View>
        </View>

        {/* First-timer tap-to-define glossary */}
        <View style={styles.sectionBlock}>
          <GlossaryBar
            terms={[
              'delegate',
              'committee',
              'placard',
              'chair',
              'dais',
              'resolution',
              'caucus',
            ]}
            activeKey={activeTerm}
            onSelect={setActiveTerm}
          />
        </View>

        {/* 2. WHAT IS MUN: Interactive Student → Delegate → Country → Committee Diagram */}
        <View style={[styles.sectionBlock, { borderTopColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            01 · WHAT IS MUN?
          </Text>
          <Text style={[styles.sectionHeading, { color: theme.text }]}>
            From student to diplomat in 4 steps
          </Text>
          <Text style={[styles.shortIntro, { color: theme.textSecondary }]}>
            Tap any step in the chain below to see how your role works.
          </Text>

          {/* Visual 4-Step Connected Chain */}
          <View style={[styles.chainWrap, isWide && styles.chainWrapWide]}>
            {WHAT_IS_MUN_FLOW.map((node, idx) => {
              const active = node.id === selectedMunId;
              const isLast = idx === WHAT_IS_MUN_FLOW.length - 1;
              return (
                <React.Fragment key={node.id}>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => {
                      setSelectedMunId(node.id);
                      setMunLayer('summary');
                    }}
                    style={[
                      styles.chainNode,
                      isWide && styles.chainNodeWide,
                      {
                        backgroundColor: active
                          ? theme.accentSubtle
                          : theme.surface,
                        borderColor: active ? theme.accent : theme.border,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.chainStepNum,
                        { color: active ? theme.accent : theme.textSecondary },
                      ]}>
                      {node.step}
                    </Text>
                    <Text
                      style={[
                        styles.chainNodeLabel,
                        { color: active ? theme.accent : theme.text },
                      ]}>
                      {node.label}
                    </Text>
                  </Pressable>
                  {!isLast && (
                    <Text
                      style={[
                        styles.chainArrow,
                        { color: theme.textSecondary },
                      ]}>
                      {isWide ? '→' : '↓'}
                    </Text>
                  )}
                </React.Fragment>
              );
            })}
          </View>

          {/* Layered Detail Drawer for Selected Node */}
          <View
            style={[
              styles.detailPanel,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Text style={[styles.panelTitle, { color: theme.text }]}>
              {selectedMunNode.step}. {selectedMunNode.label}
            </Text>
            <Text style={[styles.bodyText, { color: theme.text }]}>
              {selectedMunNode.oneLine}
            </Text>

            <View style={styles.layerToggleRow}>
              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  setMunLayer(munLayer === 'how' ? 'summary' : 'how')
                }
                style={[
                  styles.layerBtn,
                  {
                    borderColor:
                      munLayer === 'how' ? theme.accent : theme.border,
                    backgroundColor:
                      munLayer === 'how' ? theme.accentSubtle : theme.background,
                  },
                ]}>
                <Text
                  style={[
                    styles.layerBtnText,
                    { color: munLayer === 'how' ? theme.accent : theme.text },
                  ]}>
                  How it works
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  setMunLayer(munLayer === 'example' ? 'summary' : 'example')
                }
                style={[
                  styles.layerBtn,
                  {
                    borderColor:
                      munLayer === 'example' ? theme.accent : theme.border,
                    backgroundColor:
                      munLayer === 'example'
                        ? theme.accentSubtle
                        : theme.background,
                  },
                ]}>
                <Text
                  style={[
                    styles.layerBtnText,
                    {
                      color: munLayer === 'example' ? theme.accent : theme.text,
                    },
                  ]}>
                  See an example
                </Text>
              </Pressable>
            </View>

            {munLayer === 'how' && (
              <View
                style={[
                  styles.revealBox,
                  {
                    backgroundColor: theme.background,
                    borderLeftColor: theme.accent,
                  },
                ]}>
                <Text style={[styles.bodyText, { color: theme.text }]}>
                  {selectedMunNode.howItWorks}
                </Text>
              </View>
            )}

            {munLayer === 'example' && (
              <View
                style={[
                  styles.revealBox,
                  {
                    backgroundColor: theme.forGreenBg,
                    borderLeftColor: theme.forGreen,
                  },
                ]}>
                <Text style={[styles.bodyText, { color: theme.text }]}>
                  {selectedMunNode.example}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* 3. HOW IT STARTED: Swipeable Timeline */}
        <View style={[styles.sectionBlock, { borderTopColor: theme.border }]}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
                02 · HOW IT STARTED
              </Text>
              <Text style={[styles.sectionHeading, { color: theme.text }]}>
                100 years of student diplomacy
              </Text>
            </View>
            <View style={styles.timelineArrows}>
              <Pressable
                accessibilityLabel="Previous milestone"
                disabled={activeYearIdx === 0}
                onPress={() => jumpToTimeline(activeYearIdx - 1)}
                style={[
                  styles.navSquareBtn,
                  {
                    borderColor: theme.border,
                    backgroundColor: theme.surface,
                    opacity: activeYearIdx === 0 ? 0.4 : 1,
                  },
                ]}>
                <Text style={[styles.navSquareText, { color: theme.text }]}>
                  ←
                </Text>
              </Pressable>
              <Pressable
                accessibilityLabel="Next milestone"
                disabled={activeYearIdx === MUN_TIMELINE.length - 1}
                onPress={() => jumpToTimeline(activeYearIdx + 1)}
                style={[
                  styles.navSquareBtn,
                  {
                    borderColor: theme.border,
                    backgroundColor: theme.surface,
                    opacity: activeYearIdx === MUN_TIMELINE.length - 1 ? 0.4 : 1,
                  },
                ]}>
                <Text style={[styles.navSquareText, { color: theme.text }]}>
                  →
                </Text>
              </Pressable>
            </View>
          </View>

          <Text style={[styles.shortIntro, { color: theme.textSecondary }]}>
            Swipe sideways to move from 1921 to today.
          </Text>

          <ScrollView
            ref={timelineScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={276}
            decelerationRate="fast"
            contentContainerStyle={styles.timelineTrack}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / 276);
              setActiveYearIdx(
                Math.max(0, Math.min(MUN_TIMELINE.length - 1, idx))
              );
            }}>
            {MUN_TIMELINE.map((item, idx) => {
              const isExpanded = expandedTimelineYear === item.year;
              const isCurrent = activeYearIdx === idx;
              return (
                <View key={item.year} style={styles.timelineItemWrap}>
                  {/* Top Year Rail */}
                  <View style={styles.railRow}>
                    <View
                      style={[
                        styles.yearDot,
                        {
                          backgroundColor: isCurrent
                            ? theme.accent
                            : theme.surface,
                          borderColor: isCurrent ? theme.accent : theme.border,
                        },
                      ]}
                    />
                    {idx < MUN_TIMELINE.length - 1 && (
                      <View
                        style={[
                          styles.railLine,
                          { backgroundColor: theme.border },
                        ]}
                      />
                    )}
                  </View>

                  <View
                    style={[
                      styles.timelineSlide,
                      {
                        backgroundColor: theme.surface,
                        borderColor: isCurrent ? theme.accent : theme.border,
                      },
                    ]}>
                    <Text style={[styles.yearLabel, { color: theme.accent }]}>
                      {item.year}
                    </Text>
                    <Text style={[styles.placeLabel, { color: theme.text }]}>
                      {item.place}
                    </Text>
                    <Text style={[styles.bodyText, { color: theme.text }]}>
                      {item.oneLine}
                    </Text>

                    {isExpanded && (
                      <Text
                        style={[
                          styles.timelineDetail,
                          { color: theme.textSecondary },
                        ]}>
                        {item.detail}
                      </Text>
                    )}

                    <Pressable
                      accessibilityRole="button"
                      onPress={() =>
                        setExpandedTimelineYear(isExpanded ? null : item.year)
                      }
                      style={styles.inlineLinkBtn}>
                      <Text
                        style={[styles.inlineLinkText, { color: theme.accent }]}>
                        {isExpanded ? 'Show less' : 'How it happened'}
                      </Text>
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>

        {/* 4. WHY DO IT: Large Illustrated Benefits */}
        <View style={[styles.sectionBlock, { borderTopColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            03 · WHY DO IT?
          </Text>
          <Text style={[styles.sectionHeading, { color: theme.text }]}>
            Three skills you keep for life
          </Text>

          <View
            style={[
              styles.benefitsList,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            {MUN_BENEFITS.map((benefit, idx) => {
              const layer = benefitLayer[benefit.id] ?? 'summary';
              const setLayer = (next: DetailLayer) =>
                setBenefitLayer((prev) => ({
                  ...prev,
                  [benefit.id]: prev[benefit.id] === next ? 'summary' : next,
                }));

              return (
                <View
                  key={benefit.id}
                  style={[
                    styles.benefitRow,
                    idx > 0 && {
                      borderTopWidth: 1,
                      borderTopColor: theme.border,
                    },
                  ]}>
                  <View style={styles.benefitArtCol}>
                    {renderBenefitArt(benefit.id)}
                  </View>
                  <View style={styles.benefitCopyCol}>
                    <Text style={[styles.panelTitle, { color: theme.text }]}>
                      {benefit.title}
                    </Text>
                    <Text style={[styles.bodyText, { color: theme.text }]}>
                      {benefit.oneLine}
                    </Text>

                    <View style={styles.layerToggleRow}>
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => setLayer('how')}
                        style={[
                          styles.layerBtn,
                          {
                            borderColor:
                              layer === 'how' ? theme.accent : theme.border,
                            backgroundColor:
                              layer === 'how'
                                ? theme.accentSubtle
                                : theme.background,
                          },
                        ]}>
                        <Text
                          style={[
                            styles.layerBtnText,
                            {
                              color:
                                layer === 'how' ? theme.accent : theme.text,
                            },
                          ]}>
                          How it works
                        </Text>
                      </Pressable>

                      <Pressable
                        accessibilityRole="button"
                        onPress={() => setLayer('example')}
                        style={[
                          styles.layerBtn,
                          {
                            borderColor:
                              layer === 'example' ? theme.accent : theme.border,
                            backgroundColor:
                              layer === 'example'
                                ? theme.accentSubtle
                                : theme.background,
                          },
                        ]}>
                        <Text
                          style={[
                            styles.layerBtnText,
                            {
                              color:
                                layer === 'example' ? theme.accent : theme.text,
                            },
                          ]}>
                          See an example
                        </Text>
                      </Pressable>
                    </View>

                    {layer === 'how' && (
                      <View
                        style={[
                          styles.revealBox,
                          {
                            backgroundColor: theme.background,
                            borderLeftColor: theme.accent,
                          },
                        ]}>
                        <Text style={[styles.bodyText, { color: theme.text }]}>
                          {benefit.howItWorks}
                        </Text>
                      </View>
                    )}

                    {layer === 'example' && (
                      <View
                        style={[
                          styles.revealBox,
                          {
                            backgroundColor: theme.forGreenBg,
                            borderLeftColor: theme.forGreen,
                          },
                        ]}>
                        <Text style={[styles.bodyText, { color: theme.text }]}>
                          {benefit.example}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* 5. MEET THE ROOM: Tappable Interactive Seating Plan */}
        <View style={[styles.sectionBlock, { borderTopColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            04 · MEET THE ROOM
          </Text>
          <Text style={[styles.sectionHeading, { color: theme.text }]}>
            Tap any seat to meet who runs the hall
          </Text>

          <View style={[styles.roomLayout, isWide && styles.roomLayoutWide]}>
            {/* Interactive Seating Plan Map */}
            <View
              style={[
                styles.seatMap,
                isWide && styles.seatMapWide,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}>
              <Text style={[styles.mapTag, { color: theme.textSecondary }]}>
                FRONT OF COMMITTEE HALL (THE DAIS)
              </Text>

              {/* Dais Row: Vice-Chair + Chair */}
              <View style={styles.daisRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setSelectedSeatId('vice-chair');
                    setSeatLayer('summary');
                  }}
                  style={[
                    styles.seatBtn,
                    styles.seatFlex,
                    {
                      backgroundColor:
                        selectedSeatId === 'vice-chair'
                          ? theme.accent
                          : theme.background,
                      borderColor:
                        selectedSeatId === 'vice-chair'
                          ? theme.accent
                          : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.seatBtnLabel,
                      {
                        color:
                          selectedSeatId === 'vice-chair'
                            ? '#FFFFFF'
                            : theme.text,
                      },
                    ]}>
                    Vice-Chair
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setSelectedSeatId('chair');
                    setSeatLayer('summary');
                  }}
                  style={[
                    styles.seatBtn,
                    styles.seatChair,
                    {
                      backgroundColor:
                        selectedSeatId === 'chair'
                          ? theme.accent
                          : theme.background,
                      borderColor:
                        selectedSeatId === 'chair'
                          ? theme.accent
                          : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.seatBtnLabel,
                      {
                        color:
                          selectedSeatId === 'chair' ? '#FFFFFF' : theme.text,
                      },
                    ]}>
                    Chair (Gavel)
                  </Text>
                </Pressable>
              </View>

              {/* Podium */}
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setSelectedSeatId('podium');
                  setSeatLayer('summary');
                }}
                style={[
                  styles.seatBtn,
                  styles.podiumSeat,
                  {
                    backgroundColor:
                      selectedSeatId === 'podium'
                        ? theme.accent
                        : theme.background,
                    borderColor:
                      selectedSeatId === 'podium' ? theme.accent : theme.border,
                  },
                ]}>
                <Text
                  style={[
                    styles.seatBtnLabel,
                    {
                      color:
                        selectedSeatId === 'podium' ? '#FFFFFF' : theme.text,
                    },
                  ]}>
                  Speaker’s Podium
                </Text>
              </Pressable>

              {/* Delegates Area + Side Pages */}
              <View style={styles.floorRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setSelectedSeatId('delegates');
                    setSeatLayer('summary');
                  }}
                  style={[
                    styles.delegatesZone,
                    {
                      backgroundColor:
                        selectedSeatId === 'delegates'
                          ? theme.accentSubtle
                          : theme.background,
                      borderColor:
                        selectedSeatId === 'delegates'
                          ? theme.accent
                          : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.seatBtnLabel,
                      {
                        color:
                          selectedSeatId === 'delegates'
                            ? theme.accent
                            : theme.text,
                      },
                    ]}>
                    Delegates (Country Placards)
                  </Text>
                  <View style={styles.placardMiniRow}>
                    {['EE', 'JP', 'KE', 'BR', 'DE', 'IN'].map((code) => (
                      <View
                        key={code}
                        style={[
                          styles.miniPlacard,
                          {
                            borderColor:
                              selectedSeatId === 'delegates'
                                ? theme.accent
                                : theme.border,
                            backgroundColor: theme.surface,
                          },
                        ]}>
                        <Text
                          style={[
                            styles.miniPlacardText,
                            { color: theme.textSecondary },
                          ]}>
                          {code}
                        </Text>
                      </View>
                    ))}
                  </View>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setSelectedSeatId('pages');
                    setSeatLayer('summary');
                  }}
                  style={[
                    styles.seatBtn,
                    styles.pagesSeat,
                    {
                      backgroundColor:
                        selectedSeatId === 'pages'
                          ? theme.accent
                          : theme.background,
                      borderColor:
                        selectedSeatId === 'pages'
                          ? theme.accent
                          : theme.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.seatBtnLabel,
                      {
                        color:
                          selectedSeatId === 'pages' ? '#FFFFFF' : theme.text,
                      },
                    ]}>
                    Pages
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Live Selected Seat Inspector */}
            <View
              style={[
                styles.seatInspector,
                isWide && styles.seatInspectorWide,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}>
              <Text style={[styles.eyebrow, { color: theme.accent }]}>
                SELECTED ROLE · {selectedRole.seatLabel}
              </Text>
              <Text style={[styles.panelTitle, { color: theme.text }]}>
                {selectedRole.title}
              </Text>
              <Text style={[styles.bodyText, { color: theme.text }]}>
                {selectedRole.oneLine}
              </Text>

              <View style={styles.layerToggleRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    setSeatLayer(seatLayer === 'how' ? 'summary' : 'how')
                  }
                  style={[
                    styles.layerBtn,
                    {
                      borderColor:
                        seatLayer === 'how' ? theme.accent : theme.border,
                      backgroundColor:
                        seatLayer === 'how'
                          ? theme.accentSubtle
                          : theme.background,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.layerBtnText,
                      {
                        color: seatLayer === 'how' ? theme.accent : theme.text,
                      },
                    ]}>
                    How it works
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    setSeatLayer(
                      seatLayer === 'example' ? 'summary' : 'example'
                    )
                  }
                  style={[
                    styles.layerBtn,
                    {
                      borderColor:
                        seatLayer === 'example' ? theme.accent : theme.border,
                      backgroundColor:
                        seatLayer === 'example'
                          ? theme.accentSubtle
                          : theme.background,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.layerBtnText,
                      {
                        color:
                          seatLayer === 'example' ? theme.accent : theme.text,
                      },
                    ]}>
                    See an example
                  </Text>
                </Pressable>
              </View>

              {seatLayer === 'how' && (
                <View
                  style={[
                    styles.revealBox,
                    {
                      backgroundColor: theme.background,
                      borderLeftColor: theme.accent,
                    },
                  ]}>
                  <Text style={[styles.bodyText, { color: theme.text }]}>
                    {selectedRole.howItWorks}
                  </Text>
                </View>
              )}

              {seatLayer === 'example' && (
                <View
                  style={[
                    styles.revealBox,
                    {
                      backgroundColor: theme.forGreenBg,
                      borderLeftColor: theme.forGreen,
                    },
                  ]}>
                  <Text style={[styles.bodyText, { color: theme.text }]}>
                    {selectedRole.example}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Accuracy Note & Reliable Sources */}
        <View
          style={[
            styles.noticeBox,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            UNA-USA ACCURACY NOTE
          </Text>
          <Text style={[styles.bodyText, { color: theme.text }]}>
            This guide follows standard UNA-USA Rules of Procedure. Exact rules
            differ between conferences, so always check your conference handbook.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => setShowSources((s) => !s)}
            style={styles.inlineLinkBtn}>
            <Text style={[styles.inlineLinkText, { color: theme.accent }]}>
              {showSources ? 'Hide sources' : 'See reliable sources'}
            </Text>
          </Pressable>

          {showSources && (
            <View
              style={[styles.sourcesList, { borderTopColor: theme.border }]}>
              {RELIABLE_SOURCES.map((src) => (
                <View key={src.name} style={styles.sourceRow}>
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

        {/* ONE Primary Action Button */}
        <View style={styles.ctaWrap}>
          <DiplomaticButton
            variant="primary"
            label="Start learning the flow →"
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
  heroBlock: {
    paddingBottom: 24,
    marginBottom: 24,
    borderBottomWidth: 1,
    gap: 16,
  },
  heroBlockWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  heroCopy: {
    flex: 1.2,
  },
  heroArt: {
    flex: 1,
    alignItems: 'flex-end',
  },
  eyebrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.7,
    marginBottom: 6,
  },
  heroHeading: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.display,
    fontWeight: '600',
    marginBottom: 8,
  },
  leadText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  sectionBlock: {
    paddingTop: 24,
    marginBottom: 24,
    borderTopWidth: 1,
    borderTopColor: 'transparent',
    gap: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 12,
  },
  sectionHeading: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.title,
    fontWeight: '600',
  },
  shortIntro: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
  },
  chainWrap: {
    gap: 6,
    marginTop: 4,
  },
  chainWrapWide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chainNode: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chainNodeWide: {
    flex: 1,
    justifyContent: 'center',
  },
  chainStepNum: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  chainNodeLabel: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  chainArrow: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.body,
    textAlign: 'center',
  },
  detailPanel: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    gap: 10,
  },
  panelTitle: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  bodyText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 23,
  },
  layerToggleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  layerBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: Radius,
    justifyContent: 'center',
  },
  layerBtnText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  revealBox: {
    borderLeftWidth: 3,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 4,
    marginTop: 4,
  },
  timelineArrows: {
    flexDirection: 'row',
    gap: 8,
  },
  navSquareBtn: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderRadius: Radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navSquareText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
  timelineTrack: {
    paddingVertical: 6,
    paddingRight: 16,
  },
  timelineItemWrap: {
    width: 264,
    marginRight: 12,
  },
  railRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  yearDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  railLine: {
    flex: 1,
    height: 2,
    marginLeft: 6,
  },
  timelineSlide: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    gap: 6,
  },
  yearLabel: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.subhead,
    fontWeight: '700',
  },
  placeLabel: {
    fontFamily: FontFamily.heading,
    fontSize: TypeScale.subhead,
    fontWeight: '600',
  },
  timelineDetail: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    lineHeight: 22,
    marginTop: 4,
  },
  inlineLinkBtn: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
  },
  inlineLinkText: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  benefitsList: {
    borderWidth: 1,
    borderRadius: Radius,
    overflow: 'hidden',
  },
  benefitRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 16,
    alignItems: 'flex-start',
  },
  benefitArtCol: {
    paddingTop: 2,
  },
  benefitCopyCol: {
    flex: 1,
    gap: 6,
  },
  roomLayout: {
    gap: 16,
  },
  roomLayoutWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  seatMap: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    gap: 12,
  },
  seatMapWide: {
    flex: 1.15,
  },
  mapTag: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  daisRow: {
    flexDirection: 'row',
    gap: 8,
  },
  seatBtn: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Radius,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seatFlex: {
    flex: 1,
  },
  seatChair: {
    flex: 1.3,
  },
  seatBtnLabel: {
    fontFamily: FontFamily.body,
    fontSize: TypeScale.body,
    fontWeight: '600',
  },
  podiumSeat: {
    alignSelf: 'center',
    minWidth: 180,
  },
  floorRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'stretch',
  },
  delegatesZone: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Radius,
    padding: 12,
    gap: 10,
    minHeight: 84,
    justifyContent: 'center',
  },
  placardMiniRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  miniPlacard: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  miniPlacardText: {
    fontFamily: FontFamily.mono,
    fontSize: TypeScale.caption,
    fontWeight: '700',
  },
  pagesSeat: {
    width: 78,
  },
  seatInspector: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    gap: 8,
  },
  seatInspectorWide: {
    flex: 1,
  },
  noticeBox: {
    borderWidth: 1,
    borderRadius: Radius,
    padding: 16,
    marginBottom: 24,
    gap: 6,
  },
  sourcesList: {
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 4,
    gap: 10,
  },
  sourceRow: {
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
