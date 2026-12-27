import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AppState, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { triggerTimerAlert } from '@/utils/timerAlerts';

export type SessionMode = 'gsl' | 'mod' | 'unmod' | 'for-against' | 'custom';
export type AttendanceStatus = 'absent' | 'present' | 'present_voting';
export type VoteChoice = 'for' | 'against' | 'abstain';
export type YieldStatus =
  | null
  | { type: 'chair' }
  | { type: 'questions' }
  | { type: 'delegate'; toCode: string };

interface ResetSnapshot {
  mode: SessionMode;
  speakerRemaining: number;
  caucusRemaining: number;
  modSlotsRemaining: number;
  speakerInitial: number;
}

export interface PersistedSession {
  mode: SessionMode;
  // Speaker timer
  speakerInitial: number;
  speakerRemaining: number;
  speakerEndAt: number | null;
  // Moderated caucus total timer
  modTotalInitial: number;
  modSpeakerInitial: number;
  caucusRemaining: number;
  caucusEndAt: number | null;
  modSlotsRemaining: number;
  modTopic: string;
  // Unmod
  unmodInitial: number;
  unmodPurpose: string;
  // For / Against
  forAgainstStance: 'FOR' | 'AGAINST';
  forRemaining: number;
  againstRemaining: number;
  // Custom
  customLabel: string;
  customInitial: number;
  // Running & editable alerts
  running: boolean;
  alertsMuted: boolean;
  warningAtSec: number;
  urgentAtSec: number;
  // Yield
  yieldStatus: YieldStatus;
  // Speakers' list (ISO 2-letter codes)
  speakers: string[];
  // Roll call attendance across 195 UN countries
  attendance: Record<string, AttendanceStatus>;
  // Per-country substantive votes (present delegations only)
  countryVotes: Record<string, VoteChoice>;
  votesFor: number;
  votesAgainst: number;
  votesAbstain: number;
  voteResult: 'ADOPTED' | 'REJECTED' | null;
}

const STORAGE_KEY = 'munbuddy_live_session_v1';

const DEFAULT_SESSION: PersistedSession = {
  mode: 'gsl',
  speakerInitial: 90,
  speakerRemaining: 90,
  speakerEndAt: null,
  modTotalInitial: 600,
  modSpeakerInitial: 60,
  caucusRemaining: 600,
  caucusEndAt: null,
  modSlotsRemaining: 10,
  modTopic: 'Financing national cyber defense',
  unmodInitial: 900,
  unmodPurpose: 'Drafting Working Papers & merging blocs',
  forAgainstStance: 'FOR',
  forRemaining: 2,
  againstRemaining: 2,
  customLabel: 'Right of Reply',
  customInitial: 30,
  running: false,
  alertsMuted: false,
  warningAtSec: 15,
  urgentAtSec: 5,
  yieldStatus: null,
  speakers: ['EE', 'JP', 'KE', 'NP'],
  attendance: {
    EE: 'present_voting',
    JP: 'present_voting',
    KE: 'present',
    BR: 'present',
    DE: 'present_voting',
    FR: 'present_voting',
    IN: 'present',
    NP: 'present',
    CH: 'present',
    US: 'present_voting',
    GB: 'present_voting',
    CN: 'present_voting',
  },
  countryVotes: {},
  votesFor: 0,
  votesAgainst: 0,
  votesAbstain: 0,
  voteResult: null,
};

