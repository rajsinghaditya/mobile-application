// app/(tabs)/map.tsx
// Map screen — displays all trip locations using platform-adaptive TripMapView

import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTripStore } from '@/store/tripStore';
import { useTheme } from '@/hooks/useTheme';
import { EmptyState } from '@/components/EmptyState';
import { TripMapView } from '@/components/TripMapView';
import { Trip } from '@/types';

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography } = useTheme();
  const { trips } = useTripStore();
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  const tripsWithLocation = trips.filter((t) => t.location);

  const handleViewTrip = useCallback(
    (trip: Trip) => {
      router.push(`/trip/${trip.id}`);
    },
    [router]
  );

  if (tripsWithLocation.length === 0) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, paddingTop: insets.top },
        ]}
      >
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
        </View>
        <EmptyState
          emoji="📍"
          title="No locations yet"
          description="Add GPS location when logging trips to see them pinned on the map."
        />
      </View>
    );
  }

  return (
    <TripMapView
      tripsWithLocation={tripsWithLocation}
      selectedTrip={selectedTrip}
      onSelectTrip={setSelectedTrip}
      onViewTrip={handleViewTrip}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
