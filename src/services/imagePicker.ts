// src/services/imagePicker.ts
// Image picker service using expo-image-picker

import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export class ImagePickerService {
  /**
   * Request camera permissions.
   */
  static async requestCameraPermissions(): Promise<boolean> {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    return status === 'granted';
  }

  /**
   * Request media library (photo) permissions.
   */
  static async requestMediaPermissions(): Promise<boolean> {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return status === 'granted';
  }

  /**
   * Launch the camera to take a new photo.
   * Returns the photo URI or null if cancelled/denied.
   */
  static async takePhoto(): Promise<string | null> {
    const hasPermission = await this.requestCameraPermissions();
    if (!hasPermission) {
      Alert.alert(
        'Camera Permission Required',
        'Please enable camera access in Settings to take trip photos.',
        [{ text: 'OK' }]
      );
      return null;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (result.canceled) return null;
    return result.assets[0]?.uri ?? null;
  }

  /**
   * Open the photo library for the user to pick an image.
   * Returns the photo URI or null if cancelled/denied.
   */
  static async pickFromLibrary(): Promise<string | null> {
    const hasPermission = await this.requestMediaPermissions();
    if (!hasPermission) {
      Alert.alert(
        'Photo Library Permission Required',
        'Please enable photo library access in Settings to attach trip photos.',
        [{ text: 'OK' }]
      );
      return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (result.canceled) return null;
    return result.assets[0]?.uri ?? null;
  }
}
