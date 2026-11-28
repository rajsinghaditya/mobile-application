// src/services/storage.ts
// AsyncStorage wrapper for persistent data

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Trip, AppSettings } from '@/types';

const KEYS = {
  TRIPS: '@TripJournal:trips',
  SETTINGS: '@TripJournal:settings',
} as const;

export class StorageService {
  /**
   * Retrieve all saved trips from AsyncStorage.
   */
  static async getTrips(): Promise<Trip[]> {
    try {
      const json = await AsyncStorage.getItem(KEYS.TRIPS);
      if (!json) return [];
      return JSON.parse(json) as Trip[];
    } catch (err) {
      console.error('[StorageService] getTrips error:', err);
      return [];
    }
  }

  /**
   * Persist the full trips array to AsyncStorage.
   */
  static async saveTrips(trips: Trip[]): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.TRIPS, JSON.stringify(trips));
    } catch (err) {
      console.error('[StorageService] saveTrips error:', err);
      throw err;
    }
  }

  /**
   * Retrieve app settings from AsyncStorage.
   */
  static async getSettings(): Promise<AppSettings | null> {
    try {
      const json = await AsyncStorage.getItem(KEYS.SETTINGS);
      if (!json) return null;
      return JSON.parse(json) as AppSettings;
    } catch (err) {
      console.error('[StorageService] getSettings error:', err);
      return null;
    }
  }

  /**
   * Persist app settings to AsyncStorage.
   */
  static async saveSettings(settings: AppSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    } catch (err) {
      console.error('[StorageService] saveSettings error:', err);
      throw err;
    }
  }

  /**
   * Clear all app data (used in settings reset).
   */
  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([KEYS.TRIPS, KEYS.SETTINGS]);
    } catch (err) {
      console.error('[StorageService] clearAll error:', err);
      throw err;
    }
  }
}
