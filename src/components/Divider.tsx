// src/components/Divider.tsx
// Simple horizontal divider component

import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface DividerProps {
  style?: ViewStyle;
}

export const Divider: React.FC<DividerProps> = ({ style }) => {
  const { colors, spacing } = useTheme();

  return (
    <View
      style={[
        {
          height: 1,
          backgroundColor: colors.divider,
          marginVertical: spacing[3],
        },
        style,
      ]}
    />
  );
};
