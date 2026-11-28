// src/components/TripCard.tsx
// Card component for displaying a trip summary in the list

import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Trip } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useHaptics } from '@/hooks/useHaptics';
import { formatDate } from '@/utils/dateUtils';
import { getMoodEmoji } from '@/utils/tripUtils';

interface TripCardProps {
  trip: Trip;
  onPress: (trip: Trip) => void;
  onFavoriteToggle?: (id: string) => void;
  compact?: boolean;
}

export const TripCard: React.FC<TripCardProps> = ({
  trip,
  onPress,
  onFavoriteToggle,
  compact = false,
}) => {
  const { colors, spacing, radius, typography } = useTheme();
  const { mediumImpact, selectionChanged } = useHaptics();

  const handlePress = async () => {
    await mediumImpact();
    onPress(trip);
  };

  const handleFavorite = async (e: any) => {
    e.stopPropagation();
    await selectionChanged();
    onFavoriteToggle?.(trip.id);
  };

  const shadowStyle = Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 6,
    },
    android: { elevation: 3 },
  });

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.85}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderRadius: radius.xl,
          borderColor: colors.cardBorder,
          marginBottom: spacing[3],
        },
        shadowStyle,
      ]}
    >
      {/* Trip photo */}
      {trip.photoUri && !compact && (
        <Image
          source={{ uri: trip.photoUri }}
          style={[styles.photo, { borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl }]}
          resizeMode="cover"
        />
      )}

      <View style={[styles.content, { padding: spacing[4] }]}>
        {/* Header row */}
        <View style={styles.headerRow}>
          {/* Mood emoji */}
          {trip.mood && (
            <Text style={styles.moodEmoji}>{getMoodEmoji(trip.mood)}</Text>
          )}

          {/* Title */}
          <Text
            style={[
              styles.title,
              {
                color: colors.text,
                fontSize: compact ? typography.fontSize.base : typography.fontSize.lg,
                fontWeight: typography.fontWeight.semibold,
                flex: 1,
              },
            ]}
            numberOfLines={1}
          >
            {trip.title}
          </Text>

          {/* Favorite button */}
          <TouchableOpacity onPress={handleFavorite} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.favoriteIcon}>{trip.isFavorite ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        {/* Location */}
        {trip.location && (
          <View style={[styles.locationRow, { marginTop: spacing[1] }]}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text
              style={[
                styles.locationText,
                { color: colors.textSecondary, fontSize: typography.fontSize.sm },
              ]}
              numberOfLines={1}
            >
              {trip.location.city && trip.location.country
                ? `${trip.location.city}, ${trip.location.country}`
                : trip.location.address ?? 'Location attached'}
            </Text>
          </View>
        )}

        {/* Notes preview */}
        {!compact && trip.notes && (
          <Text
            style={[
              styles.notes,
              {
                color: colors.textSecondary,
                fontSize: typography.fontSize.sm,
                marginTop: spacing[2],
                lineHeight: 20,
              },
            ]}
            numberOfLines={2}
          >
            {trip.notes}
          </Text>
        )}

        {/* Footer row */}
        <View style={[styles.footer, { marginTop: spacing[3] }]}>
          {/* Tags */}
          {trip.tags.length > 0 && (
            <View style={styles.tagsRow}>
              {trip.tags.slice(0, 2).map((tag) => (
                <View
                  key={tag}
                  style={[
                    styles.tag,
                    {
                      backgroundColor: colors.primary + '18',
                      borderRadius: radius.full,
                      paddingHorizontal: spacing[2],
                      paddingVertical: spacing[0.5],
                      marginRight: spacing[1],
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: colors.primary,
                      fontSize: typography.fontSize.xs,
                      fontWeight: typography.fontWeight.medium,
                    }}
                  >
                    {tag}
                  </Text>
                </View>
              ))}
              {trip.tags.length > 2 && (
                <Text style={{ color: colors.textTertiary, fontSize: typography.fontSize.xs }}>
                  +{trip.tags.length - 2}
                </Text>
              )}
            </View>
          )}

          {/* Date */}
          <Text
            style={[
              styles.date,
              { color: colors.textTertiary, fontSize: typography.fontSize.xs },
            ]}
          >
            {formatDate(trip.createdAt)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: 160,
  },
  content: {},
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 18,
    marginRight: 6,
  },
  title: {},
  favoriteIcon: {
    fontSize: 18,
    marginLeft: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  locationText: {},
  notes: {},
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  tag: {},
  date: {},
});
