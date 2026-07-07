import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { JadwalItem as JadwalItemType } from '../types';
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from '../constants/theme';
import BouncyTouchable from './BouncyTouchable';

interface JadwalItemProps {
  item: JadwalItemType;
}

export default function JadwalItemCard({ item }: JadwalItemProps): React.JSX.Element {
  const accentColor = Colors.primary;
  const lightAccentColor = Colors.primaryLight;

  return (
    <BouncyTouchable style={styles.card}>
      <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

      {/* Jam */}
      <View style={styles.timeBlock}>
        <Text style={styles.jamMulai}>{item.jamMulai}</Text>
        <Ionicons name="arrow-down-outline" size={10} color={Colors.textSecondary} style={styles.arrowIcon} />
        <Text style={styles.jamSelesai}>{item.jamSelesai}</Text>
      </View>
      <View style={styles.verticalDivider} />
      <View style={styles.info}>
        <Text style={styles.namaMatkul} numberOfLines={2}>
          {item.namaMatkul}
        </Text>
        <View style={styles.ruanganBadge}>
          <Ionicons
            name="location"
            size={11}
            color={accentColor}
            style={styles.ruanganIcon}
          />
          <Text style={[styles.ruangan, { color: Colors.textSecondary }]} numberOfLines={1}>
            {item.ruangan}
          </Text>
        </View>
      </View>
      <View style={[styles.durationChip, { backgroundColor: lightAccentColor, borderColor: accentColor + '30' }]}>
        <Ionicons name="time-outline" size={11} color={accentColor} />
        <Text style={[styles.durationText, { color: accentColor }]}>
          {getDurationLabel(item.jamMulai, item.jamSelesai)}
        </Text>
      </View>
    </BouncyTouchable>
  );
}

function getDurationLabel(start: string, end: string): string {
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  const totalMin = (eh * 60 + em) - (sh * 60 + sm);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h > 0 && m > 0) return `${h}j ${m}m`;
  if (h > 0) return `${h} jam`;
  return `${m} min`;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
    ...Shadow.card,
  } as ViewStyle,
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
  } as ViewStyle,
  timeBlock: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    minWidth: 70,
  } as ViewStyle,
  jamMulai: {
    fontSize: FontSize.sm,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    letterSpacing: 0.3,
  } as TextStyle,
  arrowIcon: {
    marginVertical: 2,
    opacity: 0.6,
  },
  jamSelesai: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_500Medium',
    color: Colors.textSecondary,
    letterSpacing: 0.3,
  } as TextStyle,
  verticalDivider: {
    width: 1,
    height: '60%',
    backgroundColor: Colors.border,
  } as ViewStyle,
  info: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  } as ViewStyle,
  namaMatkul: {
    fontSize: FontSize.md - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    marginBottom: 6,
    lineHeight: 18,
  } as TextStyle,
  ruanganBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Colors.background,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  } as ViewStyle,
  ruanganIcon: {
    marginRight: 4,
  },
  ruangan: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_500Medium',
    flex: 1,
  } as TextStyle,
  durationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: Spacing.md,
    gap: 3,
    borderWidth: 1,
  } as ViewStyle,
  durationText: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_700Bold',
  } as TextStyle,
});