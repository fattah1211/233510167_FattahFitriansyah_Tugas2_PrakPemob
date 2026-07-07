import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MataKuliah } from '../types';
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from '../constants/theme';
import BouncyTouchable from './BouncyTouchable';

interface MataKuliahCardProps {
  item: MataKuliah;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

export default function MataKuliahCard({ item }: MataKuliahCardProps): React.JSX.Element {
  const iconColor = Colors.primary;
  const bgColor = Colors.primaryLight;
  const borderColor = 'rgba(99, 102, 241, 0.2)';

  return (
    <BouncyTouchable style={styles.card}>
      <View style={[styles.initialsCircle, { backgroundColor: bgColor, borderColor: borderColor }]}>
        <Text style={[styles.initialsText, { color: iconColor }]}>
          {getInitials(item.namaMatkul)}
        </Text>
      </View>

      {/* Info Matkul */}
      <View style={styles.info}>
        <View style={styles.kodeBadge}>
          <Text style={styles.kodeMatkul}>{item.kodeMatkul}</Text>
        </View>
        <Text style={styles.namaMatkul} numberOfLines={1}>
          {item.namaMatkul}
        </Text>
        <View style={styles.dosenRow}>
          <Ionicons
            name="person-circle-outline"
            size={14}
            color={Colors.textSecondary}
            style={styles.dosenIcon}
          />
          <Text style={styles.dosenText} numberOfLines={1}>
            {item.dosen}
          </Text>
        </View>
      </View>

      {/* Badge SKS */}
      <View style={styles.sksBadge}>
        <Text style={styles.sksNumber}>{item.sks}</Text>
        <Text style={styles.sksLabel}>SKS</Text>
      </View>
    </BouncyTouchable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
    ...Shadow.card,
  } as ViewStyle,
  initialsCircle: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    borderWidth: 1.5,
    flexShrink: 0,
  } as ViewStyle,
  initialsText: {
    fontSize: FontSize.lg,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.5,
  } as TextStyle,
  info: {
    flex: 1,
    marginRight: Spacing.sm,
  } as ViewStyle,
  kodeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginBottom: 4,
  } as ViewStyle,
  kodeMatkul: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
    letterSpacing: 0.5,
  } as TextStyle,
  namaMatkul: {
    fontSize: FontSize.lg - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  } as TextStyle,
  dosenRow: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  dosenIcon: {
    marginRight: 4,
  },
  dosenText: {
    fontSize: FontSize.sm - 1,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
    flex: 1,
  } as TextStyle,
  sksBadge: {
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 48,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
  } as ViewStyle,
  sksNumber: {
    fontSize: FontSize.xl - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
    lineHeight: 20,
  } as TextStyle,
  sksLabel: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
    letterSpacing: 0.5,
    marginTop: 2,
  } as TextStyle,
});

