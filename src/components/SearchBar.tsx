// src/components/SearchBar.tsx
// Search input with filter options

import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFilterPress?: () => void;
  showFilterBadge?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search trips...',
  onFilterPress,
  showFilterBadge = false,
}) => {
  const { colors, spacing, radius, typography } = useTheme();

  const shadowStyle = Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.06,
      shadowRadius: 3,
    },
    android: { elevation: 2 },
  });

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderRadius: radius.xl,
          borderColor: colors.border,
          paddingHorizontal: spacing[3],
          paddingVertical: spacing[2],
        },
        shadowStyle,
      ]}
    >
      <Text style={styles.searchIcon}>🔍</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        style={[
          styles.input,
          {
            color: colors.text,
            fontSize: typography.fontSize.base,
            flex: 1,
            marginLeft: spacing[2],
          },
        ]}
        returnKeyType="search"
        clearButtonMode="while-editing" // iOS only
      />
      {value.length > 0 && Platform.OS !== 'ios' && (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={[styles.clearIcon, { color: colors.textTertiary }]}>✕</Text>
        </TouchableOpacity>
      )}
      {onFilterPress && (
        <TouchableOpacity
          onPress={onFilterPress}
          style={[
            styles.filterButton,
            {
              backgroundColor: showFilterBadge ? colors.primary : colors.background,
              borderRadius: radius.md,
              padding: spacing[1.5],
              marginLeft: spacing[2],
            },
          ]}
        >
          <Text style={styles.filterIcon}>⚙️</Text>
          {showFilterBadge && <View style={[styles.badge, { backgroundColor: colors.error }]} />}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  searchIcon: {
    fontSize: 16,
  },
  input: {
    paddingVertical: 2,
  },
  clearIcon: {
    fontSize: 14,
    paddingHorizontal: 4,
  },
  filterButton: {
    position: 'relative',
  },
  filterIcon: {
    fontSize: 16,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
