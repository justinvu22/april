import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Activity {
  id: number;
  title: string;
  description: string;
  time: string;
  location: string;
  category: 'academic' | 'social' | 'sports' | 'cultural' | 'workshop';
  capacity: number;
  registered: number;
  image: string;
  isFeatured: boolean;
}

const activities: Activity[] = [
  {
    id: 1,
    title: 'Welcome Ceremony',
    description: 'Official opening of La Trobe Open Day with speeches from university leaders',
    time: '9:00 AM - 10:00 AM',
    location: 'Union Hall',
    category: 'social',
    capacity: 500,
    registered: 320,
    image: '🎉',
    isFeatured: true,
  },
  {
    id: 2,
    title: 'CSIT Lab Demonstrations',
    description: 'Interactive demonstrations of computer science and IT projects',
    time: '11:00 AM - 12:30 PM',
    location: 'Physical Sciences Building',
    category: 'academic',
    capacity: 50,
    registered: 45,
    image: '💻',
    isFeatured: true,
  },
  {
    id: 3,
    title: 'Health Sciences Simulation',
    description: 'Experience nursing and health sciences simulation labs',
    time: '10:00 AM - 11:30 AM',
    location: 'Health Sciences Building',
    category: 'academic',
    capacity: 30,
    registered: 28,
    image: '🏥',
    isFeatured: false,
  },
  {
    id: 4,
    title: 'Law School Mock Trial',
    description: 'Watch a mock trial demonstration by law students',
    time: '2:00 PM - 3:30 PM',
    location: 'Law Building',
    category: 'academic',
    capacity: 100,
    registered: 75,
    image: '⚖️',
    isFeatured: false,
  },
  {
    id: 5,
    title: 'Arts Performance Showcase',
    description: 'Live performances by arts and humanities students',
    time: '3:00 PM - 4:30 PM',
    location: 'Moat Theatre',
    category: 'cultural',
    capacity: 200,
    registered: 180,
    image: '🎭',
    isFeatured: true,
  },
  {
    id: 6,
    title: 'Sports Activities',
    description: 'Try various sports activities and fitness classes',
    time: '10:00 AM - 4:00 PM',
    location: 'Sports Centre',
    category: 'sports',
    capacity: 150,
    registered: 120,
    image: '🏃‍♂️',
    isFeatured: false,
  },
  {
    id: 7,
    title: 'Engineering Workshops',
    description: 'Hands-on engineering workshops and demonstrations',
    time: '1:00 PM - 4:00 PM',
    location: 'Engineering Building',
    category: 'workshop',
    capacity: 40,
    registered: 35,
    image: '⚙️',
    isFeatured: false,
  },
  {
    id: 8,
    title: 'Library Tours',
    description: 'Guided tours of the Borchardt Library facilities',
    time: '10:00 AM, 2:00 PM',
    location: 'Borchardt Library',
    category: 'academic',
    capacity: 25,
    registered: 20,
    image: '📚',
    isFeatured: false,
  },
  {
    id: 9,
    title: 'Wildlife Sanctuary Walk',
    description: 'Guided nature walk through the university wildlife sanctuary',
    time: '1:00 PM - 2:30 PM',
    location: 'Wildlife Sanctuary',
    category: 'cultural',
    capacity: 30,
    registered: 25,
    image: '🦘',
    isFeatured: false,
  },
  {
    id: 10,
    title: 'Student Life Panel',
    description: 'Q&A session with current students about university life',
    time: '2:00 PM - 3:00 PM',
    location: 'Agora',
    category: 'social',
    capacity: 80,
    registered: 65,
    image: '👥',
    isFeatured: false,
  },
  {
    id: 11,
    title: 'Career Services Workshop',
    description: 'Learn about career opportunities and job placement services',
    time: '11:00 AM - 12:00 PM',
    location: 'Agora',
    category: 'workshop',
    capacity: 60,
    registered: 45,
    image: '💼',
    isFeatured: false,
  },
  {
    id: 12,
    title: 'International Student Meet & Greet',
    description: 'Connect with international students and learn about global opportunities',
    time: '3:00 PM - 4:00 PM',
    location: 'Agora',
    category: 'social',
    capacity: 50,
    registered: 40,
    image: '🌏',
    isFeatured: false,
  },
];

