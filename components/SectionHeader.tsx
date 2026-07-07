import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../constants/theme';

interface SectionHeaderProps {
  title: string;
  itemCount?: number;
}

export default function SectionHeader({ title, itemCount }: SectionHeaderProps): React.JSX.Element {
  return (
    <View style={styles.outerContainer}>
      <View style={styles.innerContainer}>
        <View style={styles.left}>
          <Text style={styles.title}>{title.toUpperCase()}</Text>
        </View>
        {itemCount !== undefined && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{itemCount} Kelas</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: Colors.background, 
    paddingVertical: Spacing.sm,
  } as ViewStyle,
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1E1B4B', 
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md + 4,
    paddingVertical: Spacing.sm + 4,
    marginHorizontal: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.35)', 
    ...Shadow.card,
  } as ViewStyle,
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  title: {
    fontSize: FontSize.sm - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.white,
    letterSpacing: 1.5,
  } as TextStyle,
  countBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)', 
    borderRadius: BorderRadius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  } as ViewStyle,
  countText: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.white,
  } as TextStyle,
});

