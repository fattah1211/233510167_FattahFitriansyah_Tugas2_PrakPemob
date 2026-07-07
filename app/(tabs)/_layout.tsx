import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform, View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors, FontSize, Shadow, BorderRadius } from '../../constants/theme';
import BouncyTouchable from '../../components/BouncyTouchable';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps): React.JSX.Element {
  return (
    <View style={styles.tabContainer}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : typeof options.title === 'string'
            ? options.title
            : route.name;

        // Skip internal/special screens in tab bar display
        if (route.name.startsWith('_') || route.name.startsWith('+')) {
          return null;
        }

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        let iconName: IoniconsName = 'grid-outline';
        if (route.name === 'index') {
          iconName = isFocused ? 'grid' : 'grid-outline';
        } else if (route.name === 'pertemuan') {
          iconName = isFocused ? 'reader' : 'reader-outline';
        } else if (route.name === 'jadwal') {
          iconName = isFocused ? 'calendar' : 'calendar-outline';
        }

        return (
          <BouncyTouchable
            key={route.key}
            onPress={onPress}
            style={styles.tabButton}
            activeScale={0.92}
          >
            <Ionicons
              name={iconName}
              size={22}
              color={isFocused ? Colors.primary : Colors.textSecondary}
              style={styles.tabIcon}
            />
            <Text style={[
              styles.tabLabel,
              isFocused ? styles.activeTabLabel : { color: Colors.textSecondary }
            ]}>
              {label}
            </Text>
          </BouncyTouchable>
        );
      })}
    </View>
  );
}

export default function TabLayout(): React.JSX.Element {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Ringkasan',
        }}
      />
      <Tabs.Screen
        name="pertemuan"
        options={{
          title: 'Pertemuan',
        }}
      />
      <Tabs.Screen
        name="jadwal"
        options={{
          title: 'Jadwal',
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 28 : 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: 24,
    height: 76,
    borderWidth: 1.5,
    borderColor: 'rgba(99, 102, 241, 0.06)',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    ...Shadow.floatingTab,
  } as ViewStyle,
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1,
    position: 'relative',
    paddingTop: 6,
  } as ViewStyle,
  tabIcon: {
    marginBottom: 4,
  } as TextStyle,
  tabLabel: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 1,
    letterSpacing: 0.1,
  } as TextStyle,
  activeTabLabel: {
    fontFamily: 'Inter_700Bold',
    color: Colors.primary,
  } as TextStyle,
});
