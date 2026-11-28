// app/trip/add.tsx
// Add Trip screen — form to create a new trip entry

import React, { useState, useRef } from 'react';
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
import { useRouter } from 'expo-router';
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
import { NotificationService } from '@/services/notifications';
import { validateTripTitle, validateTripNotes } from '@/utils/tripUtils';
import { TripMood } from '@/types';

export default function AddTripScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, spacing, radius, typography } = useTheme();
  const { addTrip } = useTripStore();
  const { successNotification, errorNotification } = useHaptics();
  const { location, isLoading: locationLoading, error: locationError, fetchLocation, clearLocation } = useLocation();

  // Form state
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [mood, setMood] = useState<TripMood | undefined>();
  const [tags, setTags] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  // Validation errors
  const [titleError, setTitleError] = useState<string | undefined>();
  const [notesError, setNotesError] = useState<string | undefined>();

  const handleSave = async () => {
    // Validate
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
      await addTrip({
        title: title.trim(),
        notes: notes.trim(),
        photoUri,
        location: location ?? undefined,
        mood,
        tags,
        isFavorite: false,
      });

      // Send notification if enabled
      await NotificationService.sendTripSavedNotification(title.trim());

      await successNotification();
      router.back();
    } catch {
      await errorNotification();
      Alert.alert('Error', 'Failed to save trip. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    if (title.trim() || notes.trim() || photoUri) {
      Alert.alert(
        'Discard Changes?',
        'You have unsaved changes. Are you sure you want to leave?',
        [
          { text: 'Keep Editing', style: 'cancel' },
          { text: 'Discard', style: 'destructive', onPress: () => router.back() },
        ]
      );
    } else {
      router.back();
    }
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
          New Trip ✈️
        </Text>

        <Button
          title="Save"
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
            returnKeyType="next"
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
          <Text
            style={{
              color: colors.textTertiary,
              fontSize: typography.fontSize.xs,
              textAlign: 'right',
              marginTop: spacing[1],
            }}
          >
            {notes.length}/2000
          </Text>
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

          {location ? (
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
                  {location.city ? `${location.city}, ${location.country}` : 'Location captured'}
                </Text>
                <Text style={{ color: colors.textTertiary, fontSize: typography.fontSize.xs, marginTop: 2 }}>
                  {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                </Text>
              </View>
              <TouchableOpacity onPress={clearLocation}>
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
            <Text
              style={{
                color: colors.error,
                fontSize: typography.fontSize.xs,
                marginTop: spacing[1],
              }}
            >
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
  cancelText: {
    fontSize: 15,
  },
  headerTitle: {},
  form: {},
  fieldLabel: {},
  locationCard: {
    borderWidth: 1.5,
  },
});
