import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Platform, useColorScheme as useSystemColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemePreference = 'system' | 'light' | 'dark';

export interface ConferenceKitData {
  country: string;
  committee: string;
  topic: string;
  rollCallStatus: 'Present' | 'Present and Voting';
  pinnedMotions: string[];
  pinnedClauses: string[];
}

const DEFAULT_KIT: ConferenceKitData = {
  country: '',
  committee: '',
  topic: '',
  rollCallStatus: 'Present',
  pinnedMotions: ['motion-mod-caucus', 'motion-unmod-caucus'],
  pinnedClauses: ['Preambulatory::Recognizing', 'Operative::Urges'],
};

interface AppPreferencesContextValue {
  themePreference: ThemePreference;
  resolvedScheme: 'light' | 'dark';
  toggleTheme: () => void;
  setThemePreference: (pref: ThemePreference) => void;
  kit: ConferenceKitData;
  updateKitProfile: (
    patch: Partial<
      Pick<
        ConferenceKitData,
        'country' | 'committee' | 'topic' | 'rollCallStatus'
      >
    >
  ) => void;
  togglePinnedMotion: (motionId: string) => void;
  togglePinnedClause: (clauseKey: string) => void;
  isMotionPinned: (motionId: string) => boolean;
  isClausePinned: (clauseKey: string) => boolean;
}

const STORAGE_THEME_KEY = 'munbuddy_theme_v1';
const STORAGE_KIT_KEY = 'munbuddy_kit_v1';

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(
  null
);

async function readStorage(key: string): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(key);
  } catch {
    return null;
  }
}

async function writeStorage(key: string, value: string): Promise<void> {
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

export function AppPreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const systemScheme = useSystemColorScheme() ?? 'light';
  const [themePreference, setThemePrefState] =
    useState<ThemePreference>('system');
  const [kit, setKit] = useState<ConferenceKitData>(DEFAULT_KIT);

  useEffect(() => {
    let active = true;
    (async () => {
      const [savedTheme, savedKit] = await Promise.all([
        readStorage(STORAGE_THEME_KEY),
        readStorage(STORAGE_KIT_KEY),
      ]);
      if (!active) return;

      if (
        savedTheme === 'light' ||
        savedTheme === 'dark' ||
        savedTheme === 'system'
      ) {
        setThemePrefState(savedTheme);
      }

      if (savedKit) {
        try {
          const parsed = JSON.parse(savedKit) as Partial<ConferenceKitData>;
          setKit((prev) => ({
            ...prev,
            ...parsed,
            pinnedMotions: Array.isArray(parsed.pinnedMotions)
              ? parsed.pinnedMotions
              : prev.pinnedMotions,
            pinnedClauses: Array.isArray(parsed.pinnedClauses)
              ? parsed.pinnedClauses
              : prev.pinnedClauses,
          }));
        } catch {
          // ignore malformed saved kit
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const resolvedScheme: 'light' | 'dark' =
    themePreference === 'system'
      ? systemScheme === 'dark'
        ? 'dark'
        : 'light'
      : themePreference;

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.body.style.backgroundColor =
        resolvedScheme === 'dark' ? '#0F1419' : '#F4F5F3';
    }
  }, [resolvedScheme]);

  const setThemePreference = useCallback((pref: ThemePreference) => {
    setThemePrefState(pref);
    void writeStorage(STORAGE_THEME_KEY, pref);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemePreference = resolvedScheme === 'dark' ? 'light' : 'dark';
    setThemePrefState(next);
    void writeStorage(STORAGE_THEME_KEY, next);
  }, [resolvedScheme]);

  const persistKit = useCallback(
    (updater: (prev: ConferenceKitData) => ConferenceKitData) => {
      setKit((prev) => {
        const next = updater(prev);
        void writeStorage(STORAGE_KIT_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const updateKitProfile = useCallback(
    (
      patch: Partial<
        Pick<
          ConferenceKitData,
          'country' | 'committee' | 'topic' | 'rollCallStatus'
        >
      >
    ) => {
      persistKit((prev) => ({ ...prev, ...patch }));
    },
    [persistKit]
  );

  const togglePinnedMotion = useCallback(
    (motionId: string) => {
      persistKit((prev) => {
        const exists = prev.pinnedMotions.includes(motionId);
        return {
          ...prev,
          pinnedMotions: exists
            ? prev.pinnedMotions.filter((id) => id !== motionId)
            : [...prev.pinnedMotions, motionId],
        };
      });
    },
    [persistKit]
  );

  const togglePinnedClause = useCallback(
    (clauseKey: string) => {
      persistKit((prev) => {
        const exists = prev.pinnedClauses.includes(clauseKey);
        return {
          ...prev,
          pinnedClauses: exists
            ? prev.pinnedClauses.filter((k) => k !== clauseKey)
            : [...prev.pinnedClauses, clauseKey],
        };
      });
    },
    [persistKit]
  );

  const isMotionPinned = useCallback(
    (motionId: string) => kit.pinnedMotions.includes(motionId),
    [kit.pinnedMotions]
  );

  const isClausePinned = useCallback(
    (clauseKey: string) => kit.pinnedClauses.includes(clauseKey),
    [kit.pinnedClauses]
  );

  const value = useMemo<AppPreferencesContextValue>(
    () => ({
      themePreference,
      resolvedScheme,
      toggleTheme,
      setThemePreference,
      kit,
      updateKitProfile,
      togglePinnedMotion,
      togglePinnedClause,
      isMotionPinned,
      isClausePinned,
    }),
    [
      themePreference,
      resolvedScheme,
      toggleTheme,
      setThemePreference,
      kit,
      updateKitProfile,
      togglePinnedMotion,
      togglePinnedClause,
      isMotionPinned,
      isClausePinned,
    ]
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error(
      'useAppPreferences must be used within AppPreferencesProvider'
    );
  }
  return ctx;
}

export function useOptionalColorScheme(): 'light' | 'dark' | null {
  const ctx = useContext(AppPreferencesContext);
  return ctx ? ctx.resolvedScheme : null;
}
