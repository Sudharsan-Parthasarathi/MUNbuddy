import { useColorScheme as useColorSchemeCore } from 'react-native';
import { useOptionalColorScheme } from '@/context/AppPreferencesContext';

export function useColorScheme(): 'light' | 'dark' {
  const override = useOptionalColorScheme();
  const system = useColorSchemeCore();
  if (override) return override;
  return system === 'dark' ? 'dark' : 'light';
}
