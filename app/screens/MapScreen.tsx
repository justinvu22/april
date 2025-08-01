import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CampusLocation {
  id: number;
  name: string;
  description: string;
  category: 'accommodation' | 'building' | 'facility' | 'landmark';
  coordinate: {
    latitude: number;
    longitude: number;
  };
  icon: string;
  openDayInfo?: string;
}

interface CampusRoute {
  id: number;
  name: string;
  color: string;
  coordinates: Array<{ latitude: number; longitude: number }>;
  description: string;
}

const campusLocations: CampusLocation[] = [
  // Accommodation Colleges
  {
    id: 1,
    name: 'Glenn College',
    description: 'Student accommodation with modern facilities',
    category: 'accommodation',
    coordinate: { latitude: -37.723993, longitude: 145.043601 },
    icon: '🏠',
    openDayInfo: 'Tour available: 10AM, 2PM, 4PM'
  },
  {
    id: 2,
    name: 'Menzies College',
    description: 'Student accommodation with dining facilities',
    category: 'accommodation',
    coordinate: { latitude: -37.724365, longitude: 145.045280 },
    icon: '🏠',
    openDayInfo: 'Tour available: 11AM, 3PM'
  },
  {
    id: 3,
    name: 'Chisholm College',
    description: 'Student accommodation with study spaces',
    category: 'accommodation',
    coordinate: { latitude: -37.723500, longitude: 145.044500 },
    icon: '🏠',
    openDayInfo: 'Tour available: 9AM, 1PM, 5PM'
  },
  
  // Main Buildings
  {
    id: 4,
    name: 'Agora',
    description: 'Central hub with food, shops, and student services',
    category: 'building',
    coordinate: { latitude: -37.721837, longitude: 145.048825 },
    icon: '🏢',
    openDayInfo: 'Information desk open all day'
  },
  {
    id: 5,
    name: 'Borchardt Library',
    description: 'Main library with study spaces and resources',
    category: 'building',
    coordinate: { latitude: -37.722434, longitude: 145.048223 },
    icon: '📚',
    openDayInfo: 'Guided tours: 10AM, 2PM'
  },
  {
    id: 6,
    name: 'Union Hall',
    description: 'Event and orientation hall',
    category: 'building',
    coordinate: { latitude: -37.721408, longitude: 145.050462 },
    icon: '🎭',
    openDayInfo: 'Welcome ceremony: 9AM'
  },
  {
    id: 7,
    name: 'Moat Theatre',
    description: 'Theatre and performance venue',
    category: 'building',
    coordinate: { latitude: -37.721548, longitude: 145.049951 },
    icon: '🎭',
    openDayInfo: 'Performance showcase: 3PM'
  },
  
  // CSIT Buildings
  {
    id: 8,
    name: 'Physical Sciences Building',
    description: 'Computer Science and IT facilities',
    category: 'building',
    coordinate: { latitude: -37.722000, longitude: 145.049000 },
    icon: '💻',
    openDayInfo: 'CSIT demo sessions: 11AM, 3PM'
  },
  {
    id: 9,
    name: 'Engineering Building',
    description: 'Engineering and technology facilities',
    category: 'building',
    coordinate: { latitude: -37.722500, longitude: 145.049500 },
    icon: '⚙️',
    openDayInfo: 'Engineering workshops: 1PM, 4PM'
  },
  
  // Health Sciences
  {
    id: 10,
    name: 'Health Sciences Building',
    description: 'Nursing, physiotherapy, and health sciences',
    category: 'building',
    coordinate: { latitude: -37.721500, longitude: 145.047500 },
    icon: '🏥',
    openDayInfo: 'Health sciences demo: 10AM, 2PM'
  },
  
  // Law and Arts
  {
    id: 11,
    name: 'Law Building',
    description: 'Law school and legal studies',
    category: 'building',
    coordinate: { latitude: -37.720500, longitude: 145.048500 },
    icon: '⚖️',
    openDayInfo: 'Law school tour: 11AM, 3PM'
  },
  {
    id: 12,
    name: 'Humanities Building',
    description: 'Arts, humanities, and social sciences',
    category: 'building',
    coordinate: { latitude: -37.720000, longitude: 145.049000 },
    icon: '🎨',
    openDayInfo: 'Arts showcase: 2PM, 4PM'
  },
  
  // Facilities
  {
    id: 13,
    name: 'Sports Centre',
    description: 'Sports and recreation facilities',
    category: 'facility',
    coordinate: { latitude: -37.726112, longitude: 145.051724 },
    icon: '🏃‍♂️',
    openDayInfo: 'Sports activities: 10AM-4PM'
  },
  {
    id: 14,
    name: 'Wildlife Sanctuary',
    description: 'Nature reserve and wildlife sanctuary',
    category: 'facility',
    coordinate: { latitude: -37.724825, longitude: 145.056798 },
    icon: '🦘',
    openDayInfo: 'Guided nature walk: 1PM'
  },
  {
    id: 15,
    name: 'Bus Interchange',
    description: 'Main bus interchange',
    category: 'facility',
    coordinate: { latitude: -37.719991, longitude: 145.046688 },
    icon: '🚌',
    openDayInfo: 'Shuttle service available'
  }
];

