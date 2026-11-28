// app/(tabs)/map.tsx
// Map screen — displays all trip locations as pins on a map

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import MapView, { Marker, Callout, PROVIDER_GOOGLE } from 'react-native-maps';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTripStore } from '@/store/tripStore';
import { useTheme } from '@/hooks/useTheme';
import { EmptyState } from '@/components/EmptyState';
import { Trip } from '@/types';

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, spacing, radius, typography } = useTheme();
  const { trips } = useTripStore();
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  // Filter trips that have location data
  const tripsWithLocation = trips.filter((t) => t.location);

  const handleMarkerPress = useCallback((trip: Trip) => {
    setSelectedTrip(trip);
  }, []);

  const handleViewTrip = useCallback(() => {
    if (selectedTrip) {
      router.push(`/trip/${selectedTrip.id}`);
    }
  }, [selectedTrip, router]);

  if (tripsWithLocation.length === 0) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, paddingTop: insets.top },
        ]}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: colors.headerBackground,
              paddingHorizontal: spacing[4],
              paddingTop: spacing[4],
              paddingBottom: spacing[4],
            },
          ]}
        >
          <Text
            style={{
              color: colors.text,
              fontSize: typography.fontSize['2xl'],
              fontWeight: typography.fontWeight.bold,
            }}
          >
            Trip Map 🗺️
          </Text>
        </View>
        <EmptyState
          emoji="📍"
          title="No locations yet"
          description="Add GPS location when logging trips to see them pinned on the map."
        />
      </View>
    );
  }

  // Calculate initial region to fit all markers
  const latitudes = tripsWithLocation.map((t) => t.location!.latitude);
  const longitudes = tripsWithLocation.map((t) => t.location!.longitude);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLng = Math.min(...longitudes);
  const maxLng = Math.max(...longitudes);
  const latDelta = Math.max((maxLat - minLat) * 1.5, 0.05);
  const lngDelta = Math.max((maxLng - minLng) * 1.5, 0.05);

  const initialRegion = {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: latDelta,
    longitudeDelta: lngDelta,
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Floating Header */}
      <View
        style={[
          styles.floatingHeader,
          {
            backgroundColor: colors.surface,
            margin: spacing[4],
            borderRadius: radius.xl,
            padding: spacing[4],
            top: insets.top + spacing[2],
            ...Platform.select({
              ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.12,
                shadowRadius: 8,
              },
              android: { elevation: 6 },
            }),
          },
        ]}
      >
        <Text
          style={{
            color: colors.text,
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
          }}
        >
          Trip Map 🗺️
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.sm, marginTop: 2 }}>
          {tripsWithLocation.length} location{tripsWithLocation.length !== 1 ? 's' : ''} pinned
        </Text>
      </View>

      {/* Map View */}
      <MapView
        style={StyleSheet.absoluteFillObject}
        initialRegion={initialRegion}
        // Use Google Maps on Android, Apple Maps on iOS (platform-specific)
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        showsUserLocation
        showsMyLocationButton
        onPress={() => setSelectedTrip(null)}
      >
        {tripsWithLocation.map((trip) => (
          <Marker
            key={trip.id}
            coordinate={{
              latitude: trip.location!.latitude,
              longitude: trip.location!.longitude,
            }}
            onPress={() => handleMarkerPress(trip)}
          >
            {/* Custom marker */}
            <View
              style={[
                styles.markerContainer,
                {
                  backgroundColor: selectedTrip?.id === trip.id ? colors.primary : colors.accent,
                  borderRadius: radius.lg,
                  padding: spacing[2],
                  ...Platform.select({
                    ios: {
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.3,
                      shadowRadius: 4,
                    },
                    android: { elevation: 4 },
                  }),
                },
              ]}
            >
              <Text style={styles.markerEmoji}>📍</Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Selected trip card */}
      {selectedTrip && (
        <View
          style={[
            styles.selectedCard,
            {
              backgroundColor: colors.surface,
              borderRadius: radius.xl,
              padding: spacing[4],
              margin: spacing[4],
              bottom: insets.bottom + spacing[4],
              ...Platform.select({
                ios: {
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: -2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                },
                android: { elevation: 8 },
              }),
            },
          ]}
        >
          <Text
            style={{
              color: colors.text,
              fontSize: typography.fontSize.lg,
              fontWeight: typography.fontWeight.semibold,
            }}
          >
            {selectedTrip.title}
          </Text>
          {selectedTrip.location?.city && (
            <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.sm, marginTop: 4 }}>
              📍 {selectedTrip.location.city}, {selectedTrip.location.country}
            </Text>
          )}
          <TouchableOpacity
            onPress={handleViewTrip}
            style={[
              styles.viewButton,
              {
                backgroundColor: colors.primary,
                borderRadius: radius.lg,
                paddingVertical: spacing[2],
                marginTop: spacing[3],
              },
            ]}
          >
            <Text style={styles.viewButtonText}>View Trip Details →</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {},
  floatingHeader: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerEmoji: {
    fontSize: 20,
  },
  selectedCard: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  viewButton: {
    alignItems: 'center',
  },
  viewButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
