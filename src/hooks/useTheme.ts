// src/hooks/useTheme.ts
// Hook to access the current theme based on dark mode setting

import { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { lightColors, darkColors, AppColors } from '@/theme/colors';
import { typography, textStyles } from '@/theme/typography';
import { spacing, radius, shadows, layout } from '@/theme/spacing';
import { useTripStore } from '@/store/tripStore';

export interface Theme {
  colors: AppColors;
  typography: typeof typography;
  textStyles: typeof textStyles;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows;
  layout: typeof layout;
  isDark: boolean;
}

export function useTheme(): Theme {
  const { settings } = useTripStore();
  const systemScheme = useColorScheme();

  // User's explicit setting overrides system
  const isDark = settings.darkMode ?? systemScheme === 'dark';

  const colors = useMemo(
    () => (isDark ? darkColors : lightColors),
    [isDark]
  );

  return {
    colors,
    typography,
    textStyles,
    spacing,
    radius,
    shadows,
    layout,
    isDark,
  };
}
