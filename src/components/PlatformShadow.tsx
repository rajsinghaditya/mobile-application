// src/components/PlatformShadow.tsx
// Base fallback for PlatformShadow — provides TypeScript resolution.
// At runtime, Metro automatically resolves .ios.tsx or .android.tsx instead.

import React from 'react';
import { View, Platform, ViewStyle } from 'react-native';

interface PlatformShadowProps {
  children: React.ReactNode;
  level?: 'sm' | 'md' | 'lg' | 'xl';
  style?: ViewStyle;
}

/**
 * Platform-adaptive shadow wrapper.
 * On iOS: uses native shadow* properties.
 * On Android: uses elevation.
 * This file serves as the fallback (e.g. web) and TypeScript resolution target.
 */
export const PlatformShadow: React.FC<PlatformShadowProps> = ({
  children,
  level = 'md',
  style,
}) => {
  const shadowStyles: Record<string, ViewStyle> = Platform.select({
    ios: {
      sm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2 },
      md: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 6 },
      lg: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.16, shadowRadius: 12 },
      xl: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 20 },
    },
    default: {
      sm: { elevation: 2 },
      md: { elevation: 4 },
      lg: { elevation: 8 },
      xl: { elevation: 16 },
    },
  }) as Record<string, ViewStyle>;

  return (
    <View style={[shadowStyles[level], style]}>
      {children}
    </View>
  );
};
