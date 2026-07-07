import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ListRenderItem,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  StatusBar,
  Platform,
  LayoutAnimation,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import PertemuanItem from '../../components/PertemuanItem';
import { pertemuan as allPertemuan } from '../../data/dummyData';
import { Pertemuan } from '../../types';
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from '../../constants/theme';
import PremiumHeader from '../../components/PremiumHeader';

export default function PertemuanScreen(): React.JSX.Element {
  const [isEmpty, setIsEmpty] = useState<boolean>(false);

  const toggleEmpty = (): void => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsEmpty(!isEmpty);
  };

  const data = isEmpty ? [] : allPertemuan;
  const renderItem: ListRenderItem<Pertemuan> = ({ item }) => (
    <PertemuanItem item={item} />
  );
  const keyExtractor = (item: Pertemuan): string => item.id;
  const ListHeaderComponent = (): React.JSX.Element => (
    <View style={styles.listHeader}>
      <View style={styles.headerTopRow}>
        <View>
          <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
          <Text style={styles.headerSubtitle}>
            Total{' '}
            <Text style={styles.headerCount}>{allPertemuan.length} pertemuan</Text>{' '}
            terjadwal
          </Text>
        </View>
        <TouchableOpacity
          onPress={toggleEmpty}
          style={[
            styles.toggleBtn,
            isEmpty && styles.toggleBtnActive,
          ]}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isEmpty ? 'eye' : 'eye-off'}
            size={13}
            color={isEmpty ? Colors.white : Colors.primary}
          />
          <Text
            style={[
              styles.toggleBtnText,
              isEmpty && styles.toggleBtnTextActive,
            ]}
          >
            {isEmpty ? 'Tampilkan' : 'Sembunyikan'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  const ItemSeparatorComponent = (): React.JSX.Element => (
    <View style={styles.separator} />
  );
  const ListEmptyComponent = (): React.JSX.Element => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconWrap}>
        <Ionicons name="document-text-outline" size={48} color={Colors.primary} />
      </View>
      <Text style={styles.emptyTitle}>Belum ada pertemuan</Text>
      <Text style={styles.emptySubtitle}>
        Data pertemuan akan muncul setelah ditambahkan oleh dosen pengampu.
      </Text>
      <TouchableOpacity
        style={styles.emptyButton}
        onPress={toggleEmpty}
        activeOpacity={0.8}
      >
        <Ionicons name="refresh-outline" size={16} color={Colors.white} />
        <Text style={styles.emptyButtonText}>Muat Ulang Data</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <PremiumHeader title="Daftar Pertemuan" subtitle="Materi & Log Aktivitas Kelas" iconName="reader-outline" />
      <View style={{ flex: 1 }}>
        <FlatList<Pertemuan>
          data={data}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          ItemSeparatorComponent={ItemSeparatorComponent}
          ListHeaderComponent={ListHeaderComponent}
          ListEmptyComponent={ListEmptyComponent}
          contentContainerStyle={data.length === 0 ? styles.emptyContent : styles.listContent}
          showsVerticalScrollIndicator={false}
          style={styles.list}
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
  list: {
    flex: 1,
  } as ViewStyle,
  listContent: {
    paddingBottom: Platform.OS === 'ios' ? 120 : 100,
  },
  emptyContent: {
    flexGrow: 1,
    paddingBottom: Platform.OS === 'ios' ? 120 : 100,
  },
  listHeader: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg + 4,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(226, 232, 240, 0.7)',
    marginBottom: Spacing.md,
  } as ViewStyle,
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,
  headerTitle: {
    fontSize: FontSize.lg + 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    marginBottom: 2,
  } as TextStyle,
  headerSubtitle: {
    fontSize: FontSize.xs,
    fontFamily: 'Inter_500Medium',
    color: Colors.textSecondary,
  } as TextStyle,
  headerCount: {
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
  } as TextStyle,
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(99, 102, 241, 0.05)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.15)',
  } as ViewStyle,
  toggleBtnActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  } as ViewStyle,
  toggleBtnText: {
    fontSize: FontSize.xs - 1,
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
  } as TextStyle,
  toggleBtnTextActive: {
    color: Colors.white,
  } as TextStyle,
  separator: {
    height: Spacing.xs,
    backgroundColor: 'transparent',
  } as ViewStyle,
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxxl,
    paddingTop: Spacing.xxxl,
  } as ViewStyle,
  emptyIconWrap: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(99, 102, 241, 0.15)',
  } as ViewStyle,

  emptyTitle: {
    fontSize: FontSize.lg,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  } as TextStyle,
  emptySubtitle: {
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.xl,
  } as TextStyle,
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    ...Shadow.card,
  } as ViewStyle,

  emptyButtonText: {
    fontSize: FontSize.sm,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.white,
  } as TextStyle,

});


