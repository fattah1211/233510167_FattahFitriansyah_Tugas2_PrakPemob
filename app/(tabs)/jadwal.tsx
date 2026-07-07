import React, { useState } from 'react';
import {
  View,
  Text,
  SectionList,
  SectionListRenderItem,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StatusBar,
  Platform,
  ScrollView,
  TouchableOpacity,
  LayoutAnimation,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import JadwalItemCard from '../../components/JadwalItem';
import SectionHeader from '../../components/SectionHeader';
import { jadwalPerHari } from '../../data/dummyData';
import { JadwalItem, JadwalSection } from '../../types';
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from '../../constants/theme';
import PremiumHeader from '../../components/PremiumHeader';

export default function JadwalScreen(): React.JSX.Element {
  const [selectedDay, setSelectedDay] = useState<string>('Semua');

  const changeDay = (day: string): void => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelectedDay(day);
  };
  const daysOfWeek = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const todayName = daysOfWeek[new Date().getDay()];

  const totalKelas = jadwalPerHari.reduce((acc, sec) => acc + sec.data.length, 0);
  const filteredJadwal = selectedDay === 'Semua'
    ? jadwalPerHari
    : jadwalPerHari.filter(sec => sec.title === selectedDay);
  const renderItem: SectionListRenderItem<JadwalItem, JadwalSection> = ({ item }) => (
    <JadwalItemCard item={item} />
  );

  const renderSectionHeader = ({
    section,
  }: {
    section: JadwalSection;
  }): React.JSX.Element => (
    <SectionHeader title={section.title} itemCount={section.data.length} />
  );

  const ListHeader = (): React.JSX.Element => (
    <View style={styles.listHeader}>
      <View style={styles.headerContent}>
        <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
        <Text style={styles.headerSubtitle}>
          {jadwalPerHari.length} hari aktif · {totalKelas} sesi kelas terjadwal
        </Text>
      </View>
      <View style={styles.daysContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daysScrollView}
        >
          <TouchableOpacity
            onPress={() => changeDay('Semua')}
            style={[
              styles.dayChip,
              selectedDay === 'Semua' && styles.dayChipActive,
            ]}
            activeOpacity={0.7}
          >
            <Text style={[styles.dayChipText, selectedDay === 'Semua' && styles.dayChipTextActive]}>
              SEMUA HARI
            </Text>
          </TouchableOpacity>

          {jadwalPerHari.map((section) => {
            const isToday = section.title === todayName;
            const isActive = section.title === selectedDay;

            return (
              <TouchableOpacity
                key={section.title}
                onPress={() => changeDay(section.title)}
                style={[
                  styles.dayChip,
                  isToday && styles.dayChipToday,
                  isActive && styles.dayChipActive,
                ]}
                activeOpacity={0.7}
              >
                {isToday && (
                  <View style={[styles.dayDot, isActive && styles.dayDotActive]} />
                )}
                <Text
                  style={[
                    styles.dayChipText,
                    isToday && styles.dayChipTextToday,
                    isActive && styles.dayChipTextActive,
                  ]}
                >
                  {section.title.toUpperCase()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
      <View style={styles.infoBar}>
        <Ionicons name="information-circle-outline" size={14} color={Colors.primary} />
        <Text style={styles.infoText}>
          {selectedDay === 'Semua'
            ? 'Menampilkan jadwal untuk semua hari aktif kuliah.'
            : `Menampilkan jadwal khusus hari ${selectedDay}.`}
        </Text>
      </View>
    </View>
  );

  const ListEmpty = (): React.JSX.Element => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconWrap}>
        <Ionicons name="calendar-outline" size={48} color={Colors.primary} />
      </View>
      <Text style={styles.emptyText}>Belum ada jadwal tersedia</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <PremiumHeader title="Jadwal Kuliah" subtitle="Kalender Kuliah Mingguan" iconName="calendar-outline" />
      <View style={{ flex: 1 }}>
        <SectionList<JadwalItem, JadwalSection>
          sections={filteredJadwal}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={(item: JadwalItem) => item.id}
          stickySectionHeadersEnabled={true}
          ListHeaderComponent={ListHeader}
          ListEmptyComponent={ListEmpty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          SectionSeparatorComponent={() => <View style={styles.sectionSeparator} />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  } as ViewStyle,
  listContent: {
    paddingBottom: Platform.OS === 'ios' ? 120 : 100,
  },
  listHeader: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
  } as ViewStyle,
  headerContent: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  } as ViewStyle,
  headerTitle: {
    fontSize: FontSize.xl,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    marginBottom: 2,
  } as TextStyle,
  headerSubtitle: {
    fontSize: FontSize.xs + 1,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
  } as TextStyle,
  daysContainer: {
    marginBottom: Spacing.md,
  } as ViewStyle,
  daysScrollView: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 4,
  } as ViewStyle,
  dayChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm - 2,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
    ...Shadow.card,
  } as ViewStyle,
  dayChipToday: {
    borderColor: Colors.primary,
    borderWidth: 1.5,
  } as ViewStyle,
  dayChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  } as ViewStyle,
  dayDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  } as ViewStyle,
  dayDotActive: {
    backgroundColor: Colors.white,
  } as ViewStyle,
  dayChipText: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.textSecondary,
    letterSpacing: 0.5,
  } as TextStyle,
  dayChipTextToday: {
    color: Colors.primary,
  } as TextStyle,
  dayChipTextActive: {
    color: Colors.white,
  } as TextStyle,
  infoBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.15)',
  } as ViewStyle,
  infoText: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_500Medium',
    color: Colors.primary,
    flex: 1,
    lineHeight: 16,
  } as TextStyle,
  sectionSeparator: {
    height: Spacing.xs,
    backgroundColor: Colors.background,
  } as ViewStyle,
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: Spacing.md,
  } as ViewStyle,
  emptyIconWrap: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
    borderWidth: 1.5,
    borderColor: 'rgba(99, 102, 241, 0.15)',
  } as ViewStyle,
  emptyText: {
    fontSize: FontSize.md,
    fontFamily: 'Inter_700Bold',
    color: Colors.textSecondary,
  } as TextStyle,
});


