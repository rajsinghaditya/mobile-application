// src/components/Chip.tsx
// Reusable chip/pill component for tags, filters, etc.

import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  onRemove?: () => void;
  color?: string;
  style?: ViewStyle;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
  onRemove,
  color,
  style,
}) => {
  const { colors, spacing, radius, typography } = useTheme();
  const chipColor = color ?? colors.primary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.75}
      style={[
        styles.container,
        {
          backgroundColor: selected ? chipColor : chipColor + '15',
          borderColor: chipColor,
          borderRadius: radius.full,
          borderWidth: 1.5,
          paddingHorizontal: spacing[3],
          paddingVertical: spacing[1],
          flexDirection: 'row',
          alignItems: 'center',
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: selected ? '#fff' : chipColor,
            fontSize: typography.fontSize.sm,
            fontWeight: typography.fontWeight.medium,
          },
        ]}
      >
        {label}
      </Text>
      {onRemove && (
        <TouchableOpacity
          onPress={onRemove}
          hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
          style={{ marginLeft: spacing[1] }}
        >
          <Text style={{ color: selected ? '#fff' : chipColor, fontSize: 12 }}>✕</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {},
  label: {},
});
