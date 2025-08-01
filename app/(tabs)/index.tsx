import { router } from 'expo-router';
import React from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface QuickAccessItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
}

const quickAccessItems: QuickAccessItem[] = [
  {
    id: 1,
    title: 'Campus Map',
    description: 'Explore La Trobe University campus with interactive map',
    icon: '🗺️',
    route: '/map',
    color: '#4ECDC4',
  },
  {
    id: 2,
    title: 'QR Scavenger Hunt',
    description: 'Collect QR codes around campus and earn badges',
    icon: '🎯',
    route: '/orientation',
    color: '#FF6B6B',
  },
  {
    id: 3,
    title: 'Student Clubs',
    description: 'Discover clubs and societies at La Trobe',
    icon: '👥',
    route: '/explore',
    color: '#45B7D1',
  },
  {
    id: 4,
    title: 'Open Day Activities',
    description: 'Browse and register for exciting activities',
    icon: '🎪',
    route: '/activities',
    color: '#96CEB4',
  },
];

interface CampusHighlight {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
}

const campusHighlights: CampusHighlight[] = [
  {
    id: 1,
    title: 'Agora Central Hub',
    description: 'The heart of student life with food, shops, and services',
    image: '🏢',
    category: 'Student Life',
  },
  {
    id: 2,
    title: 'Borchardt Library',
    description: 'State-of-the-art library with extensive study spaces',
    image: '📚',
    category: 'Academic',
  },
  {
    id: 3,
    title: 'Wildlife Sanctuary',
    description: 'Unique nature reserve with native Australian wildlife',
    image: '🦘',
    category: 'Nature',
  },
  {
    id: 4,
    title: 'Sports Centre',
    description: 'Comprehensive sports and fitness facilities',
    image: '🏃‍♂️',
    category: 'Recreation',
  },
];

export default function HomeScreen() {
  const handleQuickAccess = (route: string) => {
    if (route === '/map') {
      router.push('/(tabs)/map');
    } else if (route === '/orientation') {
      router.push('/(tabs)/orientation');
    } else if (route === '/explore') {
      router.push('/(tabs)/explore');
    } else if (route === '/activities') {
      router.push('/(tabs)/activities');
    }
  };

  const renderQuickAccessItem = ({ item }: { item: QuickAccessItem }) => (
    <TouchableOpacity
      style={[styles.quickAccessCard, { borderLeftColor: item.color }]}
      onPress={() => handleQuickAccess(item.route)}
    >
      <Text style={styles.quickAccessIcon}>{item.icon}</Text>
      <View style={styles.quickAccessContent}>
        <Text style={styles.quickAccessTitle}>{item.title}</Text>
        <Text style={styles.quickAccessDescription}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderCampusHighlight = ({ item }: { item: CampusHighlight }) => (
    <View style={styles.highlightCard}>
      <Text style={styles.highlightIcon}>{item.image}</Text>
      <View style={styles.highlightContent}>
        <Text style={styles.highlightTitle}>{item.title}</Text>
        <Text style={styles.highlightDescription}>{item.description}</Text>
        <Text style={styles.highlightCategory}>{item.category}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeTitle}>Welcome to La Trobe University</Text>
          <Text style={styles.welcomeSubtitle}>Open Day 2024</Text>
          <Text style={styles.welcomeDescription}>
            Discover everything La Trobe has to offer! Explore our campus, meet current students, 
            and experience university life firsthand.
          </Text>
        </View>

        {/* Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚀 Quick Access</Text>
          <FlatList
            data={quickAccessItems}
            renderItem={renderQuickAccessItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </View>

        {/* Campus Highlights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⭐ Campus Highlights</Text>
          <FlatList
            data={campusHighlights}
            renderItem={renderCampusHighlight}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </View>

        {/* Open Day Schedule */}
        <View style={styles.scheduleSection}>
          <Text style={styles.sectionTitle}>📅 Today's Schedule</Text>
          <View style={styles.scheduleCard}>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>9:00 AM</Text>
              <Text style={styles.scheduleEvent}>Welcome Ceremony - Union Hall</Text>
            </View>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>10:00 AM</Text>
              <Text style={styles.scheduleEvent}>Campus Tours Begin</Text>
            </View>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>11:00 AM</Text>
              <Text style={styles.scheduleEvent}>CSIT Lab Demonstrations</Text>
            </View>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>2:00 PM</Text>
              <Text style={styles.scheduleEvent}>Student Life Panel</Text>
            </View>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>3:00 PM</Text>
              <Text style={styles.scheduleEvent}>Arts Performance Showcase</Text>
            </View>
          </View>
        </View>

        {/* Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>💡 Pro Tips</Text>
          <View style={styles.tipsCard}>
            <Text style={styles.tipText}>• Download the app to navigate campus easily</Text>
            <Text style={styles.tipText}>• Join the QR scavenger hunt for prizes</Text>
            <Text style={styles.tipText}>• Register for activities early to secure spots</Text>
            <Text style={styles.tipText}>• Visit the information desk for help</Text>
            <Text style={styles.tipText}>• Don't forget to explore student clubs</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: '#4ECDC4',
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 5,
  },
  welcomeSubtitle: {
    fontSize: 20,
    color: 'white',
    marginBottom: 15,
  },
  welcomeDescription: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  quickAccessCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  quickAccessIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  quickAccessContent: {
    flex: 1,
  },
  quickAccessTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  quickAccessDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  highlightCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  highlightIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  highlightContent: {
    flex: 1,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  highlightDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    lineHeight: 20,
  },
  highlightCategory: {
    fontSize: 12,
    color: '#4ECDC4',
    fontWeight: 'bold',
  },
  scheduleSection: {
    padding: 15,
  },
  scheduleCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  scheduleItem: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  scheduleTime: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4ECDC4',
    width: 80,
  },
  scheduleEvent: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  tipsSection: {
    padding: 15,
  },
  tipsCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
});
