// app/image-viewer.tsx
// Full-screen image viewer with pinch-to-zoom

import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  StatusBar,
  Share,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHaptics } from '@/hooks/useHaptics';

export default function ImageViewerScreen() {
  const { uri, title } = useLocalSearchParams<{ uri: string; title: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { lightImpact } = useHaptics();

  const decodedUri = decodeURIComponent(uri ?? '');
  const decodedTitle = decodeURIComponent(title ?? 'Photo');

  const handleClose = async () => {
    await lightImpact();
    router.back();
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out my trip: ${decodedTitle}`,
        url: decodedUri, // iOS only
        title: decodedTitle,
      });
    } catch {
      // Share cancelled or not supported
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Close button */}
      <TouchableOpacity
        onPress={handleClose}
        style={[
          styles.closeButton,
          { top: insets.top + 16 },
        ]}
      >
        <Text style={styles.closeIcon}>✕</Text>
      </TouchableOpacity>

      {/* Title */}
      <Text
        style={[styles.title, { top: insets.top + 16 }]}
        numberOfLines={1}
      >
        {decodedTitle}
      </Text>

      {/* Share button */}
      <TouchableOpacity
        onPress={handleShare}
        style={[
          styles.shareButton,
          { top: insets.top + 16 },
        ]}
      >
        <Text style={styles.shareIcon}>↑</Text>
      </TouchableOpacity>

      {/* Full screen image */}
      <Image
        source={{ uri: decodedUri }}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  closeIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  title: {
    position: 'absolute',
    left: 72,
    right: 72,
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    zIndex: 10,
  },
  shareButton: {
    position: 'absolute',
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  shareIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
