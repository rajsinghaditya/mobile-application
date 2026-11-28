// app/trip/edit.tsx
// Edit Trip screen — pre-fills the form with existing trip data

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTripStore } from '@/store/tripStore';
import { useTheme } from '@/hooks/useTheme';
import { useHaptics } from '@/hooks/useHaptics';
import { useLocation } from '@/hooks/useLocation';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { PhotoPicker } from '@/components/PhotoPicker';
import { MoodSelector } from '@/components/MoodSelector';
import { TagInput } from '@/components/TagInput';
import { EmptyState } from '@/components/EmptyState';
import { validateTripTitle, validateTripNotes } from '@/utils/tripUtils';
import { TripMood, TripLocation } from '@/types';

export default function EditTripScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, spacing, radius, typography } = useTheme();
  const { getTripById, updateTrip } = useTripStore();
  const { successNotification, errorNotification } = useHaptics();
  const { location: newLocation, isLoading: locationLoading, error: locationError, fetchLocation } = useLocation();

  const trip = getTripById(id);

  // Form state — initialized from existing trip
  const [title, setTitle] = useState(trip?.title ?? '');
  const [notes, setNotes] = useState(trip?.notes ?? '');
  const [photoUri, setPhotoUri] = useState<string | undefined>(trip?.photoUri);
  const [mood, setMood] = useState<TripMood | undefined>(trip?.mood);
  const [tags, setTags] = useState<string[]>(trip?.tags ?? []);
  const [currentLocation, setCurrentLocation] = useState<TripLocation | undefined>(trip?.location);
  const [isSaving, setIsSaving] = useState(false);
  const [titleError, setTitleError] = useState<string | undefined>();
  const [notesError, setNotesError] = useState<string | undefined>();

  // Update location when new GPS fix is obtained
  useEffect(() => {
    if (newLocation) {
      setCurrentLocation(newLocation);
    }
  }, [newLocation]);

  if (!trip) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <EmptyState
          emoji="🤔"
          title="Trip not found"
          description="This trip may have been deleted."
          actionLabel="Go Back"
          onAction={() => router.back()}
        />
      </View>
    );
  }

  const handleSave = async () => {
    const titleErr = validateTripTitle(title);
    const notesErr = validateTripNotes(notes);

    if (titleErr || notesErr) {
      setTitleError(titleErr ?? undefined);
      setNotesError(notesErr ?? undefined);
      await errorNotification();
      return;
    }

    setIsSaving(true);
    try {
      await updateTrip(id, {
        title: title.trim(),
        notes: notes.trim(),
        photoUri,
        location: currentLocation,
        mood,
        tags,
      });

      await successNotification();
      router.back();
    } catch {
      await errorNotification();
      Alert.alert('Error', 'Failed to update trip. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.headerBackground,
            paddingTop: insets.top + spacing[2],
            paddingBottom: spacing[3],
            paddingHorizontal: spacing[4],
            borderBottomColor: colors.border,
            borderBottomWidth: 1,
          },
        ]}
      >
        <TouchableOpacity
          onPress={handleClose}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={[styles.cancelText, { color: colors.textSecondary }]}>✕ Cancel</Text>
        </TouchableOpacity>

        <Text
          style={[
            styles.headerTitle,
            {
              color: colors.text,
              fontSize: typography.fontSize.lg,
              fontWeight: typography.fontWeight.semibold,
            },
          ]}
        >
          Edit Trip ✏️
        </Text>

        <Button
          title="Update"
          onPress={handleSave}
          size="sm"
          isLoading={isSaving}
          disabled={!title.trim()}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.form,
          { padding: spacing[5], paddingBottom: insets.bottom + spacing[8] },
        ]}
      >
        {/* Photo */}
        <View style={{ marginBottom: spacing[5] }}>
          <Text
            style={[
              styles.fieldLabel,
              {
                color: colors.textSecondary,
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                marginBottom: spacing[2],
              },
            ]}
          >
            Trip Photo
          </Text>
          <PhotoPicker
            photoUri={photoUri}
            onPhotoSelected={setPhotoUri}
            onPhotoRemoved={() => setPhotoUri(undefined)}
          />
        </View>

        {/* Title */}
        <View style={{ marginBottom: spacing[4] }}>
          <Input
            label="Trip Title"
            required
            value={title}
            onChangeText={(text) => {
              setTitle(text);
              if (titleError) setTitleError(undefined);
            }}
            placeholder="e.g. Weekend in Paris"
            error={titleError}
            maxLength={100}
            autoCapitalize="words"
          />
        </View>

        {/* Notes */}
        <View style={{ marginBottom: spacing[4] }}>
          <Input
            label="Notes"
            value={notes}
            onChangeText={(text) => {
              setNotes(text);
              if (notesError) setNotesError(undefined);
            }}
            placeholder="Describe your adventure..."
            error={notesError}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            style={{ minHeight: 120, paddingTop: spacing[3] }}
            maxLength={2000}
          />
        </View>

        {/* Mood */}
        <View style={{ marginBottom: spacing[5] }}>
          <MoodSelector selected={mood} onSelect={setMood} />
        </View>

        {/* Location */}
        <View style={{ marginBottom: spacing[5] }}>
          <Text
            style={[
              styles.fieldLabel,
              {
                color: colors.textSecondary,
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                marginBottom: spacing[2],
              },
            ]}
          >
            Location (GPS)
          </Text>

          {currentLocation ? (
            <View
              style={[
                styles.locationCard,
                {
                  backgroundColor: colors.success + '15',
                  borderColor: colors.success,
                  borderRadius: radius.lg,
                  padding: spacing[3],
                  flexDirection: 'row',
                  alignItems: 'center',
                },
              ]}
            >
              <Text style={{ fontSize: 20, marginRight: spacing[2] }}>📍</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.medium }}>
                  {currentLocation.city ? `${currentLocation.city}, ${currentLocation.country}` : 'Location captured'}
                </Text>
                <Text style={{ color: colors.textTertiary, fontSize: typography.fontSize.xs, marginTop: 2 }}>
                  {currentLocation.latitude.toFixed(5)}, {currentLocation.longitude.toFixed(5)}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setCurrentLocation(undefined)}>
                <Text style={{ color: colors.error, fontSize: 14 }}>✕</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Button
              title={locationLoading ? 'Getting location...' : '📍 Capture My Location'}
              onPress={fetchLocation}
              variant="outline"
              fullWidth
              isLoading={locationLoading}
            />
          )}

          {locationError && (
            <Text style={{ color: colors.error, fontSize: typography.fontSize.xs, marginTop: spacing[1] }}>
              {locationError}
            </Text>
          )}
        </View>

        {/* Tags */}
        <View style={{ marginBottom: spacing[5] }}>
          <TagInput tags={tags} onTagsChange={setTags} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cancelText: { fontSize: 15 },
  headerTitle: {},
  form: {},
  fieldLabel: {},
  locationCard: { borderWidth: 1.5 },
});
