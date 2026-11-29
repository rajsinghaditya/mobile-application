// src/theme/colors.ts
// Color palette for Trip Journal — supports light & dark mode

export const palette = {
  // Brand
  primary: '#1A73E8',
  primaryDark: '#1557B0',
  primaryLight: '#4A90E2',
  accent: '#FF6B35',
  accentLight: '#FF8C5A',

  // Semantic
  success: '#34A853',
  warning: '#FBBC05',
  error: '#EA4335',
  info: '#4285F4',

  // Neutrals
  white: '#FFFFFF',
  gray50: '#F8F9FA',
  gray100: '#F1F3F4',
  gray200: '#E8EAED',
  gray300: '#DADCE0',
  gray400: '#BDC1C6',
  gray500: '#9AA0A6',
  gray600: '#80868B',
  gray700: '#5F6368',
  gray800: '#3C4043',
  gray900: '#202124',
  black: '#000000',

  // Mood colors
  moodAmazing: '#34A853',
  moodGood: '#4285F4',
  moodNeutral: '#FBBC05',
  moodChallenging: '#FF6B35',
  moodRough: '#EA4335',
} as const;

export const lightColors = {
  background: palette.gray50,
  surface: palette.white,
  surfaceElevated: palette.white,
  primary: palette.primary,
  primaryDark: palette.primaryDark,
  accent: palette.accent,
  text: palette.gray900,
  textSecondary: palette.gray700,
  textTertiary: palette.gray500,
  border: palette.gray200,
  borderFocus: palette.primary,
  divider: palette.gray100,
  icon: palette.gray700,
  iconActive: palette.primary,
  tabBar: palette.white,
  tabBarBorder: palette.gray200,
  headerBackground: palette.white,
  headerText: palette.gray900,
  card: palette.white,
  cardBorder: palette.gray200,
  placeholder: palette.gray500,
  success: palette.success,
  warning: palette.warning,
  error: palette.error,
  overlay: 'rgba(0,0,0,0.5)',
  skeleton: palette.gray200,
} as const;

export const darkColors = {
  background: '#121212',
  surface: '#1E1E1E',
  surfaceElevated: '#2A2A2A',
  primary: palette.primaryLight,
  primaryDark: palette.primary,
  accent: palette.accentLight,
  text: '#E8EAED',
  textSecondary: '#9AA0A6',
  textTertiary: '#5F6368',
  border: '#3C4043',
  borderFocus: palette.primaryLight,
  divider: '#2A2A2A',
  icon: '#9AA0A6',
  iconActive: palette.primaryLight,
  tabBar: '#1E1E1E',
  tabBarBorder: '#3C4043',
  headerBackground: '#1E1E1E',
  headerText: '#E8EAED',
  card: '#1E1E1E',
  cardBorder: '#3C4043',
  placeholder: '#5F6368',
  success: '#81C995',
  warning: '#FDD663',
  error: '#F28B82',
  overlay: 'rgba(0,0,0,0.7)',
  skeleton: '#3C4043',
} as const;

export type AppColors = typeof lightColors | typeof darkColors;