interface SessionContextValue {
  session: PersistedSession;
  undoAvailable: boolean;
  undoSecondsLeft: number;
  setMode: (mode: SessionMode) => void;
  toggleRunning: () => void;
  resetTimer: () => void;
  undoReset: () => void;
  addSeconds: (delta: number) => void;
  nextSpeaker: () => void;
  setAlertsMuted: (muted: boolean) => void;
  setAlertThresholds: (warningSec: number, urgentSec: number) => void;
  setDirectTime: (seconds: number) => void;
  configureGslTime: (seconds: number) => void;
  configureModCaucus: (totalSec: number, speakerSec: number, topic: string) => void;
  configureUnmod: (totalSec: number, purpose: string) => void;
  configureForAgainst: (stance: 'FOR' | 'AGAINST', forSlots: number, againstSlots: number, speechSec: number) => void;
  configureCustom: (seconds: number, label: string) => void;
  yieldToChair: () => void;
  yieldToQuestions: () => void;
  yieldToDelegate: (countryCode: string) => void;
  addSpeaker: (countryCode: string) => void;
  moveSpeaker: (index: number, delta: -1 | 1) => void;
  removeSpeaker: (index: number) => void;
  setCountryAttendance: (code: string, status: AttendanceStatus) => void;
  clearAttendance: () => void;
  setCountryVote: (code: string, choice: VoteChoice | null) => void;
  recordVoteOutcome: () => void;
  clearVotes: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<PersistedSession>(DEFAULT_SESSION);
  const sessionRef = useRef<PersistedSession>(session);
  sessionRef.current = session;
  const [undoSnapshot, setUndoSnapshot] = useState<ResetSnapshot | null>(null);
  const [undoSecondsLeft, setUndoSecondsLeft] = useState<number>(0);
  const hydratedRef = useRef(false);

  // Auto-dismiss the "Undo Reset" banner after a 5-second cooldown
  useEffect(() => {
    if (!undoSnapshot) {
      setUndoSecondsLeft(0);
      return;
    }
    setUndoSecondsLeft(5);
    const interval = setInterval(() => {
      setUndoSecondsLeft((prev) => Math.max(1, prev - 1));
    }, 1000);
    const timeout = setTimeout(() => {
      setUndoSnapshot(null);
      setUndoSecondsLeft(0);
    }, 5000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [undoSnapshot]);
  const warned15Ref = useRef(false);
  const warned5Ref = useRef(false);
  const elapsedAlertedRef = useRef(false);

  // Hydrate persisted session from AsyncStorage on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!mounted) return;
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedSession>;
          const merged: PersistedSession = { ...DEFAULT_SESSION, ...parsed };
          // Recalculate wall-clock remaining (allowing negative overtime) if it was running when app closed
          if (merged.running && merged.speakerEndAt) {
            const now = Date.now();
            const diffMs = merged.speakerEndAt - now;
            merged.speakerRemaining =
              diffMs >= 0 ? Math.ceil(diffMs / 1000) : Math.floor(diffMs / 1000);
            if (merged.mode === 'mod' && merged.caucusEndAt) {
              const cDiff = merged.caucusEndAt - now;
              merged.caucusRemaining =
                cDiff >= 0 ? Math.ceil(cDiff / 1000) : Math.floor(cDiff / 1000);
            }
          }
          setSession(merged);
        }
      } catch {
        // ignore storage errors
      } finally {
        hydratedRef.current = true;
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Auto-save whenever session changes
  useEffect(() => {
    if (!hydratedRef.current) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(session)).catch(() => {});
  }, [session]);

