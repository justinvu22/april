import React, { useEffect, useState } from 'react';
import {
    Alert,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Conditional imports for camera
let Camera: any = null;
let BarCodeScanner: any = null;

if (Platform.OS !== 'web') {
  const ExpoCamera = require('expo-camera');
  const ExpoBarCodeScanner = require('expo-barcode-scanner');
  Camera = ExpoCamera.Camera;
  BarCodeScanner = ExpoBarCodeScanner.BarCodeScanner;
}

interface QRCodeLocation {
  id: number;
  name: string;
  description: string;
  qrCode: string;
  coordinate: {
    latitude: number;
    longitude: number;
  };
  category: 'academic' | 'social' | 'facility' | 'landmark';
  points: number;
  hint: string;
}

interface ScavengerHuntProgress {
  completedLocations: number[];
  totalPoints: number;
  currentStreak: number;
  badges: string[];
}

const qrCodeLocations: QRCodeLocation[] = [
  {
    id: 1,
    name: 'Agora Central Hub',
    description: 'Scan the QR code at the main information desk',
    qrCode: 'AGORA_MAIN_001',
    coordinate: { latitude: -37.721837, longitude: 145.048825 },
    category: 'social',
    points: 50,
    hint: 'Look for the information desk near the food court'
  },
  {
    id: 2,
    name: 'Borchardt Library',
    description: 'Find the QR code in the main reading area',
    qrCode: 'LIBRARY_MAIN_002',
    coordinate: { latitude: -37.722434, longitude: 145.048223 },
    category: 'academic',
    points: 75,
    hint: 'Check the entrance near the help desk'
  },
  {
    id: 3,
    name: 'Glenn College',
    description: 'Scan the QR code at the college entrance',
    qrCode: 'GLENN_COLLEGE_003',
    coordinate: { latitude: -37.723993, longitude: 145.043601 },
    category: 'facility',
    points: 60,
    hint: 'Look for the college sign at the main entrance'
  },
  {
    id: 4,
    name: 'Sports Centre',
    description: 'Find the QR code at the gym entrance',
    qrCode: 'SPORTS_CENTRE_004',
    coordinate: { latitude: -37.726112, longitude: 145.051724 },
    category: 'facility',
    points: 40,
    hint: 'Check the main gym entrance'
  },
  {
    id: 5,
    name: 'Moat Theatre',
    description: 'Scan the QR code in the theatre lobby',
    qrCode: 'MOAT_THEATRE_005',
    coordinate: { latitude: -37.721548, longitude: 145.049951 },
    category: 'landmark',
    points: 80,
    hint: 'Look for the QR code near the ticket booth'
  },
  {
    id: 6,
    name: 'Physical Sciences Building',
    description: 'Find the QR code in the CSIT lab area',
    qrCode: 'CSIT_LAB_006',
    coordinate: { latitude: -37.722000, longitude: 145.049000 },
    category: 'academic',
    points: 100,
    hint: 'Check the computer lab entrance'
  },
  {
    id: 7,
    name: 'Health Sciences Building',
    description: 'Scan the QR code in the nursing simulation lab',
    qrCode: 'HEALTH_LAB_007',
    coordinate: { latitude: -37.721500, longitude: 145.047500 },
    category: 'academic',
    points: 90,
    hint: 'Look for the simulation lab entrance'
  },
  {
    id: 8,
    name: 'Wildlife Sanctuary',
    description: 'Find the QR code at the sanctuary entrance',
    qrCode: 'WILDLIFE_ENTRANCE_008',
    coordinate: { latitude: -37.724825, longitude: 145.056798 },
    category: 'landmark',
    points: 70,
    hint: 'Check the main sanctuary gate'
  }
];

const badges = [
  { id: 'first_scan', name: 'First Steps', description: 'Complete your first QR scan', icon: '🥇' },
  { id: 'explorer', name: 'Campus Explorer', description: 'Visit 5 different locations', icon: '🗺️' },
  { id: 'academic', name: 'Academic Pioneer', description: 'Complete all academic locations', icon: '📚' },
  { id: 'social', name: 'Social Butterfly', description: 'Complete all social locations', icon: '🦋' },
  { id: 'master', name: 'Campus Master', description: 'Complete all locations', icon: '👑' },
  { id: 'streak', name: 'Streak Master', description: 'Complete 3 locations in a row', icon: '🔥' }
];

export default function OrientationScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [progress, setProgress] = useState<ScavengerHuntProgress>({
    completedLocations: [],
    totalPoints: 0,
    currentStreak: 0,
    badges: []
  });
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [newBadge, setNewBadge] = useState<any>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      (async () => {
        const { status } = await Camera.requestCameraPermissionsAsync();
        setHasPermission(status === 'granted');
      })();
    } else {
      setHasPermission(false);
    }
  }, []);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    setShowScanner(false);

    const location = qrCodeLocations.find(loc => loc.qrCode === data);
    
    if (location) {
      if (progress.completedLocations.includes(location.id)) {
        Alert.alert('Already Scanned', 'You have already scanned this QR code!');
      } else {
        const newCompletedLocations = [...progress.completedLocations, location.id];
        const newTotalPoints = progress.totalPoints + location.points;
        const newStreak = progress.currentStreak + 1;
        
        const newProgress = {
          ...progress,
          completedLocations: newCompletedLocations,
          totalPoints: newTotalPoints,
          currentStreak: newStreak
        };

        // Check for badges
        const earnedBadges = checkBadges(newProgress);
        if (earnedBadges.length > 0) {
          setNewBadge(earnedBadges[0]);
          setShowBadgeModal(true);
          newProgress.badges = [...newProgress.badges, ...earnedBadges.map(b => b.id)];
        }

        setProgress(newProgress);
        
        Alert.alert(
          'Success! 🎉',
          `You found ${location.name}!\n+${location.points} points\n\n${location.description}`,
          [{ text: 'Continue', onPress: () => setScanned(false) }]
        );
      }
    } else {
      Alert.alert('Invalid QR Code', 'This QR code is not part of the scavenger hunt.');
    }
  };

  const checkBadges = (currentProgress: ScavengerHuntProgress) => {
    const earnedBadges = [];
    
    // First scan badge
    if (currentProgress.completedLocations.length === 1 && !currentProgress.badges.includes('first_scan')) {
      const badge = badges.find(b => b.id === 'first_scan');
      if (badge) earnedBadges.push(badge);
    }
    
    // Explorer badge
    if (currentProgress.completedLocations.length >= 5 && !currentProgress.badges.includes('explorer')) {
      const badge = badges.find(b => b.id === 'explorer');
      if (badge) earnedBadges.push(badge);
    }
    
    // Academic badge
    const academicLocations = qrCodeLocations.filter(loc => loc.category === 'academic');
    const completedAcademic = academicLocations.every(loc => 
      currentProgress.completedLocations.includes(loc.id)
    );
    if (completedAcademic && !currentProgress.badges.includes('academic')) {
      const badge = badges.find(b => b.id === 'academic');
      if (badge) earnedBadges.push(badge);
    }
    
    // Social badge
    const socialLocations = qrCodeLocations.filter(loc => loc.category === 'social');
    const completedSocial = socialLocations.every(loc => 
      currentProgress.completedLocations.includes(loc.id)
    );
    if (completedSocial && !currentProgress.badges.includes('social')) {
      const badge = badges.find(b => b.id === 'social');
      if (badge) earnedBadges.push(badge);
    }
    
    // Master badge
    if (currentProgress.completedLocations.length === qrCodeLocations.length && !currentProgress.badges.includes('master')) {
      const badge = badges.find(b => b.id === 'master');
      if (badge) earnedBadges.push(badge);
    }
    
    // Streak badge
    if (currentProgress.currentStreak >= 3 && !currentProgress.badges.includes('streak')) {
      const badge = badges.find(b => b.id === 'streak');
      if (badge) earnedBadges.push(badge);
    }
    
    return earnedBadges;
  };

  const getProgressPercentage = () => {
    return (progress.completedLocations.length / qrCodeLocations.length) * 100;
  };

  const getCompletedLocation = (locationId: number) => {
    return progress.completedLocations.includes(locationId);
  };

  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.header}>
            <Text style={styles.title}>🎯 Campus Scavenger Hunt</Text>
            <Text style={styles.subtitle}>Explore La Trobe University and collect QR codes!</Text>
          </View>
          
          <View style={styles.webFallback}>
            <Text style={styles.webFallbackTitle}>📱 Mobile Only Feature</Text>
            <Text style={styles.webFallbackText}>
              The QR Code Scavenger Hunt is available on mobile devices only.
            </Text>
            <Text style={styles.webFallbackSubtext}>
              Please use the Expo Go app on your phone to access this feature.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (hasPermission === null) {
    return <View style={styles.container}><Text>Requesting camera permission...</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.container}><Text>No access to camera</Text></View>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🎯 Campus Scavenger Hunt</Text>
          <Text style={styles.subtitle}>Explore La Trobe University and collect QR codes!</Text>
        </View>

        {/* Progress Section */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Your Progress</Text>
            <Text style={styles.progressText}>
              {progress.completedLocations.length} / {qrCodeLocations.length} locations
            </Text>
          </View>
          
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${getProgressPercentage()}%` }
              ]} 
            />
          </View>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{progress.totalPoints}</Text>
              <Text style={styles.statLabel}>Total Points</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{progress.currentStreak}</Text>
              <Text style={styles.statLabel}>Current Streak</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{progress.badges.length}</Text>
              <Text style={styles.statLabel}>Badges Earned</Text>
            </View>
          </View>
        </View>

        {/* Scan Button */}
        <TouchableOpacity 
          style={styles.scanButton}
          onPress={() => setShowScanner(true)}
        >
          <Text style={styles.scanButtonText}>📱 Scan QR Code</Text>
        </TouchableOpacity>

        {/* Locations List */}
        <View style={styles.locationsSection}>
          <Text style={styles.sectionTitle}>QR Code Locations</Text>
          {qrCodeLocations.map((location) => (
            <View 
              key={location.id} 
              style={[
                styles.locationCard,
                getCompletedLocation(location.id) && styles.completedCard
              ]}
            >
              <View style={styles.locationHeader}>
                <Text style={styles.locationName}>
                  {getCompletedLocation(location.id) ? '✅ ' : '📍 '}
                  {location.name}
                </Text>
                <Text style={styles.locationPoints}>+{location.points} pts</Text>
              </View>
              <Text style={styles.locationDescription}>{location.description}</Text>
              <Text style={styles.locationHint}>💡 Hint: {location.hint}</Text>
            </View>
          ))}
        </View>

        {/* Badges Section */}
        <View style={styles.badgesSection}>
          <Text style={styles.sectionTitle}>🏆 Badges</Text>
          <View style={styles.badgesGrid}>
            {badges.map((badge) => (
              <View 
                key={badge.id} 
                style={[
                  styles.badgeCard,
                  progress.badges.includes(badge.id) && styles.earnedBadge
                ]}
              >
                <Text style={styles.badgeIcon}>{badge.icon}</Text>
                <Text style={styles.badgeName}>{badge.name}</Text>
                <Text style={styles.badgeDescription}>{badge.description}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* QR Scanner Modal */}
      <Modal visible={showScanner} animationType="slide">
        <View style={styles.scannerContainer}>
          <BarCodeScanner
            style={styles.camera}
            onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          >
            <View style={styles.scannerOverlay}>
              <View style={styles.scannerFrame} />
            </View>
            <View style={styles.scannerButtons}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowScanner(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </BarCodeScanner>
        </View>
      </Modal>

      {/* Badge Earned Modal */}
      <Modal visible={showBadgeModal} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.badgeModal}>
            <Text style={styles.badgeModalIcon}>{newBadge?.icon}</Text>
            <Text style={styles.badgeModalTitle}>Badge Earned!</Text>
            <Text style={styles.badgeModalName}>{newBadge?.name}</Text>
            <Text style={styles.badgeModalDescription}>{newBadge?.description}</Text>
            <TouchableOpacity 
              style={styles.modalButton}
              onPress={() => setShowBadgeModal(false)}
            >
              <Text style={styles.modalButtonText}>Awesome!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  webFallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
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
  },
  progressSection: {
    padding: 20,
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressText: {
    fontSize: 14,
    color: '#666',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 15,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  scanButton: {
    backgroundColor: '#4ECDC4',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  scanButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  locationsSection: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  locationCard: {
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
  completedCard: {
    backgroundColor: '#E8F5E8',
    borderColor: '#4ECDC4',
    borderWidth: 2,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  locationName: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  locationPoints: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  locationDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  locationHint: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  badgesSection: {
    padding: 15,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeCard: {
    width: '48%',
    backgroundColor: '#F0F0F0',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: 'center',
    opacity: 0.5,
  },
  earnedBadge: {
    backgroundColor: '#FFF3CD',
    borderColor: '#FFC107',
    borderWidth: 2,
    opacity: 1,
  },
  badgeIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  badgeDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  scannerContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  scannerOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerFrame: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: '#4ECDC4',
    backgroundColor: 'transparent',
  },
  scannerButtons: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeModal: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    margin: 20,
  },
  badgeModalIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  badgeModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4ECDC4',
    marginBottom: 5,
  },
  badgeModalName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  badgeModalDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 20,
  },
  modalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
