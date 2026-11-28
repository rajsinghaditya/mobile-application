// src/components/LoadingState.tsx
// Loading skeleton / spinner shown while data loads

import React from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
  Animated,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface LoadingStateProps {
  message?: string;
  style?: ViewStyle;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading...',
  style,
}) => {
  const { colors, spacing, typography } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text
        style={[
          styles.message,
          {
            color: colors.textSecondary,
            fontSize: typography.fontSize.base,
            marginTop: spacing[3],
          },
        ]}
      >
        {message}
      </Text>
    </View>
  );
};

// Skeleton card for loading lists
interface SkeletonCardProps {
  style?: ViewStyle;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ style }) => {
  const { colors, spacing, radius } = useTheme();
  const opacity = React.useRef(new Animated.Value(0.4)).current;

  React.useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [opacity]);

  const skeletonBg = { backgroundColor: colors.skeleton };

  return (
    <Animated.View
      style={[
        {
          backgroundColor: colors.card,
          borderRadius: radius.xl,
          padding: spacing[4],
          marginBottom: spacing[3],
          opacity,
        },
        style,
      ]}
    >
      {/* Photo placeholder */}
      <View
        style={[
          skeletonBg,
          { height: 120, borderRadius: radius.lg, marginBottom: spacing[3] },
        ]}
      />
      {/* Title placeholder */}
      <View style={[skeletonBg, { height: 18, width: '70%', borderRadius: radius.sm }]} />
      {/* Location placeholder */}
      <View
        style={[
          skeletonBg,
          { height: 14, width: '50%', borderRadius: radius.sm, marginTop: spacing[2] },
        ]}
      />
      {/* Notes placeholder */}
      <View
        style={[
          skeletonBg,
          { height: 14, width: '90%', borderRadius: radius.sm, marginTop: spacing[3] },
        ]}
      />
      <View
        style={[
          skeletonBg,
          { height: 14, width: '75%', borderRadius: radius.sm, marginTop: spacing[1] },
        ]}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  message: {},
});
