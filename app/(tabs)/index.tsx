// app/(tabs)/index.tsx
// Home screen — displays the list of trips with search and filter

import React, { useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  RefreshControl,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTripStore } from '@/store/tripStore';
import { useTheme } from '@/hooks/useTheme';
import { TripCard } from '@/components/TripCard';
import { EmptyState } from '@/components/EmptyState';
import { SearchBar } from '@/components/SearchBar';
import { SkeletonCard } from '@/components/LoadingState';
import { Trip } from '@/types';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography } = useTheme();
  const {
    isLoading,
    filters,
    setFilters,
    getFilteredTrips,
    toggleFavorite,
    loadTrips,
  } = useTripStore();

  const trips = getFilteredTrips();
  const [refreshing, setRefreshing] = React.useState(false);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadTrips();
    setRefreshing(false);
  }, [loadTrips]);

  const handleTripPress = useCallback(
    (trip: Trip) => {
      router.push(`/trip/${trip.id}`);
    },
    [router]
  );

  const handleAddTrip = useCallback(() => {
    router.push('/trip/add');
  }, [router]);

  const renderTrip = useCallback(
    ({ item }: { item: Trip }) => (
      <TripCard
        trip={item}
        onPress={handleTripPress}
        onFavoriteToggle={toggleFavorite}
      />
    ),
    [handleTripPress, toggleFavorite]
  );

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={{ padding: spacing[4] }}>
          {[1, 2, 3].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </View>
      );
    }

    if (filters.searchQuery) {
      return (
        <EmptyState
          emoji="🔍"
          title="No trips found"
          description={`No trips match "${filters.searchQuery}". Try a different search term.`}
        />
      );
    }

    return (
      <EmptyState
        emoji="✈️"
        title="No trips yet"
        description="Start documenting your adventures! Tap the + button to log your first trip."
        actionLabel="Add My First Trip"
        onAction={handleAddTrip}
      />
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top,
        },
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
            paddingBottom: spacing[3],
            // Platform-specific header shadow
            ...Platform.select({
              ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.06,
                shadowRadius: 4,
              },
              android: { elevation: 2 },
            }),
          },
        ]}
      >
        <View style={styles.headerTitle}>
          <Text
            style={[
              styles.title,
              {
                color: colors.text,
                fontSize: typography.fontSize['2xl'],
                fontWeight: typography.fontWeight.bold,
              },
            ]}
          >
            Trip Journal
          </Text>
          <Text style={styles.worldEmoji}>🌍</Text>
        </View>
        {trips.length > 0 || filters.searchQuery ? (
          <Text
            style={[
              styles.subtitle,
              {
                color: colors.textSecondary,
                fontSize: typography.fontSize.sm,
              },
            ]}
          >
            {trips.length} {trips.length === 1 ? 'trip' : 'trips'} logged
          </Text>
        ) : null}

        {/* Sort filter chips */}
        <View style={[styles.filterRow, { marginTop: spacing[3] }]}>
          {(['newest', 'oldest', 'title', 'favorites'] as const).map((sort) => (
            <TouchableOpacity
              key={sort}
              onPress={() => setFilters({ sortBy: sort })}
              style={[
                styles.filterChip,
                {
                  backgroundColor:
                    filters.sortBy === sort ? colors.primary : colors.background,
                  borderColor:
                    filters.sortBy === sort ? colors.primary : colors.border,
                  paddingHorizontal: spacing[3],
                  paddingVertical: spacing[1],
                  borderRadius: 999,
                  marginRight: spacing[2],
                  borderWidth: 1.5,
                },
              ]}
            >
              <Text
                style={{
                  color: filters.sortBy === sort ? '#fff' : colors.textSecondary,
                  fontSize: typography.fontSize.xs,
                  fontWeight: typography.fontWeight.medium,
                  textTransform: 'capitalize',
                }}
              >
                {sort === 'favorites' ? '❤️ Favorites' : sort.charAt(0).toUpperCase() + sort.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, { paddingHorizontal: spacing[4], paddingVertical: spacing[3] }]}>
        <SearchBar
          value={filters.searchQuery}
          onChangeText={(text) => setFilters({ searchQuery: text })}
        />
      </View>

      {/* Trip List */}
      <FlatList
        data={trips}
        renderItem={renderTrip}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.list,
          {
            paddingHorizontal: spacing[4],
            paddingBottom: insets.bottom + spacing[20],
          },
        ]}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        onPress={handleAddTrip}
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary,
            bottom: insets.bottom + spacing[6],
            right: spacing[4],
            ...Platform.select({
              ios: {
                shadowColor: colors.primary,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.4,
                shadowRadius: 8,
              },
              android: { elevation: 8 },
            }),
          },
        ]}
      >
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {},
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {},
  worldEmoji: {
    fontSize: 24,
    marginLeft: 8,
  },
  subtitle: {},
  filterRow: {
    flexDirection: 'row',
  },
  filterChip: {},
  searchContainer: {},
  list: {
    flexGrow: 1,
  },
  fab: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabIcon: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 32,
  },
});
