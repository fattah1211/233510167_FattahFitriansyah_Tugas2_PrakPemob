import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Pertemuan } from '../types';
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from '../constants/theme';
import BouncyTouchable from './BouncyTouchable';

interface PertemuanItemProps {
  item: Pertemuan;
}

export default function PertemuanItem({ item }: PertemuanItemProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <View style={styles.badgeWrapper}>
        <View style={styles.connector} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.pertemuanKe}</Text>
        </View>
      </View>
      <BouncyTouchable style={styles.content}>
        <View style={styles.cardHeader}>
          <Text style={styles.namaMatkul} numberOfLines={1}>
            {item.namaMatkul}
          </Text>
          <View style={styles.sessionPill}>
            <Text style={styles.sessionPillText}>Pertemuan {item.pertemuanKe}</Text>
          </View>
        </View>

        <Text style={styles.topik} numberOfLines={2}>
          {item.topik}
        </Text>

        <View style={styles.footerRow}>
          <View style={styles.dateRow}>
            <Ionicons
              name="calendar-clear-outline"
              size={12}
              color={Colors.textSecondary}
              style={styles.dateIcon}
            />
            <Text style={styles.tanggal}>{item.tanggal}</Text>
          </View>
          <View style={styles.statusPill}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Terjadwal</Text>
          </View>
        </View>
      </BouncyTouchable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md - 2,
    backgroundColor: Colors.background,
  } as ViewStyle,
  badgeWrapper: {
    alignItems: 'center',
    marginRight: Spacing.md - 2,
    width: 28,
    position: 'relative',
  } as ViewStyle,
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(99, 102, 241, 0.22)',
    ...Shadow.card,
  } as ViewStyle,
  badgeText: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_700Bold',
    color: Colors.white,
  } as TextStyle,
  connector: {
    position: 'absolute',
    top: 28,
    bottom: -20,
    width: 2,
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    zIndex: -1,
  } as ViewStyle,
  content: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.9)',
    ...Shadow.card,
  } as ViewStyle,
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md - 2,
  } as ViewStyle,
  namaMatkul: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  } as TextStyle,
  sessionPill: {
    backgroundColor: 'rgba(15, 23, 42, 0.05)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  } as ViewStyle,
  sessionPillText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.textSecondary,
  } as TextStyle,
  topik: {
    fontSize: FontSize.md,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    lineHeight: 22,
    marginBottom: Spacing.md,
  } as TextStyle,
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingTop: Spacing.md - 2,
  } as ViewStyle,
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  dateIcon: {
    marginRight: 4,
  },
  tanggal: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_500Medium',
    color: Colors.textSecondary,
  } as TextStyle,
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    gap: 4,
  } as ViewStyle,
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  } as ViewStyle,
  statusText: {
    fontSize: FontSize.xs - 2,
    fontFamily: 'Inter_700Bold',
    color: Colors.success,
  } as TextStyle,
});

