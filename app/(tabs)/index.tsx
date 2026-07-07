import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import MataKuliahCard from '../../components/MataKuliahCard';
import { mataKuliah, jadwalPerHari } from '../../data/dummyData';
import { MataKuliah } from '../../types';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import PremiumHeader from '../../components/PremiumHeader';
import BouncyTouchable from '../../components/BouncyTouchable';

function getFormattedDate(): string {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const d = new Date();
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function getNextClass() {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const currentDayIndex = new Date().getDay();
  const currentDayName = days[currentDayIndex];

  const todaySection = jadwalPerHari.find(s => s.title === currentDayName);

  const now = new Date();
  const currentHour = now.getHours();
  const currentMin = now.getMinutes();
  const currentTimeInMin = currentHour * 60 + currentMin;

  if (todaySection && todaySection.data.length > 0) {
    const next = todaySection.data.find(item => {
      const [h, m] = item.jamMulai.split(':').map(Number);
      return (h * 60 + m) > currentTimeInMin;
    });

    if (next) {
      return { item: next, day: 'Hari Ini' };
    }
  }

  for (let i = 1; i <= 7; i++) {
    const nextDayIndex = (currentDayIndex + i) % 7;
    const nextDayName = days[nextDayIndex];
    const nextDaySection = jadwalPerHari.find(s => s.title === nextDayName);
    if (nextDaySection && nextDaySection.data.length > 0) {
      return { item: nextDaySection.data[0], day: nextDayName };
    }
  }

  return null;
}

export default function RingkasanScreen(): React.JSX.Element {
  const totalSKS = mataKuliah.reduce((acc, mk) => acc + mk.sks, 0);
  const nextClassInfo = getNextClass();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <PremiumHeader title="Jadwal Kuliah" subtitle="Ringkasan Akademik" iconName="school-outline" />
      <View style={{ flex: 1 }}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Greeting Card */}
          <View style={styles.heroCard}>
            <View style={styles.heroCircle1} />
            <View style={styles.heroCircle2} />

            <View style={styles.heroLeft}>
              <View style={styles.semesterBadge}>
                <Ionicons name="school-outline" size={12} color={Colors.white} style={styles.semesterIcon} />
                <Text style={styles.semesterBadgeText}>T.A. 2025/2026 · Semester 6</Text>
              </View>
              <Text style={styles.heroWelcome}>SELAMAT DATANG</Text>
              <Text style={styles.heroName}>Fattah Fitriansyah</Text>

              <View style={styles.heroDateBadge}>
                <Ionicons name="calendar-outline" size={12} color="rgba(255, 255, 255, 0.85)" style={styles.dateIcon} />
                <Text style={styles.heroDate}>{getFormattedDate()}</Text>
              </View>
            </View>

            <View style={styles.heroRight}>
              <View style={styles.avatarOutline}>
                <View style={styles.heroAvatar}>
                  <Text style={styles.heroAvatarText}>FF</Text>
                </View>
                <View style={styles.heroOnlineDot} />
              </View>
            </View>
          </View>
          <View style={styles.statsContainer}>
            <BouncyTouchable style={[styles.statCard, { borderLeftColor: Colors.primary }]} activeScale={0.95}>
              <View style={[styles.statIconWrapper, { backgroundColor: Colors.primaryLight }]}>
                <Ionicons name="book" size={15} color={Colors.primary} />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statValue}>{mataKuliah.length}</Text>
                <Text style={styles.statName}>Mata Kuliah</Text>
              </View>
            </BouncyTouchable>
            <BouncyTouchable style={[styles.statCard, { borderLeftColor: Colors.primary }]} activeScale={0.95}>
              <View style={[styles.statIconWrapper, { backgroundColor: Colors.primaryLight }]}>
                <Ionicons name="star" size={15} color={Colors.primary} />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statValue}>{totalSKS}</Text>
                <Text style={styles.statName}>Total SKS</Text>
              </View>
            </BouncyTouchable>
            <BouncyTouchable style={[styles.statCard, { borderLeftColor: Colors.primary }]} activeScale={0.95}>
              <View style={[styles.statIconWrapper, { backgroundColor: Colors.primaryLight }]}>
                <Ionicons name="people" size={15} color={Colors.primary} />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statValue}>
                  {new Set(mataKuliah.map((m) => m.dosen)).size}
                </Text>
                <Text style={styles.statName}>Dosen</Text>
              </View>
            </BouncyTouchable>
          </View>
          {nextClassInfo && (
            <View style={styles.nextClassContainer}>
              <View style={styles.nextClassHeader}>
                <View style={styles.nextClassTitleRow}>
                  <Ionicons name="time" size={15} color={Colors.primary} />
                  <Text style={styles.nextClassSectionTitle}>KELAS BERIKUTNYA</Text>
                </View>
                <View style={styles.nextClassDayBadge}>
                  <Text style={styles.nextClassDayBadgeText}>{nextClassInfo.day}</Text>
                </View>
              </View>
              <View style={styles.nextClassCard}>
                <View style={styles.nextClassColorBar} />
                <View style={styles.nextClassInfo}>
                  <Text style={styles.nextClassTime}>
                    {nextClassInfo.item.jamMulai} - {nextClassInfo.item.jamSelesai}
                  </Text>
                  <Text style={styles.nextClassTitle} numberOfLines={1}>
                    {nextClassInfo.item.namaMatkul}
                  </Text>
                  <View style={styles.nextClassSubRow}>
                    <Ionicons name="location-outline" size={12} color={Colors.textSecondary} style={styles.roomIcon} />
                    <Text style={styles.nextClassRoom} numberOfLines={1}>
                      {nextClassInfo.item.ruangan}
                    </Text>
                  </View>
                </View>
                <View style={styles.nextClassIndicator}>
                  <Ionicons name="arrow-forward-circle" size={28} color={Colors.primary} />
                </View>
              </View>
            </View>
          )}
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="grid-outline" size={15} color={Colors.primary} />
              <Text style={styles.sectionTitle}>RINGKASAN MATA KULIAH</Text>
            </View>
          </View>
          <View style={styles.listContainer}>
            {mataKuliah.map((item: MataKuliah) => (
              <MataKuliahCard key={item.id} item={item} />
            ))}
          </View>
          <View style={styles.bottomPad} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  } as ViewStyle,
  scrollView: {
    flex: 1,
  } as ViewStyle,
  scrollContent: {
    paddingTop: Spacing.md,
  },
  heroCard: {
    backgroundColor: '#1E1B4B',
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.35)',
    ...Shadow.floatingTab,
  } as ViewStyle,
  heroCircle1: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(99, 102, 241, 0.25)',
  } as ViewStyle,
  heroCircle2: {
    position: 'absolute',
    bottom: -60,
    left: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(236, 72, 153, 0.15)',
  } as ViewStyle,
  heroLeft: {
    flex: 1,
    zIndex: 1,
  } as ViewStyle,
  semesterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  } as ViewStyle,
  semesterIcon: {
    marginRight: 4,
  },
  semesterBadgeText: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.white,
    letterSpacing: 0.2,
  } as TextStyle,
  heroWelcome: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_700Bold',
    color: 'rgba(255, 255, 255, 0.5)',
    letterSpacing: 1.5,
  } as TextStyle,
  heroName: {
    fontSize: FontSize.xxl - 2,
    fontFamily: 'Inter_700Bold',
    color: Colors.white,
    marginTop: 4,
  } as TextStyle,
  heroDateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
    marginTop: Spacing.md,
  } as ViewStyle,
  dateIcon: {
    marginRight: 4,
  },
  heroDate: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_500Medium',
    color: 'rgba(255, 255, 255, 0.85)',
  } as TextStyle,
  heroRight: {
    marginLeft: Spacing.md,
    zIndex: 1,
  } as ViewStyle,
  avatarOutline: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  } as ViewStyle,
  heroAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  heroAvatarText: {
    fontSize: FontSize.md + 1,
    fontFamily: 'Inter_700Bold',
    color: '#1E1B4B',
  } as TextStyle,
  heroOnlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: '#1E1B4B',
  } as ViewStyle,
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  } as ViewStyle,
  statCard: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderLeftWidth: 4,
    ...Shadow.card,
  } as ViewStyle,
  statIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  } as ViewStyle,
  statInfo: {} as ViewStyle,
  statValue: {
    fontSize: FontSize.xl - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    lineHeight: 22,
  } as TextStyle,
  statName: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_500Medium',
    color: Colors.textSecondary,
    marginTop: 2,
  } as TextStyle,
  nextClassContainer: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  } as ViewStyle,
  nextClassHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  } as ViewStyle,
  nextClassTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  } as ViewStyle,
  nextClassSectionTitle: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    letterSpacing: 1,
  } as TextStyle,
  nextClassDayBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  } as ViewStyle,
  nextClassDayBadgeText: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
  } as TextStyle,
  nextClassCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
    paddingRight: Spacing.md,
    ...Shadow.card,
  } as ViewStyle,
  nextClassColorBar: {
    width: 4,
    alignSelf: 'stretch',
    backgroundColor: Colors.primary,
  } as ViewStyle,
  nextClassInfo: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  } as ViewStyle,
  nextClassTime: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
    marginBottom: 2,
  } as TextStyle,
  nextClassTitle: {
    fontSize: FontSize.md,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  } as TextStyle,
  nextClassSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  roomIcon: {
    marginRight: 3,
  },
  nextClassRoom: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_500Medium',
    color: Colors.textSecondary,
  } as TextStyle,
  nextClassIndicator: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  sectionHeader: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  } as ViewStyle,
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    marginBottom: 4,
  } as ViewStyle,
  sectionTitle: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
    letterSpacing: 1.5,
  } as TextStyle,
  sectionSubtitle: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
  } as TextStyle,
  listContainer: {
    marginTop: Spacing.xs,
  } as ViewStyle,
  bottomPad: {
    height: Platform.OS === 'ios' ? 120 : 100,
  } as ViewStyle,
});


