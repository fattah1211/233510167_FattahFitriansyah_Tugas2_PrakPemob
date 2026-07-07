import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from '../constants/theme';

interface PremiumHeaderProps {
  title: string;
  subtitle?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
}

export default function PremiumHeader({
  title,
  subtitle,
  iconName = 'school'
}: PremiumHeaderProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <View style={styles.leftContent}>
        <View style={styles.logoOuter}>
          <View style={styles.logoBadge}>
            <Ionicons name={iconName} size={16} color={Colors.primary} />
          </View>
        </View>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>
            {subtitle || 'Sistem Informasi Akademik'}
          </Text>
        </View>
      </View>
      <View style={styles.rightContent}>
        <View style={styles.avatarOutline}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>FF</Text>
          </View>
          <View style={styles.onlineStatusDot} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(99, 102, 241, 0.06)',
    ...Shadow.header,
  } as ViewStyle,
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md - 2,
  } as ViewStyle,
  logoOuter: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: 'rgba(99, 102, 241, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.08)',
  } as ViewStyle,
  logoBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(99, 102, 241, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.15)',
  } as ViewStyle,
  titleContainer: {
    justifyContent: 'center',
  } as ViewStyle,
  title: {
    fontSize: FontSize.md + 2,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    letterSpacing: 0.1,
  } as TextStyle,
  subtitle: {
    fontSize: 9.5,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.textSecondary,
    marginTop: 1,
    letterSpacing: 0.2,
  } as TextStyle,
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  avatarOutline: {
    width: 38,
    height: 38,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: 'rgba(99, 102, 241, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: Colors.white,
  } as ViewStyle,
  avatarContainer: {
    width: 30,
    height: 30,
    borderRadius: BorderRadius.full,
    backgroundColor: '#1E1B4B',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  avatarText: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_700Bold',
    color: Colors.white,
    letterSpacing: 0.5,
  } as TextStyle,
  onlineStatusDot: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: Colors.white,
  } as ViewStyle,
});

