// src/services/notifications.ts
// Notification service using expo-notifications

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure how notifications appear when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export class NotificationService {
  /**
   * Request notification permissions.
   * Returns true if granted.
   */
  static async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Trip Journal',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#1A73E8',
      });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    if (existingStatus === 'granted') return true;

    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  }

  /**
   * Check current notification permission status.
   */
  static async checkPermissions(): Promise<boolean> {
    const { status } = await Notifications.getPermissionsAsync();
    return status === 'granted';
  }

  /**
   * Schedule a local notification to remind the user to log a trip.
   */
  static async scheduleJournalReminder(hour: number = 20, minute: number = 0): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) return null;

      // Cancel any existing reminder
      await this.cancelReminders();

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: '✈️ Trip Journal Reminder',
          body: 'Have you logged your adventures today? Open Trip Journal to capture your memories!',
          data: { type: 'journal_reminder' },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour,
          minute,
        },
      });

      return id;
    } catch (err) {
      console.error('[NotificationService] scheduleJournalReminder error:', err);
      return null;
    }
  }

  /**
   * Send an immediate notification (e.g., trip saved confirmation).
   */
  static async sendTripSavedNotification(tripTitle: string): Promise<void> {
    try {
      const hasPermission = await this.checkPermissions();
      if (!hasPermission) return;

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '📍 Trip Saved!',
          body: `"${tripTitle}" has been added to your journal.`,
          data: { type: 'trip_saved' },
        },
        trigger: null, // immediate
      });
    } catch (err) {
      console.error('[NotificationService] sendTripSavedNotification error:', err);
    }
  }

  /**
   * Cancel all scheduled journal reminders.
   */
  static async cancelReminders(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (err) {
      console.error('[NotificationService] cancelReminders error:', err);
    }
  }
}
