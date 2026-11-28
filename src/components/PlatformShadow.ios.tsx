// src/components/PlatformShadow.ios.tsx
// iOS-specific shadow component using box shadows

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface PlatformShadowProps {
  children: React.ReactNode;
  level?: 'sm' | 'md' | 'lg' | 'xl';
  style?: ViewStyle;
}

/**
 * iOS platform-specific shadow wrapper.
 * Uses iOS native shadowColor/shadowOffset/shadowRadius properties.
 */
export const PlatformShadow: React.FC<PlatformShadowProps> = ({
  children,
  level = 'md',
  style,
}) => {
  const shadowStyles: Record<string, ViewStyle> = {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.16,
      shadowRadius: 12,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 20,
    },
  };

  return (
    <View style={[shadowStyles[level], style]}>
      {children}
    </View>
  );
};
