// src/components/StatBadge.tsx
// Reusable stat/badge component for displaying metrics

import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface StatBadgeProps {
  value: number | string;
  label: string;
  color?: string;
  style?: ViewStyle;
}

export const StatBadge: React.FC<StatBadgeProps> = ({
  value,
  label,
  color,
  style,
}) => {
  const { colors, spacing, radius, typography } = useTheme();
  const badgeColor = color ?? colors.primary;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: badgeColor + '15',
          borderRadius: radius.lg,
          padding: spacing[3],
          borderColor: badgeColor + '30',
          borderWidth: 1,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.value,
          {
            color: badgeColor,
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
          },
        ]}
      >
        {value}
      </Text>
      <Text
        style={[
          styles.label,
          {
            color: colors.textSecondary,
            fontSize: typography.fontSize.xs,
            fontWeight: typography.fontWeight.medium,
            marginTop: spacing[0.5],
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  value: {},
  label: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