const campusRoutes: CampusRoute[] = [
  {
    id: 1,
    name: 'Health Sciences Route',
    color: '#FF6B6B',
    coordinates: [
      { latitude: -37.721500, longitude: 145.047500 }, // Health Sciences
      { latitude: -37.721837, longitude: 145.048825 }, // Agora
      { latitude: -37.722434, longitude: 145.048223 }, // Library
      { latitude: -37.726112, longitude: 145.051724 }  // Sports Centre
    ],
    description: 'Route for health sciences students'
  },
  {
    id: 2,
    name: 'CSIT Route',
    color: '#4ECDC4',
    coordinates: [
      { latitude: -37.722000, longitude: 145.049000 }, // Physical Sciences
      { latitude: -37.722500, longitude: 145.049500 }, // Engineering
      { latitude: -37.721837, longitude: 145.048825 }, // Agora
      { latitude: -37.722434, longitude: 145.048223 }  // Library
    ],
    description: 'Route for computer science and IT students'
  },
  {
    id: 3,
    name: 'Law Route',
    color: '#45B7D1',
    coordinates: [
      { latitude: -37.720500, longitude: 145.048500 }, // Law Building
      { latitude: -37.721408, longitude: 145.050462 }, // Union Hall
      { latitude: -37.721837, longitude: 145.048825 }, // Agora
      { latitude: -37.722434, longitude: 145.048223 }  // Library
    ],
    description: 'Route for law students'
  },
  {
    id: 4,
    name: 'Arts Route',
    color: '#96CEB4',
    coordinates: [
      { latitude: -37.720000, longitude: 145.049000 }, // Humanities
      { latitude: -37.721548, longitude: 145.049951 }, // Moat Theatre
      { latitude: -37.721837, longitude: 145.048825 }, // Agora
      { latitude: -37.722434, longitude: 145.048223 }  // Library
    ],
    description: 'Route for arts and humanities students'
  }
];

// Import MapViewComponent only for native platforms
let MapViewComponent: React.ComponentType<any> | null = null;
if (Platform.OS !== 'web') {
  try {
    MapViewComponent = require('./MapViewComponent').default;
  } catch (error) {
    console.warn('MapViewComponent not available:', error);
  }
}

