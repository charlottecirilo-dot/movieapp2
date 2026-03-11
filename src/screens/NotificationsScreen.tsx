import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, spacing, typography, shadows } from '../utils/theme';
import { sampleNotifications, requestNotificationPermissions, getScheduledNotifications, cancelAllNotifications } from '../utils/notificationService';

export const NotificationsScreen: React.FC = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [scheduledCount, setScheduledCount] = useState(0);

  useEffect(() => {
    loadNotificationStatus();
  }, []);

  const loadNotificationStatus = async () => {
    const hasPermission = await requestNotificationPermissions();
    setNotificationsEnabled(hasPermission);

    const scheduled = await getScheduledNotifications();
    setScheduledCount(scheduled.length);
  };

  const handleToggleNotifications = async (value: boolean) => {
    if (value) {
      const granted = await requestNotificationPermissions();
      setNotificationsEnabled(granted);
      if (!granted) {
        Alert.alert(
          'Permission Required',
          'Please enable notifications in your device settings to receive reminders.'
        );
      }
    } else {
      await cancelAllNotifications();
      setNotificationsEnabled(false);
      setScheduledCount(0);
      Alert.alert('Notifications Disabled', 'All scheduled notifications have been cancelled.');
    }
  };

  const sendTestNotification = async () => {
    const { sendImmediateNotification } = await import('../utils/notificationService');
    await sendImmediateNotification(
      'Test Notification from BL GL Universe',
      'This is a test notification to verify notifications are working!'
    );
    Alert.alert('Success', 'Test notification sent!');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[colors.background, colors.backgroundLight]}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Notifications</Text>
              <Text style={styles.headerSubtitle}>
                Manage your notification preferences and reminders
              </Text>
            </View>

            {/* Notifications Toggle */}
            <View style={styles.section}>
              <View style={styles.settingCard}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Enable Notifications</Text>
                  <Text style={styles.settingDescription}>
                    Receive reminders for new episodes and releases
                  </Text>
                </View>
                <Switch
                  value={notificationsEnabled}
                  onValueChange={handleToggleNotifications}
                  trackColor={{ false: colors.border, true: colors.accent }}
                  thumbColor={notificationsEnabled ? colors.text : colors.textMuted}
                />
              </View>
            </View>

            {/* Scheduled Reminders */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Scheduled Reminders</Text>
              <View style={styles.infoCard}>
                <Text style={styles.infoIcon}>🔔</Text>
                <Text style={styles.infoText}>
                  {scheduledCount > 0
                    ? `${scheduledCount} reminder${scheduledCount > 1 ? 's' : ''} scheduled`
                    : 'No reminders scheduled'}
                </Text>
              </View>
            </View>

            {/* Test Notification */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Test Notifications</Text>
              <TouchableOpacity
                style={styles.testButton}
                onPress={sendTestNotification}
                disabled={!notificationsEnabled}
              >
                <Text style={styles.testButtonText}>
                  Send Test Notification
                </Text>
              </TouchableOpacity>
            </View>

            {/* Sample Notifications */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sample Notifications</Text>
              <Text style={styles.sectionSubtitle}>
                Examples of notifications you'll receive
              </Text>

              {sampleNotifications.map((notification) => (
                <View key={notification.id} style={styles.notificationCard}>
                  <View style={styles.notificationHeader}>
                    <Text style={styles.notificationIcon}>📱</Text>
                    <Text style={styles.notificationTitle}>{notification.title}</Text>
                  </View>
                  <Text style={styles.notificationBody}>{notification.body}</Text>
                </View>
              ))}
            </View>

            {/* Notification Tips */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tips</Text>
              <View style={styles.tipCard}>
                <Text style={styles.tipIcon}>💡</Text>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>Stay Updated</Text>
                  <Text style={styles.tipText}>
                    Enable notifications to never miss a new episode or movie premiere from your favorite BL and GL series!
                  </Text>
                </View>
              </View>

              <View style={styles.tipCard}>
                <Text style={styles.tipIcon}>⏰</Text>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>Schedule Ahead</Text>
                  <Text style={styles.tipText}>
                    Set reminders for upcoming releases to get notified before they premiere.
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  headerTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  section: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  sectionSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  settingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.small,
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  settingTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
  settingDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.small,
  },
  infoIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  infoText: {
    fontSize: typography.fontSize.md,
    color: colors.text,
  },
  testButton: {
    backgroundColor: colors.accent,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  testButtonText: {
    color: colors.text,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semiBold,
  },
  notificationCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  notificationIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  notificationTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
    flex: 1,
  },
  notificationBody: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  tipIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  tipText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

export default NotificationsScreen;