  // Accurate wall-clock tick (survives phone lock, backgrounding, and continues into negative overtime)
  const syncClock = useCallback(() => {
    setSession((prev) => {
      if (!prev.running || !prev.speakerEndAt) return prev;
      const now = Date.now();
      const diffMs = prev.speakerEndAt - now;
      const nextSpeakerRem =
        diffMs >= 0 ? Math.ceil(diffMs / 1000) : Math.floor(diffMs / 1000);

      let nextCaucusRem = prev.caucusRemaining;
      if (prev.mode === 'mod' && prev.caucusEndAt) {
        const cDiff = prev.caucusEndAt - now;
        nextCaucusRem =
          cDiff >= 0 ? Math.ceil(cDiff / 1000) : Math.floor(cDiff / 1000);
      }

      const warnAt = prev.warningAtSec ?? 15;
      const urgentAt = prev.urgentAtSec ?? 5;

      // Fire customizable amber warning, red urgent warning, and 0s elapsed alert once per run
      if (
        warnAt > 0 &&
        prev.speakerInitial > warnAt &&
        nextSpeakerRem <= warnAt &&
        nextSpeakerRem > urgentAt &&
        !warned15Ref.current
      ) {
        warned15Ref.current = true;
        triggerTimerAlert('warning', prev.alertsMuted);
      }
      if (
        urgentAt > 0 &&
        prev.speakerInitial > urgentAt &&
        nextSpeakerRem <= urgentAt &&
        nextSpeakerRem > 0 &&
        !warned5Ref.current
      ) {
        warned5Ref.current = true;
        triggerTimerAlert('urgent', prev.alertsMuted);
      }
      if (nextSpeakerRem <= 0 && !elapsedAlertedRef.current) {
        elapsedAlertedRef.current = true;
        triggerTimerAlert('elapsed', prev.alertsMuted);
      }

      if (
        nextSpeakerRem === prev.speakerRemaining &&
        nextCaucusRem === prev.caucusRemaining
      ) {
        return prev;
      }

      return {
        ...prev,
        speakerRemaining: nextSpeakerRem,
        caucusRemaining: nextCaucusRem,
      };
    });
  }, []);

