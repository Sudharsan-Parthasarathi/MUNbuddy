import { Platform } from 'react-native';

export const FontFamily = {
  heading: Platform.select({
    web: "'Newsreader', Georgia, 'Times New Roman', serif",
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }),
  body: Platform.select({
    web: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    ios: 'System',
    android: 'sans-serif',
    default: 'sans-serif',
  }),
  mono: Platform.select({
    web: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
    ios: 'Menlo',
    android: 'monospace',
    default: 'monospace',
  }),
};

// Strictly adhering to the 5-step typographic scale: 13, 15, 18, 24, 36
// Body text is never below 15.
export const TypeScale = {
  caption: 13,
  body: 15,
  subhead: 18,
  title: 24,
  display: 36,
} as const;

export const Spacing = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
} as const;

export const Radius = 6;