export default function MapScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showRoutes, setShowRoutes] = useState(true);

  const filteredLocations = selectedCategory 
    ? campusLocations.filter(location => location.category === selectedCategory)
    : campusLocations;

  const getMarkerColor = (category: string) => {
    switch (category) {
      case 'accommodation': return '#FF6B6B';
      case 'building': return '#4ECDC4';
      case 'facility': return '#45B7D1';
      default: return '#96CEB4';
    }
  };

  // Web fallback
  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.webFallback}>
          <Text style={styles.webFallbackTitle}>🗺️ Campus Map</Text>
          <Text style={styles.webFallbackText}>
            Interactive campus map is available on mobile devices.
          </Text>
          <Text style={styles.webFallbackSubtext}>
            Please use the Expo Go app on your phone to view the interactive map.
          </Text>
          
          {/* Show campus locations as a list for web */}
          <View style={styles.webLocationsList}>
            <Text style={styles.webLocationsTitle}>Campus Locations:</Text>
            {campusLocations.map((location) => (
              <View key={location.id} style={styles.webLocationItem}>
                <Text style={styles.webLocationIcon}>{location.icon}</Text>
                <View style={styles.webLocationInfo}>
                  <Text style={styles.webLocationName}>{location.name}</Text>
                  <Text style={styles.webLocationDescription}>{location.description}</Text>
                  {location.openDayInfo && (
                    <Text style={styles.webLocationOpenDay}>{location.openDayInfo}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Mobile view
  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.filterButton, !selectedCategory && styles.activeFilter]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={[styles.filterText, !selectedCategory && styles.activeFilterText]}>
              All
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedCategory === 'accommodation' && styles.activeFilter]}
            onPress={() => setSelectedCategory('accommodation')}
          >
            <Text style={[styles.filterText, selectedCategory === 'accommodation' && styles.activeFilterText]}>
              🏠 Accommodation
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedCategory === 'building' && styles.activeFilter]}
            onPress={() => setSelectedCategory('building')}
          >
            <Text style={[styles.filterText, selectedCategory === 'building' && styles.activeFilterText]}>
              🏢 Buildings
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedCategory === 'facility' && styles.activeFilter]}
            onPress={() => setSelectedCategory('facility')}
          >
            <Text style={[styles.filterText, selectedCategory === 'facility' && styles.activeFilterText]}>
              🏃‍♂️ Facilities
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {MapViewComponent ? (
        <MapViewComponent 
          filteredLocations={filteredLocations}
          campusRoutes={campusRoutes}
          showRoutes={showRoutes}
          getMarkerColor={getMarkerColor}
        />
      ) : (
        <View style={styles.map}>
          <Text style={styles.errorText}>Map not available on this platform</Text>
        </View>
      )}

      <View style={styles.legendContainer}>
        <Text style={styles.legendTitle}>Campus Map Legend</Text>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#FF6B6B' }]} />
          <Text style={styles.legendText}>Accommodation</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#4ECDC4' }]} />
          <Text style={styles.legendText}>Buildings</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#45B7D1' }]} />
          <Text style={styles.legendText}>Facilities</Text>
        </View>
        <TouchableOpacity
          style={styles.routeToggle}
          onPress={() => setShowRoutes(!showRoutes)}
        >
          <Text style={styles.routeToggleText}>
            {showRoutes ? 'Hide' : 'Show'} Campus Routes
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webFallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  webFallbackTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#4ECDC4',
  },
  webFallbackText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    color: '#666',
  },
  webFallbackSubtext: {
    fontSize: 14,
    textAlign: 'center',
    color: '#999',
    marginBottom: 30,
  },
  webLocationsList: {
    width: '100%',
    maxWidth: 400,
  },
  webLocationsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  webLocationItem: {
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
  webLocationIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  webLocationInfo: {
    flex: 1,
  },
  webLocationName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  webLocationDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  webLocationOpenDay: {
    fontSize: 12,
    color: '#4ECDC4',
    fontWeight: 'bold',
  },
  filterContainer: {
    padding: 10,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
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
  map: {
    flex: 1,
  },
  errorText: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 18,
    color: '#666',
  },
  legendContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
  },
  routeToggle: {
    marginTop: 10,
    padding: 8,
    backgroundColor: '#4ECDC4',
    borderRadius: 5,
    alignItems: 'center',
  },
  routeToggleText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
});



