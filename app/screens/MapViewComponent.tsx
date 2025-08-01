import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

// Only import react-native-maps on native platforms
const MapView = Platform.OS !== 'web' ? require('react-native-maps').default : null;
const Marker = Platform.OS !== 'web' ? require('react-native-maps').Marker : null;
const Callout = Platform.OS !== 'web' ? require('react-native-maps').Callout : null;
const Polyline = Platform.OS !== 'web' ? require('react-native-maps').Polyline : null;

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

interface MapViewComponentProps {
  filteredLocations: CampusLocation[];
  campusRoutes: CampusRoute[];
  showRoutes: boolean;
  getMarkerColor: (category: string) => string;
}

export default function MapViewComponent({
  filteredLocations,
  campusRoutes,
  showRoutes,
  getMarkerColor
}: MapViewComponentProps) {
  // Web fallback - return null since MapScreen handles web display
  if (Platform.OS === 'web') {
    return null;
  }

  // Native platforms
  if (!MapView || !Marker || !Callout || !Polyline) {
    return (
      <View style={styles.map}>
        <Text style={styles.errorText}>Map not available on this platform</Text>
      </View>
    );
  }

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: -37.7210,
        longitude: 145.0480,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }}
    >
      {/* Campus Routes */}
      {showRoutes && campusRoutes.map((route) => (
        <Polyline
          key={route.id}
          coordinates={route.coordinates}
          strokeColor={route.color}
          strokeWidth={3}
          lineDashPattern={[5, 5]}
        />
      ))}

      {/* Campus Locations */}
      {filteredLocations.map((location) => (
        <Marker
          key={location.id}
          coordinate={location.coordinate}
          title={location.name}
          description={location.description}
          pinColor={getMarkerColor(location.category)}
        >
          <Callout>
            <View style={styles.calloutContainer}>
              <Text style={styles.calloutTitle}>
                {location.icon} {location.name}
              </Text>
              <Text style={styles.calloutDescription}>{location.description}</Text>
              {location.openDayInfo && (
                <Text style={styles.openDayInfo}>🎉 {location.openDayInfo}</Text>
              )}
            </View>
          </Callout>
        </Marker>
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  errorText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#666',
  },
  calloutContainer: {
    width: 200,
    padding: 10,
  },
  calloutTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  calloutDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  openDayInfo: {
    fontSize: 12,
    color: '#4ECDC4',
    fontWeight: 'bold',
  },
}); 