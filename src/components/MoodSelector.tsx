// src/components/MoodSelector.tsx
// Mood picker for trip entries

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TripMood } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useHaptics } from '@/hooks/useHaptics';

const MOODS: { value: TripMood; emoji: string; label: string }[] = [
  { value: 'amazing', emoji: '🤩', label: 'Amazing' },
  { value: 'good', emoji: '😊', label: 'Good' },
  { value: 'neutral', emoji: '😐', label: 'Okay' },
  { value: 'challenging', emoji: '😤', label: 'Tough' },
  { value: 'rough', emoji: '😰', label: 'Rough' },
];

interface MoodSelectorProps {
  selected?: TripMood;
  onSelect: (mood: TripMood) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ selected, onSelect }) => {
  const { colors, spacing, radius, typography } = useTheme();
  const { selectionChanged } = useHaptics();

  const handleSelect = async (mood: TripMood) => {
    await selectionChanged();
    onSelect(mood);
  };

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          {
            color: colors.textSecondary,
            fontSize: typography.fontSize.sm,
            fontWeight: typography.fontWeight.medium,
            marginBottom: spacing[2],
          },
        ]}
      >
        How was the trip?
      </Text>
      <View style={styles.row}>
        {MOODS.map((mood) => {
          const isSelected = selected === mood.value;
          return (
            <TouchableOpacity
              key={mood.value}
              onPress={() => handleSelect(mood.value)}
              style={[
                styles.moodButton,
                {
                  backgroundColor: isSelected ? colors.primary + '20' : colors.background,
                  borderColor: isSelected ? colors.primary : colors.border,
                  borderRadius: radius.lg,
                  padding: spacing[2],
                  borderWidth: 2,
                  flex: 1,
                  marginHorizontal: spacing[0.5],
                },
              ]}
            >
              <Text style={styles.emoji}>{mood.emoji}</Text>
              <Text
                style={[
                  styles.moodLabel,
                  {
                    color: isSelected ? colors.primary : colors.textSecondary,
                    fontSize: typography.fontSize.xs,
                    fontWeight: isSelected ? typography.fontWeight.semibold : typography.fontWeight.regular,
                  },
                ]}
              >
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export { MOODS };

const styles = StyleSheet.create({
  container: {},
  label: {},
  row: {
    flexDirection: 'row',
  },
  moodButton: {
    alignItems: 'center',
  },
  emoji: {
    fontSize: 22,
    marginBottom: 2,
  },
  moodLabel: {
    textAlign: 'center',
  },
});