export default function ActivitiesScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [registeredActivities, setRegisteredActivities] = useState<number[]>([]);

  const filteredActivities = selectedCategory
    ? activities.filter(activity => activity.category === selectedCategory)
    : activities;

  const featuredActivities = activities.filter(activity => activity.isFeatured);

  const handleRegister = (activityId: number) => {
    if (registeredActivities.includes(activityId)) {
      setRegisteredActivities(registeredActivities.filter(id => id !== activityId));
      Alert.alert('Unregistered', 'You have been unregistered from this activity.');
    } else {
      setRegisteredActivities([...registeredActivities, activityId]);
      Alert.alert('Registered!', 'You have been successfully registered for this activity.');
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic': return '#4ECDC4';
      case 'social': return '#FF6B6B';
      case 'sports': return '#45B7D1';
      case 'cultural': return '#96CEB4';
      case 'workshop': return '#FFA726';
      default: return '#9E9E9E';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'academic': return '📚';
      case 'social': return '👥';
      case 'sports': return '🏃‍♂️';
      case 'cultural': return '🎭';
      case 'workshop': return '🔧';
      default: return '📋';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🎪 Open Day Activities</Text>
          <Text style={styles.subtitle}>Discover exciting activities and events!</Text>
        </View>

        {/* Featured Activities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⭐ Featured Activities</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredActivities.map((activity) => (
              <View key={activity.id} style={styles.featuredCard}>
                <Text style={styles.featuredIcon}>{activity.image}</Text>
                <Text style={styles.featuredTitle}>{activity.title}</Text>
                <Text style={styles.featuredTime}>{activity.time}</Text>
                <Text style={styles.featuredLocation}>{activity.location}</Text>
                <TouchableOpacity
                  style={[
                    styles.registerButton,
                    registeredActivities.includes(activity.id) && styles.registeredButton
                  ]}
                  onPress={() => handleRegister(activity.id)}
                >
                  <Text style={styles.registerButtonText}>
                    {registeredActivities.includes(activity.id) ? 'Registered' : 'Register'}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Category Filters */}
        <View style={styles.filterSection}>
          <Text style={styles.sectionTitle}>Filter by Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[styles.filterButton, !selectedCategory && styles.activeFilter]}
              onPress={() => setSelectedCategory(null)}
            >
              <Text style={[styles.filterText, !selectedCategory && styles.activeFilterText]}>
                All Activities
              </Text>
            </TouchableOpacity>
            {['academic', 'social', 'sports', 'cultural', 'workshop'].map((category) => (
              <TouchableOpacity
                key={category}
                style={[styles.filterButton, selectedCategory === category && styles.activeFilter]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[styles.filterText, selectedCategory === category && styles.activeFilterText]}>
                  {getCategoryIcon(category)} {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Activities List */}
        <View style={styles.activitiesSection}>
          <Text style={styles.sectionTitle}>All Activities</Text>
          {filteredActivities.map((activity) => (
            <View key={activity.id} style={styles.activityCard}>
              <View style={styles.activityHeader}>
                <Text style={styles.activityIcon}>{activity.image}</Text>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                  <Text style={styles.activityLocation}>{activity.location}</Text>
                </View>
                <View style={styles.categoryBadge}>
                  <Text style={[styles.categoryText, { color: getCategoryColor(activity.category) }]}>
                    {getCategoryIcon(activity.category)} {activity.category}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.activityDescription}>{activity.description}</Text>
              
              <View style={styles.activityFooter}>
                <View style={styles.capacityInfo}>
                  <Text style={styles.capacityText}>
                    {activity.registered}/{activity.capacity} registered
                  </Text>
                  <View style={styles.capacityBar}>
                    <View 
                      style={[
                        styles.capacityFill, 
                        { 
                          width: `${(activity.registered / activity.capacity) * 100}%`,
                          backgroundColor: getCategoryColor(activity.category)
                        }
                      ]} 
                    />
                  </View>
                </View>
                
                <TouchableOpacity
                  style={[
                    styles.registerButton,
                    registeredActivities.includes(activity.id) && styles.registeredButton
                  ]}
                  onPress={() => handleRegister(activity.id)}
                >
                  <Text style={styles.registerButtonText}>
                    {registeredActivities.includes(activity.id) ? 'Registered' : 'Register'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* My Schedule */}
        <View style={styles.scheduleSection}>
          <Text style={styles.sectionTitle}>📅 My Schedule</Text>
          {registeredActivities.length === 0 ? (
            <Text style={styles.noScheduleText}>No activities registered yet. Register for activities to see them here!</Text>
          ) : (
            registeredActivities.map((activityId) => {
              const activity = activities.find(a => a.id === activityId);
              if (!activity) return null;
              
              return (
                <View key={activity.id} style={styles.scheduleCard}>
                  <Text style={styles.scheduleIcon}>{activity.image}</Text>
                  <View style={styles.scheduleInfo}>
                    <Text style={styles.scheduleTitle}>{activity.title}</Text>
                    <Text style={styles.scheduleTime}>{activity.time}</Text>
                    <Text style={styles.scheduleLocation}>{activity.location}</Text>
                  </View>
                </View>
              );
            })
          )}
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
  section: {
    padding: 15,
  },
  filterSection: {
    padding: 15,
    backgroundColor: 'white',
    marginHorizontal: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
  },
  activeFilter: {
    backgroundColor: '#4ECDC4',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
  },
  activeFilterText: {
    color: 'white',
    fontWeight: 'bold',
  },
  featuredCard: {
    width: 200,
    backgroundColor: 'white',
    padding: 15,
    marginRight: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  featuredIcon: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 10,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  featuredTime: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  featuredLocation: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  activitiesSection: {
    padding: 15,
  },
  activityCard: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  activityIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  activityLocation: {
    fontSize: 12,
    color: '#666',
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#F0F0F0',
  },
  categoryText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  activityDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  activityFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  capacityInfo: {
    flex: 1,
  },
  capacityText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  capacityBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    width: 100,
  },
  capacityFill: {
    height: '100%',
    borderRadius: 2,
  },
  registerButton: {
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  registeredButton: {
    backgroundColor: '#45B7D1',
  },
  registerButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  scheduleSection: {
    padding: 15,
  },
  noScheduleText: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    padding: 20,
  },
  scheduleCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  scheduleIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  scheduleInfo: {
    flex: 1,
  },
  scheduleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  scheduleTime: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  scheduleLocation: {
    fontSize: 12,
    color: '#666',
  },
});
