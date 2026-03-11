import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Movie } from '../data/moviesData';
import { colors, spacing, typography } from '../utils/theme';

// Screens
import WelcomeScreen from '../screens/WelcomeScreen';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import CalendarScreen from '../screens/CalendarScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ContactScreen from '../screens/ContactScreen';
import NotificationsScreen from '../screens/NotificationsScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Main: undefined;
  Details: { movie: Movie };
};

export type MainTabParamList = {
  Home: undefined;
  Calendar: undefined;
  Favorites: undefined;
  Notifications: undefined;
  Contact: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

interface TabIconProps {
  focused: boolean;
  icon: string;
  label: string;
}

const TabIcon: React.FC<TabIconProps> = ({ focused, icon, label }) => (
  <View style={styles.tabIconContainer}>
    <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>{icon}</Text>
    <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>{label}</Text>
  </View>
);

const MainTabs: React.FC<{ onMoviePress: (movie: Movie) => void }> = ({ onMoviePress }) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="🏠" label="Home" />
          ),
        }}
      >
        {() => <HomeScreen onMoviePress={onMoviePress} />}
      </Tab.Screen>
      
      <Tab.Screen
        name="Calendar"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="📅" label="Calendar" />
          ),
        }}
      >
        {() => <CalendarScreen onEventPress={(showId) => {
          // Find the movie and navigate to details
          const { moviesData } = require('../data/moviesData');
          const movie = moviesData.find((m: Movie) => m.id === showId);
          if (movie) onMoviePress(movie);
        }} />}
      </Tab.Screen>
      
      <Tab.Screen
        name="Favorites"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="❤️" label="Favorites" />
          ),
        }}
      >
        {() => <FavoritesScreen onMoviePress={onMoviePress} />}
      </Tab.Screen>
      
      <Tab.Screen
        name="Notifications"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="🔔" label="Alerts" />
          ),
        }}
      >
        {() => <NotificationsScreen />}
      </Tab.Screen>
      
      <Tab.Screen
        name="Contact"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="📞" label="Contact" />
          ),
        }}
      >
        {() => <ContactScreen />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleMoviePress = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleBackFromDetails = () => {
    setSelectedMovie(null);
  };

  if (showWelcome) {
    return <WelcomeScreen onEnter={() => setShowWelcome(false)} />;
  }

  if (selectedMovie) {
    return (
      <DetailsScreen movie={selectedMovie} onBack={handleBackFromDetails} />
    );
  }

  return (
    <NavigationContainer>
      <MainTabs onMoviePress={handleMoviePress} />
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 22,
    marginBottom: 2,
  },
  tabIconFocused: {
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.textMuted,
  },
  tabLabelFocused: {
    color: colors.accent,
    fontWeight: typography.fontWeight.medium,
  },
});

export default AppNavigator;
