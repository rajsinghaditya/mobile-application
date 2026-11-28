// src/components/PhotoPicker.tsx
// Photo picker component with camera and gallery options

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActionSheetIOS,
  Alert,
  Platform,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { ImagePickerService } from '@/services/imagePicker';

interface PhotoPickerProps {
  photoUri?: string;
  onPhotoSelected: (uri: string) => void;
  onPhotoRemoved: () => void;
}

export const PhotoPicker: React.FC<PhotoPickerProps> = ({
  photoUri,
  onPhotoSelected,
  onPhotoRemoved,
}) => {
  const { colors, spacing, radius, typography } = useTheme();

  const showPickerOptions = () => {
    if (Platform.OS === 'ios') {
      // Use iOS ActionSheet for native feel
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Cancel', 'Take Photo', 'Choose from Library', ...(photoUri ? ['Remove Photo'] : [])],
          cancelButtonIndex: 0,
          destructiveButtonIndex: photoUri ? 3 : undefined,
          title: 'Add Trip Photo',
        },
        async (index) => {
          if (index === 1) {
            const uri = await ImagePickerService.takePhoto();
            if (uri) onPhotoSelected(uri);
          } else if (index === 2) {
            const uri = await ImagePickerService.pickFromLibrary();
            if (uri) onPhotoSelected(uri);
          } else if (index === 3 && photoUri) {
            onPhotoRemoved();
          }
        }
      );
    } else {
      // Use Alert for Android
      const options: string[] = ['Take Photo', 'Choose from Library'];
      if (photoUri) options.push('Remove Photo');

      Alert.alert('Add Trip Photo', '', [
        {
          text: 'Take Photo',
          onPress: async () => {
            const uri = await ImagePickerService.takePhoto();
            if (uri) onPhotoSelected(uri);
          },
        },
        {
          text: 'Choose from Library',
          onPress: async () => {
            const uri = await ImagePickerService.pickFromLibrary();
            if (uri) onPhotoSelected(uri);
          },
        },
        ...(photoUri
          ? [{ text: 'Remove Photo', style: 'destructive' as const, onPress: onPhotoRemoved }]
          : []),
        { text: 'Cancel', style: 'cancel' as const },
      ]);
    }
  };

  return (
    <TouchableOpacity
      onPress={showPickerOptions}
      activeOpacity={0.85}
      style={[
        styles.container,
        {
          borderColor: photoUri ? 'transparent' : colors.border,
          borderRadius: radius.xl,
          backgroundColor: photoUri ? 'transparent' : colors.surface,
          overflow: 'hidden',
        },
      ]}
    >
      {photoUri ? (
        <View>
          <Image
            source={{ uri: photoUri }}
            style={[styles.photo, { borderRadius: radius.xl }]}
            resizeMode="cover"
          />
          <View
            style={[
              styles.editOverlay,
              {
                backgroundColor: 'rgba(0,0,0,0.4)',
                borderRadius: radius.xl,
              },
            ]}
          >
            <Text style={styles.editText}>✏️ Change Photo</Text>
          </View>
        </View>
      ) : (
        <View
          style={[
            styles.placeholder,
            { borderWidth: 2, borderStyle: 'dashed', borderColor: colors.border },
          ]}
        >
          <Text style={styles.cameraIcon}>📷</Text>
          <Text
            style={[
              styles.placeholderText,
              {
                color: colors.textSecondary,
                fontSize: typography.fontSize.sm,
                marginTop: spacing[2],
              },
            ]}
          >
            Tap to add a photo
          </Text>
          <Text
            style={[
              styles.placeholderSub,
              {
                color: colors.textTertiary,
                fontSize: typography.fontSize.xs,
                marginTop: spacing[1],
              },
            ]}
          >
            Camera or photo library
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1.5,
  },
  photo: {
    width: '100%',
    height: 200,
  },
  editOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  placeholder: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  cameraIcon: {
    fontSize: 40,
  },
  placeholderText: {},
  placeholderSub: {},
});
