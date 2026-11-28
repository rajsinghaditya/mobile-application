// src/services/location.ts
// Location service using expo-location

import * as Location from 'expo-location';
import { TripLocation } from '@/types';

export class LocationService {
  /**
   * Request foreground location permissions.
   * Returns true if granted, false otherwise.
   */
  static async requestPermissions(): Promise<boolean> {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  }

  /**
   * Check current permission status without prompting.
   */
  static async checkPermissions(): Promise<boolean> {
    const { status } = await Location.getForegroundPermissionsAsync();
    return status === 'granted';
  }

  /**
   * Get the current GPS coordinates and reverse-geocode an address.
   */
  static async getCurrentLocation(): Promise<TripLocation | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) return null;

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = position.coords;
      const location: TripLocation = { latitude, longitude };

      // Reverse geocode to get address
      const geocodeResult = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (geocodeResult.length > 0) {
        const geo = geocodeResult[0];
        location.city = geo.city ?? undefined;
        location.country = geo.country ?? undefined;
        location.address = [
          geo.streetNumber,
          geo.street,
          geo.city,
          geo.country,
        ]
          .filter(Boolean)
          .join(', ');
      }

      return location;
    } catch (err) {
      console.error('[LocationService] getCurrentLocation error:', err);
      return null;
    }
  }

  /**
   * Reverse geocode a lat/lng pair to a human-readable address.
   */
  static async reverseGeocode(
    latitude: number,
    longitude: number
  ): Promise<string> {
    try {
      const result = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (result.length > 0) {
        const geo = result[0];
        return [geo.city, geo.country].filter(Boolean).join(', ');
      }
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    } catch {
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    }
  }
}
