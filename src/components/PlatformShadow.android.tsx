// src/components/PlatformShadow.android.tsx
// Android-specific shadow component using elevation

import React from 'react';
import { View, ViewStyle } from 'react-native';

interface PlatformShadowProps {
  children: React.ReactNode;
  level?: 'sm' | 'md' | 'lg' | 'xl';
  style?: ViewStyle;
}

/**
 * Android platform-specific shadow wrapper.
 * Uses Android's elevation property for material-design style shadows.
 */
export const PlatformShadow: React.FC<PlatformShadowProps> = ({
  children,
  level = 'md',
  style,
}) => {
  const elevationMap: Record<string, ViewStyle> = {
    sm: { elevation: 2 },
    md: { elevation: 4 },
    lg: { elevation: 8 },
    xl: { elevation: 16 },
  };

  return (
    <View style={[elevationMap[level], style]}>
      {children}
    </View>
  );
};
