// src/hooks/useHaptics.ts
// Haptic feedback hook using expo-haptics

import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export function useHaptics() {
  const isSupported = Platform.OS === 'ios' || Platform.OS === 'android';

  /**
   * Light tap — for button presses, selections.
   */
  const lightImpact = async () => {
    if (!isSupported) return;
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Silently fail — haptics are enhancement only
    }
  };

  /**
   * Medium tap — for confirmations, card taps.
   */
  const mediumImpact = async () => {
    if (!isSupported) return;
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {}
  };

  /**
   * Heavy impact — for destructive actions, errors.
   */
  const heavyImpact = async () => {
    if (!isSupported) return;
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch {}
  };

  /**
   * Success notification — for save actions.
   */
  const successNotification = async () => {
    if (!isSupported) return;
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {}
  };

  /**
   * Error notification — for validation errors.
   */
  const errorNotification = async () => {
    if (!isSupported) return;
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } catch {}
  };

  /**
   * Selection changed — for toggle switches, pickers.
   */
  const selectionChanged = async () => {
    if (!isSupported) return;
    try {
      await Haptics.selectionAsync();
    } catch {}
  };

  return {
    lightImpact,
    mediumImpact,
    heavyImpact,
    successNotification,
    errorNotification,
    selectionChanged,
  };
}
