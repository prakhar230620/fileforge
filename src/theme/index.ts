import { Platform } from 'react-native';

export const Theme = {
  colors: {
    // Backgrounds (Clean Premium Light Theme - FileForge Inspired)
    background: '#F8FAFC', // Slate 50 (soft off-white)
    surface: '#FFFFFF',    // Pure White for Cards
    card: '#FFFFFF',
    cardBorder: '#E2E8F0', // Slate 200 (clean light gray borders)
    overlay: 'rgba(15, 23, 42, 0.45)', // Soft semi-transparent slate-dark overlay for modals

    // Brand (FileForge Signature Crimson & Charcoal)
    primary: '#E03E3E',    // FileForge Signature Crimson
    primaryLight: '#EF4444',
    primaryDark: '#B91C1C',
    secondary: '#1E293B',  // Slate 800 (Charcoal)
    accent: '#E03E3E',
    accentDark: '#B91C1C',

    // Semantic
    success: '#10B981',
    successLight: 'rgba(16,185,129,0.08)',
    warning: '#F59E0B',
    warningLight: 'rgba(245,158,11,0.08)',
    error: '#EF4444',
    errorLight: 'rgba(239,68,68,0.08)',
    info: '#3B82F6',
    infoLight: 'rgba(59,130,246,0.08)',

    // Text (Slate scale for high-end readability on light backgrounds)
    textPrimary: '#0F172A',   // Slate 900 (Dark Slate)
    textSecondary: '#475569', // Slate 600 (Slate Gray)
    textMuted: '#94A3B8',     // Slate 400 (Muted Gray)
    textInverse: '#FAFAFA',   // Zinc 50 (Light text for primary buttons)

    // Format categories (Subtle, professional themed slate shades)
    image: '#3B82F6',
    imageLight: 'rgba(59,130,246,0.08)',
    document: '#EF4444',
    documentLight: 'rgba(239,68,68,0.08)',
    audio: '#F97316',
    audioLight: 'rgba(249,115,22,0.08)',
    video: '#10B981',
    videoLight: 'rgba(16,185,129,0.08)',
    archive: '#F59E0B',
    archiveLight: 'rgba(245,158,11,0.08)',
    ebook: '#EC4899',
    ebookLight: 'rgba(236,72,153,0.08)',
    data: '#3B82F6',
    dataLight: 'rgba(59,130,246,0.08)',
    font: '#8B5CF6',
    fontLight: 'rgba(139,92,246,0.08)',

    // Borders & dividers
    border: '#E2E8F0',        // Slate 200
    borderFocus: '#94A3B8',   // Slate 400
    divider: '#E2E8F0',       // Slate 200

    // Gradients (start/end - beautiful professional light-adapted gradients)
    gradients: {
      primary: ['#E03E3E', '#C2410C'] as [string, string],
      accent: ['#E03E3E', '#EF4444'] as [string, string],
      success: ['#10B981', '#059669'] as [string, string],
      warning: ['#F59E0B', '#D97706'] as [string, string],
      error: ['#EF4444', '#DC2626'] as [string, string],
      purple: ['#8B5CF6', '#7C3AED'] as [string, string],
      cyan: ['#06B6D4', '#0891B2'] as [string, string],
      orange: ['#F97316', '#EA580C'] as [string, string],
      green: ['#10B981', '#059669'] as [string, string],
      amber: ['#F59E0B', '#D97706'] as [string, string],
      pink: ['#EC4899', '#DB2777'] as [string, string],
      blue: ['#3B82F6', '#2563EB'] as [string, string],
      violet: ['#8B5CF6', '#7C3AED'] as [string, string],
      dark: ['#1E293B', '#0F172A'] as [string, string],
    },
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    '2xl': 32,
    '3xl': 48,
    '4xl': 64,
  },

  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    full: 9999,
  },

  typography: {
    fontFamily: {
      regular: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
      medium: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' }),
      semiBold: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' }),
      bold: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
    },
    fontWeight: {
      regular: '400' as const,
      medium: '500' as const,
      semiBold: '600' as const,
      bold: '700' as const,
      extraBold: '800' as const,
    },
    fontSize: {
      xs: 10,
      sm: 12,
      base: 14,
      md: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 28,
      '4xl': 32,
      '5xl': 40,
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
    letterSpacing: {
      tight: -0.5,
      normal: 0,
      wide: 0.5,
      wider: 1,
      widest: 2,
    },
  },

  shadows: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    lg: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 20,
      elevation: 6,
    },
    xl: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.15,
      shadowRadius: 30,
      elevation: 10,
    },
    primary: {
      shadowColor: '#E03E3E',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 4,
    },
    accent: {
      shadowColor: '#E03E3E',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 4,
    },
    success: {
      shadowColor: '#10B981',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
    error: {
      shadowColor: '#EF4444',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
  },

  animation: {
    duration: {
      fast: 150,
      normal: 250,
      slow: 400,
      verySlow: 600,
    },
    spring: {
      gentle: { damping: 20, stiffness: 150 },
      bouncy: { damping: 12, stiffness: 200 },
      snappy: { damping: 25, stiffness: 300 },
    },
  },
} as const;

export type ThemeColors = typeof Theme.colors;
export type ThemeSpacing = typeof Theme.spacing;
export type ThemeBorderRadius = typeof Theme.borderRadius;
export type ThemeTypography = typeof Theme.typography;
export type ThemeShadows = typeof Theme.shadows;

export default Theme;
