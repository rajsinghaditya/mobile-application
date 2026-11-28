// app/trip/[id].tsx
// Trip Detail screen — full view of a single trip

import React, { useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  Linking,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTripStore } from '@/store/tripStore';
import { useTheme } from '@/hooks/useTheme';
import { useHaptics } from '@/hooks/useHaptics';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/Button';
import { formatDateTime, getRelativeTime } from '@/utils/dateUtils';
import { getMoodEmoji, getMoodLabel, getMoodColor } from '@/utils/tripUtils';

export default function TripDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, spacing, radius, typography } = useTheme();
  const { getTripById, deleteTrip, toggleFavorite } = useTripStore();
  const { heavyImpact, selectionChanged, successNotification } = useHaptics();

  const trip = getTripById(id);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleEdit = useCallback(() => {
    router.push(`/trip/edit?id=${id}`);
  }, [id, router]);

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete Trip',
      `Are you sure you want to delete "${trip?.title}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await heavyImpact();
            await deleteTrip(id);
            router.back();
          },
        },
      ]
    );
  }, [id, trip, deleteTrip, heavyImpact, router]);

  const handleFavoriteToggle = useCallback(async () => {
    await selectionChanged();
    await toggleFavorite(id);
  }, [id, toggleFavorite, selectionChanged]);

  const handleOpenMaps = useCallback(() => {
    if (!trip?.location) return;
    const { latitude, longitude } = trip.location;
    const label = trip.location.address ?? trip.title;
    const url = Platform.select({
      ios: `maps:0,0?q=${encodeURIComponent(label)}&ll=${latitude},${longitude}`,
      android: `geo:${latitude},${longitude}?q=${encodeURIComponent(label)}`,
    });
    if (url) Linking.openURL(url);
  }, [trip]);

  const handleViewPhoto = useCallback(() => {
    if (trip?.photoUri) {
      router.push(`/image-viewer?uri=${encodeURIComponent(trip.photoUri)}&title=${encodeURIComponent(trip.title)}`);
    }
  }, [trip, router]);

  if (!trip) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <EmptyState
          emoji="🤔"
          title="Trip not found"
          description="This trip may have been deleted."
          actionLabel="Go Back"
          onAction={handleBack}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing[8] }}
      >
        {/* Hero Photo or Gradient Header */}
        <View style={styles.hero}>
          {trip.photoUri ? (
            <TouchableOpacity onPress={handleViewPhoto} activeOpacity={0.9}>
              <Image
                source={{ uri: trip.photoUri }}
                style={styles.heroPhoto}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ) : (
            <View
              style={[
                styles.heroGradient,
                { backgroundColor: colors.primary },
              ]}
            />
          )}

          {/* Back and action buttons overlay */}
          <View
            style={[
              styles.headerOverlay,
              { paddingTop: insets.top + spacing[2], paddingHorizontal: spacing[4] },
            ]}
          >
            <TouchableOpacity
              onPress={handleBack}
              style={[
                styles.iconButton,
                { backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: radius.full },
              ]}
            >
              <Text style={styles.iconButtonText}>←</Text>
            </TouchableOpacity>

            <View style={styles.headerActions}>
              <TouchableOpacity
                onPress={handleFavoriteToggle}
                style={[
                  styles.iconButton,
                  { backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: radius.full, marginRight: spacing[2] },
                ]}
              >
                <Text style={styles.iconButtonText}>{trip.isFavorite ? '❤️' : '🤍'}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleEdit}
                style={[
                  styles.iconButton,
                  { backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: radius.full },
                ]}
              >
                <Text style={styles.iconButtonText}>✏️</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={[styles.content, { padding: spacing[5] }]}>
          {/* Mood badge */}
          {trip.mood && (
            <View
              style={[
                styles.moodBadge,
                {
                  backgroundColor: getMoodColor(trip.mood) + '20',
                  borderRadius: radius.full,
                  paddingHorizontal: spacing[3],
                  paddingVertical: spacing[1],
                  alignSelf: 'flex-start',
                  marginBottom: spacing[3],
                },
              ]}
            >
              <Text style={{ color: getMoodColor(trip.mood), fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.medium }}>
                {getMoodEmoji(trip.mood)} {getMoodLabel(trip.mood)}
              </Text>
            </View>
          )}

          {/* Title */}
          <Text
            style={[
              styles.title,
              {
                color: colors.text,
                fontSize: typography.fontSize['3xl'],
                fontWeight: typography.fontWeight.bold,
                lineHeight: 36,
              },
            ]}
          >
            {trip.title}
          </Text>

          {/* Timestamps */}
          <Text
            style={[
              styles.timestamp,
              {
                color: colors.textTertiary,
                fontSize: typography.fontSize.sm,
                marginTop: spacing[2],
              },
            ]}
          >
            {getRelativeTime(trip.createdAt)} · {formatDateTime(trip.createdAt)}
          </Text>

          {/* Location */}
          {trip.location && (
            <TouchableOpacity
              onPress={handleOpenMaps}
              style={[
                styles.locationCard,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderRadius: radius.lg,
                  padding: spacing[3],
                  marginTop: spacing[4],
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderColor: colors.border,
                  borderWidth: 1,
                },
              ]}
            >
              <Text style={{ fontSize: 24, marginRight: spacing[3] }}>📍</Text>
              <View style={{ flex: 1 }}>
                {trip.location.city && (
                  <Text style={{ color: colors.text, fontSize: typography.fontSize.base, fontWeight: typography.fontWeight.medium }}>
                    {trip.location.city}, {trip.location.country}
                  </Text>
                )}
                {trip.location.address && (
                  <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.sm, marginTop: 2 }}>
                    {trip.location.address}
                  </Text>
                )}
                <Text style={{ color: colors.textTertiary, fontSize: typography.fontSize.xs, marginTop: 4 }}>
                  {trip.location.latitude.toFixed(5)}, {trip.location.longitude.toFixed(5)}
                </Text>
              </View>
              <Text style={{ color: colors.textTertiary, fontSize: 16 }}>→</Text>
            </TouchableOpacity>
          )}

          {/* Notes */}
          {trip.notes ? (
            <View style={[styles.notesSection, { marginTop: spacing[5] }]}>
              <Text
                style={[
                  styles.sectionLabel,
                  {
                    color: colors.textSecondary,
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.semibold,
                    letterSpacing: 0.5,
                    textTransform: 'uppercase',
                    marginBottom: spacing[2],
                  },
                ]}
              >
                Notes
              </Text>
              <Text
                style={[
                  styles.notes,
                  {
                    color: colors.text,
                    fontSize: typography.fontSize.base,
                    lineHeight: 24,
                  },
                ]}
              >
                {trip.notes}
              </Text>
            </View>
          ) : null}

          {/* Tags */}
          {trip.tags.length > 0 && (
            <View style={[styles.tagsSection, { marginTop: spacing[5] }]}>
              <Text
                style={[
                  styles.sectionLabel,
                  {
                    color: colors.textSecondary,
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.semibold,
                    letterSpacing: 0.5,
                    textTransform: 'uppercase',
                    marginBottom: spacing[2],
                  },
                ]}
              >
                Tags
              </Text>
              <View style={styles.tagsRow}>
                {trip.tags.map((tag) => (
                  <View
                    key={tag}
                    style={[
                      styles.tag,
                      {
                        backgroundColor: colors.primary + '18',
                        borderRadius: radius.full,
                        paddingHorizontal: spacing[3],
                        paddingVertical: spacing[1],
                        marginRight: spacing[2],
                        marginBottom: spacing[2],
                      },
                    ]}
                  >
                    <Text style={{ color: colors.primary, fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.medium }}>
                      #{tag}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Updated timestamp */}
          {trip.updatedAt !== trip.createdAt && (
            <Text
              style={[
                styles.updatedAt,
                {
                  color: colors.textTertiary,
                  fontSize: typography.fontSize.xs,
                  marginTop: spacing[6],
                  textAlign: 'center',
                },
              ]}
            >
              Last updated {formatDateTime(trip.updatedAt)}
            </Text>
          )}

          {/* Delete button */}
          <View style={{ marginTop: spacing[8] }}>
            <Button
              title="🗑️ Delete Trip"
              onPress={handleDelete}
              variant="outline"
              fullWidth
              textStyle={{ color: colors.error }}
              style={{ borderColor: colors.error }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    height: 280,
    position: 'relative',
  },
  heroPhoto: {
    width: '100%',
    height: 280,
  },
  heroGradient: {
    width: '100%',
    height: 280,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerActions: {
    flexDirection: 'row',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  content: {},
  moodBadge: {},
  title: {},
  timestamp: {},
  locationCard: {},
  notesSection: {},
  sectionLabel: {},
  notes: {},
  tagsSection: {},
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {},
  updatedAt: {},
});
