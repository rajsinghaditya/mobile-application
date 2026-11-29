// src/components/TripMapView.tsx
// Native map component using react-native-maps (iOS Apple Maps / Android Google Maps)

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';
import { Trip } from '@/types';

interface TripMapViewProps {
  tripsWithLocation: Trip[];
  selectedTrip: Trip | null;
  onSelectTrip: (trip: Trip | null) => void;
  onViewTrip: (trip: Trip) => void;
}

export const TripMapView: React.FC<TripMapViewProps> = ({
  tripsWithLocation,
  selectedTrip,
  onSelectTrip,
  onViewTrip,
}) => {
  const insets = useSafeAreaInsets();
  const { colors, spacing, radius, typography } = useTheme();

  const latitudes = tripsWithLocation.map((t) => t.location!.latitude);
  const longitudes = tripsWithLocation.map((t) => t.location!.longitude);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLng = Math.min(...longitudes);
  const maxLng = Math.max(...longitudes);

  const initialRegion = {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: Math.max((maxLat - minLat) * 1.5, 0.05),
    longitudeDelta: Math.max((maxLng - minLng) * 1.5, 0.05),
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

      {/* Native Map View */}
      <MapView
        style={StyleSheet.absoluteFillObject}
        initialRegion={initialRegion}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        showsUserLocation
        showsMyLocationButton
        onPress={() => onSelectTrip(null)}
      >
        {tripsWithLocation.map((trip) => (
          <Marker
            key={trip.id}
            coordinate={{
              latitude: trip.location!.latitude,
              longitude: trip.location!.longitude,
            }}
            onPress={() => onSelectTrip(trip)}
          >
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
            onPress={() => onViewTrip(selectedTrip)}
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
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  floatingHeader: { position: 'absolute', left: 0, right: 0, zIndex: 10 },
  markerContainer: { alignItems: 'center', justifyContent: 'center' },
  markerEmoji: { fontSize: 20 },
  selectedCard: { position: 'absolute', left: 0, right: 0 },
  viewButton: { alignItems: 'center' },
  viewButtonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