  useEffect(() => {
    if (!session.running) return;
    const id = setInterval(syncClock, 250);
    const appSub = AppState.addEventListener('change', (state) => {
      if (state === 'active') syncClock();
    });
    const onVis = () => {
      if (typeof document !== 'undefined' && !document.hidden) syncClock();
    };
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVis);
    }
    return () => {
      clearInterval(id);
      appSub.remove();
      if (Platform.OS === 'web' && typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVis);
      }
    };
  }, [session.running, syncClock]);

  const resetAlertFlags = () => {
    warned15Ref.current = false;
    warned5Ref.current = false;
    elapsedAlertedRef.current = false;
  };

  const setMode = useCallback((mode: SessionMode) => {
    resetAlertFlags();
    setUndoSnapshot(null);
    setSession((prev) => {
      let speakerInit = prev.speakerInitial;
      if (mode === 'gsl') speakerInit = 90;
      else if (mode === 'mod') speakerInit = prev.modSpeakerInitial;
      else if (mode === 'unmod') speakerInit = prev.unmodInitial;
      else if (mode === 'for-against') speakerInit = 60;
      else if (mode === 'custom') speakerInit = prev.customInitial;

      return {
        ...prev,
        mode,
        speakerInitial: speakerInit,
        speakerRemaining: speakerInit,
        speakerEndAt: null,
        caucusRemaining:
          mode === 'mod' ? prev.modTotalInitial : prev.caucusRemaining,
        caucusEndAt: null,
        modSlotsRemaining:
          mode === 'mod'
            ? Math.max(1, Math.floor(prev.modTotalInitial / prev.modSpeakerInitial))
            : prev.modSlotsRemaining,
        running: false,
        yieldStatus: null,
      };
    });
  }, []);

  const toggleRunning = useCallback(() => {
    setSession((prev) => {
      if (prev.running) {
        return {
          ...prev,
          running: false,
          speakerEndAt: null,
          caucusEndAt: null,
        };
      }
      const startSpeakerRem = prev.speakerRemaining;
      const startCaucusRem = prev.caucusRemaining;
      const warnAt = prev.warningAtSec ?? 15;
      const urgentAt = prev.urgentAtSec ?? 5;
      if (startSpeakerRem > warnAt) warned15Ref.current = false;
      if (startSpeakerRem > urgentAt) warned5Ref.current = false;
      if (startSpeakerRem > 0) elapsedAlertedRef.current = false;

      const now = Date.now();
      return {
        ...prev,
        speakerRemaining: startSpeakerRem,
        speakerEndAt: now + startSpeakerRem * 1000,
        caucusRemaining: startCaucusRem,
        caucusEndAt:
          prev.mode === 'mod' ? now + startCaucusRem * 1000 : null,
        running: true,
      };
    });
  }, []);

  const resetTimer = useCallback(() => {
    resetAlertFlags();
    const cur = sessionRef.current;
    setUndoSnapshot({
      mode: cur.mode,
      speakerRemaining: cur.speakerRemaining,
      caucusRemaining: cur.caucusRemaining,
      modSlotsRemaining: cur.modSlotsRemaining,
      speakerInitial: cur.speakerInitial,
    });
    setSession((prev) => ({
      ...prev,
      running: false,
      speakerRemaining: prev.speakerInitial,
      speakerEndAt: null,
      caucusRemaining:
        prev.mode === 'mod' ? prev.modTotalInitial : prev.caucusRemaining,
      caucusEndAt: null,
      modSlotsRemaining:
        prev.mode === 'mod'
          ? Math.max(1, Math.floor(prev.modTotalInitial / prev.modSpeakerInitial))
          : prev.modSlotsRemaining,
      yieldStatus: null,
    }));
  }, []);

  const undoReset = useCallback(() => {
    if (!undoSnapshot) return;
    setSession((prev) => ({
      ...prev,
      mode: undoSnapshot.mode,
      speakerInitial: undoSnapshot.speakerInitial,
      speakerRemaining: undoSnapshot.speakerRemaining,
      caucusRemaining: undoSnapshot.caucusRemaining,
      modSlotsRemaining: undoSnapshot.modSlotsRemaining,
      running: false,
      speakerEndAt: null,
      caucusEndAt: null,
    }));
    setUndoSnapshot(null);
  }, [undoSnapshot]);

  const addSeconds = useCallback((delta: number) => {
    setSession((prev) => {
      const nextRem = Math.max(5, prev.speakerRemaining + delta);
      const nextInit = Math.max(prev.speakerInitial, nextRem);
      const now = Date.now();
      if (nextRem > 15) warned15Ref.current = false;
      if (nextRem > 5) warned5Ref.current = false;
      elapsedAlertedRef.current = false;
      return {
        ...prev,
        speakerInitial: nextInit,
        speakerRemaining: nextRem,
        speakerEndAt: prev.running ? now + nextRem * 1000 : null,
      };
    });
  }, []);

  const nextSpeaker = useCallback(() => {
    resetAlertFlags();
    setSession((prev) => {
      const nextSpeakers = prev.speakers.length > 0 ? prev.speakers.slice(1) : [];
      if (prev.mode === 'mod') {
        const nextSlots = Math.max(0, prev.modSlotsRemaining - 1);
        const nextSpeakerRem = Math.min(prev.modSpeakerInitial, prev.caucusRemaining);
        return {
          ...prev,
          speakers: nextSpeakers,
          speakerInitial: prev.modSpeakerInitial,
          speakerRemaining: nextSpeakerRem,
          speakerEndAt: null,
          caucusEndAt: null,
          modSlotsRemaining: nextSlots,
          running: false,
          yieldStatus: null,
        };
      }
      if (prev.mode === 'for-against') {
        const decFor = prev.forAgainstStance === 'FOR' ? Math.max(0, prev.forRemaining - 1) : prev.forRemaining;
        const decAgainst = prev.forAgainstStance === 'AGAINST' ? Math.max(0, prev.againstRemaining - 1) : prev.againstRemaining;
        const nextStance: 'FOR' | 'AGAINST' =
          prev.forAgainstStance === 'FOR' && decAgainst > 0
            ? 'AGAINST'
            : prev.forAgainstStance === 'AGAINST' && decFor > 0
              ? 'FOR'
              : decFor > 0
                ? 'FOR'
                : 'AGAINST';
        return {
          ...prev,
          speakers: nextSpeakers,
          forRemaining: decFor,
          againstRemaining: decAgainst,
          forAgainstStance: nextStance,
          speakerRemaining: prev.speakerInitial,
          speakerEndAt: null,
          running: false,
          yieldStatus: null,
        };
      }
      return {
        ...prev,
        speakers: nextSpeakers,
        speakerRemaining: prev.speakerInitial,
        speakerEndAt: null,
        running: false,
        yieldStatus: null,
      };
    });
  }, []);

  const setAlertsMuted = useCallback((muted: boolean) => {
    setSession((prev) => ({ ...prev, alertsMuted: muted }));
  }, []);

  const setAlertThresholds = useCallback(
    (warningSec: number, urgentSec: number) => {
      const safeUrgent = Math.max(0, urgentSec);
      const safeWarning = Math.max(safeUrgent, warningSec);
      setSession((prev) => ({
        ...prev,
        warningAtSec: safeWarning,
        urgentAtSec: safeUrgent,
      }));
    },
    []
  );

  const setDirectTime = useCallback((seconds: number) => {
    resetAlertFlags();
    const safe = Math.max(5, seconds);
    setSession((prev) => ({
      ...prev,
      speakerInitial: safe,
      speakerRemaining: safe,
      speakerEndAt: null,
      running: false,
      yieldStatus: null,
    }));
  }, []);

  const configureGslTime = useCallback((seconds: number) => {
    resetAlertFlags();
    const safe = Math.max(15, seconds);
    setSession((prev) => ({
      ...prev,
      mode: 'gsl',
      speakerInitial: safe,
      speakerRemaining: safe,
      speakerEndAt: null,
      running: false,
      yieldStatus: null,
    }));
  }, []);

  const configureModCaucus = useCallback(
    (totalSec: number, speakerSec: number, topic: string) => {
      resetAlertFlags();
      const safeSpeaker = Math.max(15, speakerSec);
      const safeTotal = Math.max(safeSpeaker, totalSec);
      setSession((prev) => ({
        ...prev,
        mode: 'mod',
        modTotalInitial: safeTotal,
        modSpeakerInitial: safeSpeaker,
        speakerInitial: safeSpeaker,
        speakerRemaining: safeSpeaker,
        caucusRemaining: safeTotal,
        modSlotsRemaining: Math.max(1, Math.floor(safeTotal / safeSpeaker)),
        modTopic: topic,
        speakerEndAt: null,
        caucusEndAt: null,
        running: false,
        yieldStatus: null,
      }));
    },
    []
  );

  const configureUnmod = useCallback((totalSec: number, purpose: string) => {
    resetAlertFlags();
    const safe = Math.max(60, totalSec);
    setSession((prev) => ({
      ...prev,
      mode: 'unmod',
      unmodInitial: safe,
      unmodPurpose: purpose,
      speakerInitial: safe,
      speakerRemaining: safe,
      speakerEndAt: null,
      running: false,
      yieldStatus: null,
    }));
  }, []);

  const configureForAgainst = useCallback(
    (
      stance: 'FOR' | 'AGAINST',
      forSlots: number,
      againstSlots: number,
      speechSec: number
    ) => {
      resetAlertFlags();
      const safe = Math.max(15, speechSec);
      setSession((prev) => ({
        ...prev,
        mode: 'for-against',
        forAgainstStance: stance,
        forRemaining: Math.max(0, forSlots),
        againstRemaining: Math.max(0, againstSlots),
        speakerInitial: safe,
        speakerRemaining: safe,
        speakerEndAt: null,
        running: false,
        yieldStatus: null,
      }));
    },
    []
  );

  const configureCustom = useCallback((seconds: number, label: string) => {
    resetAlertFlags();
    const safe = Math.max(10, seconds);
    setSession((prev) => ({
      ...prev,
      mode: 'custom',
      customLabel: label || 'Custom Timer',
      customInitial: safe,
      speakerInitial: safe,
      speakerRemaining: safe,
      speakerEndAt: null,
      running: false,
      yieldStatus: null,
    }));
  }, []);

  const yieldToChair = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      running: false,
      speakerEndAt: null,
      yieldStatus: { type: 'chair' },
    }));
  }, []);

  const yieldToQuestions = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      running: false,
      speakerEndAt: null,
      yieldStatus: { type: 'questions' },
    }));
  }, []);

  const yieldToDelegate = useCallback((countryCode: string) => {
    setSession((prev) => {
      const updated =
        prev.speakers.length > 0
          ? [countryCode, ...prev.speakers.slice(1)]
          : [countryCode];
      return {
        ...prev,
        speakers: updated,
        running: false,
        speakerEndAt: null,
        yieldStatus: { type: 'delegate', toCode: countryCode },
      };
    });
  }, []);

  const addSpeaker = useCallback((countryCode: string) => {
    setSession((prev) => {
      const att = prev.attendance[countryCode] ?? 'absent';
      if (att === 'absent') return prev;
      if (prev.speakers.includes(countryCode)) return prev;
      return { ...prev, speakers: [...prev.speakers, countryCode] };
    });
  }, []);

  const moveSpeaker = useCallback((index: number, delta: -1 | 1) => {
    setSession((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.speakers.length) return prev;
      const copy = [...prev.speakers];
      const temp = copy[index];
      copy[index] = copy[target];
      copy[target] = temp;
      return { ...prev, speakers: copy };
    });
  }, []);

  const removeSpeaker = useCallback((index: number) => {
    setSession((prev) => ({
      ...prev,
      speakers: prev.speakers.filter((_, i) => i !== index),
    }));
  }, []);

  const tallyVotes = (votes: Record<string, VoteChoice>) => {
    let f = 0;
    let a = 0;
    let ab = 0;
    for (const v of Object.values(votes)) {
      if (v === 'for') f++;
      else if (v === 'against') a++;
      else if (v === 'abstain') ab++;
    }
    return { votesFor: f, votesAgainst: a, votesAbstain: ab };
  };

  const setCountryAttendance = useCallback(
    (code: string, status: AttendanceStatus) => {
      setSession((prev) => {
        const nextAttendance = { ...prev.attendance, [code]: status };
        let nextSpeakers = prev.speakers;
        const nextCountryVotes = { ...(prev.countryVotes ?? {}) };

        if (status === 'absent') {
          nextSpeakers = prev.speakers.filter((c) => c !== code);
          delete nextCountryVotes[code];
        } else if (
          status === 'present_voting' &&
          nextCountryVotes[code] === 'abstain'
        ) {
          delete nextCountryVotes[code];
        }

        return {
          ...prev,
          attendance: nextAttendance,
          speakers: nextSpeakers,
          countryVotes: nextCountryVotes,
          ...tallyVotes(nextCountryVotes),
          voteResult: null,
        };
      });
    },
    []
  );

  const clearAttendance = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      attendance: {},
      speakers: [],
      countryVotes: {},
      votesFor: 0,
      votesAgainst: 0,
      votesAbstain: 0,
      voteResult: null,
    }));
  }, []);

  const setCountryVote = useCallback(
    (code: string, choice: VoteChoice | null) => {
      setSession((prev) => {
        const att = prev.attendance[code] ?? 'absent';
        if (att === 'absent') return prev;
        if (att === 'present_voting' && choice === 'abstain') return prev;

        const nextVotes = { ...(prev.countryVotes ?? {}) };
        if (choice === null || nextVotes[code] === choice) {
          delete nextVotes[code];
        } else {
          nextVotes[code] = choice;
        }
        return {
          ...prev,
          countryVotes: nextVotes,
          ...tallyVotes(nextVotes),
          voteResult: null,
        };
      });
    },
    []
  );

  const recordVoteOutcome = useCallback(() => {
    setSession((prev) => {
      if (prev.votesFor + prev.votesAgainst === 0) return prev;
      return {
        ...prev,
        voteResult: prev.votesFor > prev.votesAgainst ? 'ADOPTED' : 'REJECTED',
      };
    });
  }, []);

  const clearVotes = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      countryVotes: {},
      votesFor: 0,
      votesAgainst: 0,
      votesAbstain: 0,
      voteResult: null,
    }));
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      session,
      undoAvailable: undoSnapshot !== null,
      undoSecondsLeft,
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
    }),
    [
      session,
      undoSnapshot,
      undoSecondsLeft,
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
    ]
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used within SessionProvider');
  }
  return ctx;
}
