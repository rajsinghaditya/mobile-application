// src/components/Button.tsx
// Reusable button component with variants and loading state

import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { useHaptics } from '@/hooks/useHaptics';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
}) => {
  const { colors, spacing, radius, typography } = useTheme();
  const { lightImpact } = useHaptics();

  const isDisabled = disabled || isLoading;

  const handlePress = async () => {
    await lightImpact();
    onPress();
  };

  const getVariantStyles = (): { container: ViewStyle; text: TextStyle } => {
    switch (variant) {
      case 'primary':
        return {
          container: {
            backgroundColor: isDisabled ? colors.border : colors.primary,
            borderWidth: 0,
          },
          text: { color: '#FFFFFF' },
        };
      case 'secondary':
        return {
          container: {
            backgroundColor: isDisabled ? colors.border : colors.surfaceElevated,
            borderWidth: 0,
          },
          text: { color: isDisabled ? colors.textTertiary : colors.text },
        };
      case 'outline':
        return {
          container: {
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            borderColor: isDisabled ? colors.border : colors.primary,
          },
          text: { color: isDisabled ? colors.textTertiary : colors.primary },
        };
      case 'ghost':
        return {
          container: {
            backgroundColor: 'transparent',
            borderWidth: 0,
          },
          text: { color: isDisabled ? colors.textTertiary : colors.primary },
        };
      case 'danger':
        return {
          container: {
            backgroundColor: isDisabled ? colors.border : colors.error,
            borderWidth: 0,
          },
          text: { color: '#FFFFFF' },
        };
    }
  };

  const getSizeStyles = (): { container: ViewStyle; text: TextStyle } => {
    switch (size) {
      case 'sm':
        return {
          container: { paddingVertical: spacing[2], paddingHorizontal: spacing[3] },
          text: { fontSize: typography.fontSize.sm },
        };
      case 'md':
        return {
          container: { paddingVertical: spacing[3], paddingHorizontal: spacing[5] },
          text: { fontSize: typography.fontSize.base },
        };
      case 'lg':
        return {
          container: { paddingVertical: spacing[4], paddingHorizontal: spacing[6] },
          text: { fontSize: typography.fontSize.lg },
        };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={[
        styles.base,
        { borderRadius: radius.lg },
        variantStyles.container,
        sizeStyles.container,
        fullWidth && styles.fullWidth,
        // Platform-specific shadow
        variant === 'primary' && !isDisabled && Platform.select({
          ios: {
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
          },
          android: { elevation: 3 },
        }),
        style,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === 'outline' || variant === 'ghost' ? colors.primary : '#FFF'}
          size="small"
        />
      ) : (
        <>
          {leftIcon}
          <Text
            style={[
              styles.text,
              variantStyles.text,
              sizeStyles.text,
              { fontWeight: typography.fontWeight.semibold },
              leftIcon ? { marginLeft: spacing[2] } : undefined,
              rightIcon ? { marginRight: spacing[2] } : undefined,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44, // Minimum tap target size (iOS HIG)
  },
  fullWidth: {
    width: '100%',
  },
  text: {
    textAlign: 'center',
  },
});
