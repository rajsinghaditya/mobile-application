// app/(tabs)/settings.tsx
// Settings screen — dark mode, notifications, data management

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTripStore } from '@/store/tripStore';
import { useTheme } from '@/hooks/useTheme';
import { useHaptics } from '@/hooks/useHaptics';
import { NotificationService } from '@/services/notifications';
import { StorageService } from '@/services/storage';
import { Button } from '@/components/Button';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { colors, spacing, radius, typography } = useTheme();
  const { settings, updateSettings, trips, loadTrips } = useTripStore();
  const { selectionChanged, errorNotification, successNotification } = useHaptics();
  const [isSchedulingNotif, setIsSchedulingNotif] = useState(false);

  const handleDarkModeToggle = async (value: boolean) => {
    await selectionChanged();
    updateSettings({ darkMode: value });
  };

  const handleNotificationsToggle = async (value: boolean) => {
    await selectionChanged();
    if (value) {
      const granted = await NotificationService.requestPermissions();
      if (!granted) {
        Alert.alert(
          'Notifications Disabled',
          'Please enable notifications in Settings to receive trip reminders.',
          [{ text: 'OK' }]
        );
        return;
      }
      setIsSchedulingNotif(true);
      await NotificationService.scheduleJournalReminder(20, 0); // 8 PM daily
      setIsSchedulingNotif(false);
      await successNotification();
    } else {
      await NotificationService.cancelReminders();
    }
    updateSettings({ notificationsEnabled: value });
  };

  const handleDefaultViewToggle = async (isGrid: boolean) => {
    await selectionChanged();
    updateSettings({ defaultView: isGrid ? 'grid' : 'list' });
  };

  const handleClearData = () => {
    Alert.alert(
      '🗑️ Clear All Data',
      `This will permanently delete all ${trips.length} trip${trips.length !== 1 ? 's' : ''} and reset settings. This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Everything',
          style: 'destructive',
          onPress: async () => {
            await errorNotification();
            try {
              await StorageService.clearAll();
              await loadTrips();
              Alert.alert('✅ Done', 'All data has been cleared.');
            } catch {
              Alert.alert('Error', 'Failed to clear data. Please try again.');
            }
          },
        },
      ]
    );
  };

  const SettingsSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={[styles.section, { marginBottom: spacing[6] }]}>
      <Text
        style={[
          styles.sectionTitle,
          {
            color: colors.textTertiary,
            fontSize: typography.fontSize.xs,
            fontWeight: typography.fontWeight.semibold,
            letterSpacing: 0.8,
            textTransform: 'uppercase',
            marginBottom: spacing[2],
            paddingHorizontal: spacing[4],
          },
        ]}
      >
        {title}
      </Text>
      <View
        style={[
          styles.sectionContent,
          {
            backgroundColor: colors.surface,
            borderRadius: radius.xl,
            borderColor: colors.cardBorder,
            borderWidth: 1,
            marginHorizontal: spacing[4],
            overflow: 'hidden',
            ...Platform.select({
              ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.06,
                shadowRadius: 3,
              },
              android: { elevation: 2 },
            }),
          },
        ]}
      >
        {children}
      </View>
    </View>
  );

  const SettingsRow = ({
    icon,
    label,
    description,
    right,
    onPress,
    isLast = false,
    destructive = false,
  }: {
    icon: string;
    label: string;
    description?: string;
    right?: React.ReactNode;
    onPress?: () => void;
    isLast?: boolean;
    destructive?: boolean;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
      style={[
        styles.settingsRow,
        {
          paddingHorizontal: spacing[4],
          paddingVertical: spacing[3],
          borderBottomWidth: isLast ? 0 : 1,
          borderBottomColor: colors.divider,
        },
      ]}
    >
      <Text style={styles.rowIcon}>{icon}</Text>
      <View style={styles.rowContent}>
        <Text
          style={[
            styles.rowLabel,
            {
              color: destructive ? colors.error : colors.text,
              fontSize: typography.fontSize.base,
              fontWeight: typography.fontWeight.medium,
            },
          ]}
        >
          {label}
        </Text>
        {description && (
          <Text
            style={[
              styles.rowDescription,
              {
                color: colors.textTertiary,
                fontSize: typography.fontSize.xs,
                marginTop: 2,
              },
            ]}
          >
            {description}
          </Text>
        )}
      </View>
      {right}
    </TouchableOpacity>
  );

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.headerBackground,
            paddingHorizontal: spacing[4],
            paddingTop: spacing[4],
            paddingBottom: spacing[4],
          },
        ]}
      >
        <Text
          style={{
            color: colors.text,
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
          }}
        >
          Settings ⚙️
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: spacing[4], paddingBottom: insets.bottom + spacing[8] }}
      >
        {/* Stats card */}
        <View
          style={[
            styles.statsCard,
            {
              backgroundColor: colors.primary,
              marginHorizontal: spacing[4],
              borderRadius: radius.xl,
              padding: spacing[5],
              marginBottom: spacing[6],
              ...Platform.select({
                ios: {
                  shadowColor: colors.primary,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                },
                android: { elevation: 6 },
              }),
            },
          ]}
        >
          <Text style={styles.statsTitle}>Your Journey</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{trips.length}</Text>
              <Text style={styles.statLabel}>Trips</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {trips.filter((t) => t.isFavorite).length}
              </Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {trips.filter((t) => t.location).length}
              </Text>
              <Text style={styles.statLabel}>Located</Text>
            </View>
          </View>
        </View>

        {/* Appearance */}
        <SettingsSection title="Appearance">
          <SettingsRow
            icon="🌙"
            label="Dark Mode"
            description="Switch to dark theme"
            right={
              <Switch
                value={settings.darkMode}
                onValueChange={handleDarkModeToggle}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={Platform.OS === 'android' ? (settings.darkMode ? colors.primary : colors.gray500 ?? '#9AA0A6') : undefined}
              />
            }
            isLast
          />
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection title="Notifications">
          <SettingsRow
            icon="🔔"
            label="Daily Reminders"
            description={
              settings.notificationsEnabled
                ? 'Reminder at 8:00 PM daily'
                : 'Get reminded to log your trips'
            }
            right={
              <Switch
                value={settings.notificationsEnabled}
                onValueChange={handleNotificationsToggle}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={Platform.OS === 'android' ? (settings.notificationsEnabled ? colors.primary : '#9AA0A6') : undefined}
                disabled={isSchedulingNotif}
              />
            }
            isLast
          />
        </SettingsSection>

        {/* Data */}
        <SettingsSection title="Data">
          <SettingsRow
            icon="📊"
            label="Total Trips"
            description="Stored locally on this device"
            right={
              <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.sm }}>
                {trips.length}
              </Text>
            }
          />
          <SettingsRow
            icon="🗑️"
            label="Clear All Data"
            description="Delete all trips and reset settings"
            destructive
            onPress={handleClearData}
            isLast
          />
        </SettingsSection>

        {/* About */}
        <SettingsSection title="About">
          <SettingsRow
            icon="✈️"
            label="Trip Journal"
            description="Your personal travel memory keeper"
            isLast={false}
          />
          <SettingsRow
            icon="📱"
            label="Version"
            right={
              <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.sm }}>
                1.0.0
              </Text>
            }
            isLast={false}
          />
          <SettingsRow
            icon="⚡"
            label="Built with"
            right={
              <Text style={{ color: colors.textSecondary, fontSize: typography.fontSize.sm }}>
                Expo + React Native
              </Text>
            }
            isLast
          />
        </SettingsSection>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {},
  section: {},
  sectionTitle: {},
  sectionContent: {},
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowIcon: { fontSize: 20, marginRight: 12 },
  rowContent: { flex: 1 },
  rowLabel: {},
  rowDescription: {},
  statsCard: {},
  statsTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
});
