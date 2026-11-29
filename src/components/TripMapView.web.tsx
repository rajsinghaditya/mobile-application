// src/components/TripMapView.web.tsx
// Web fallback for TripMapView — avoids importing native-only react-native-maps on web

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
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
  onViewTrip,
}) => {
  const insets = useSafeAreaInsets();
  const { colors, spacing, radius, typography } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <View
        style={{
          backgroundColor: colors.headerBackground,
          paddingHorizontal: spacing[4],
          paddingTop: spacing[4],
          paddingBottom: spacing[4],
        }}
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
        <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.sm, marginTop: 4 }}>
          {tripsWithLocation.length} location{tripsWithLocation.length !== 1 ? 's' : ''} pinned
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing[4] }}>
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: radius.xl,
            padding: spacing[5],
            alignItems: 'center',
            marginBottom: spacing[4],
          }}
        >
          <Text style={{ fontSize: 48, marginBottom: spacing[3] }}>🗺️</Text>
          <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.base, textAlign: 'center' }}>
            Interactive map pins are rendered on iOS and Android via react-native-maps.{'\n'}
            Your trips with GPS coordinates:
          </Text>
        </View>

        {tripsWithLocation.map((trip) => (
          <TouchableOpacity
            key={trip.id}
            onPress={() => onViewTrip(trip)}
            style={{
              backgroundColor: colors.surface,
              borderRadius: radius.lg,
              padding: spacing[4],
              marginBottom: spacing[3],
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 24, marginRight: spacing[3] }}>📍</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontWeight: '600', fontSize: typography.fontSize.base }}>
                {trip.title}
              </Text>
              <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.sm, marginTop: 2 }}>
                {trip.location?.city
                  ? `${trip.location.city}, ${trip.location.country}`
                  : `${trip.location!.latitude.toFixed(4)}, ${trip.location!.longitude.toFixed(4)}`}
              </Text>
            </View>
            <Text style={{ color: colors.textTertiary, fontSize: 18 }}>→</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});
