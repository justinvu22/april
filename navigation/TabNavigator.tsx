import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

/**
 * TabNavigator Component
 * 
 * A clean, reusable tab navigation component that follows OOP principles
 * and provides a consistent navigation experience across the app.
 */
class TabNavigator extends React.Component {
  render() {
    return <TabNavigatorContent />;
  }
}

/**
 * TabNavigatorContent Component
 * 
 * Functional component that handles the actual tab navigation logic
 * and screen configuration.
 */
function TabNavigatorContent() {
  const colorScheme = useColorScheme();

  const screenOptions = {
    tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
    headerShown: false,
    tabBarButton: HapticTab,
    tabBarBackground: TabBarBackground,
    tabBarStyle: Platform.select({
      ios: {
        // Use a transparent background on iOS to show the blur effect
        position: 'absolute' as const,
      },
      default: {},
    }),
  };

  const tabScreens = [
    {
      name: 'index',
      title: 'Home',
      iconName: 'house.fill' as const,
    },
    {
      name: 'map',
      title: 'Map',
      iconName: 'map.fill' as const,
    },
    {
      name: 'explore',
      title: 'Clubs',
      iconName: 'person.3.fill' as const,
    },
  ];

  return (
    <Tabs screenOptions={screenOptions}>
      {tabScreens.map((screen) => (
        <Tabs.Screen
          key={screen.name}
          name={screen.name}
          options={{
            title: screen.title,
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name={screen.iconName} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

export default TabNavigator; 