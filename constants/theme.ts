import { Platform } from 'react-native';

export const Colors = {
  primary: '#6366F1', 
  primaryLight: '#EEF2FF',
  primaryDark: '#4338CA',
  accent: '#F59E0B',
  accentLight: '#FEF3C7',
  background: '#F8FAFC',
  cardBackground: '#FFFFFF',
  textPrimary: '#0F172A', 
  textSecondary: '#64748B', 
  border: '#E2E8F0', 
  borderLight: '#F1F5F9', 
  success: '#10B981',
  successLight: '#D1FAE5',
  white: '#FFFFFF',
  tabBarBg: '#FFFFFF',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 9999,
} as const;

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 22,
  xxxl: 28,
} as const;

export const Shadow = {
  card: Platform.select({
    web: {
      boxShadow: '0px 6px 16px rgba(99, 102, 241, 0.06)',
    },
    default: {
      elevation: 4,
      shadowColor: '#6366F1',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
    },
  }),
  header: Platform.select({
    web: {
      boxShadow: '0px 4px 10px rgba(15, 23, 42, 0.05)',
    },
    default: {
      elevation: 4,
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
    },
  }),
  floatingTab: Platform.select({
    web: {
      boxShadow: '0px 8px 20px rgba(15, 23, 42, 0.12)',
    },
    default: {
      elevation: 10,
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 20,
    },
  }),
};

