import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Movie, calendarEvents } from '../data/moviesData';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const requestNotificationPermissions = async (): Promise<boolean> => {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.log('Notification permissions not granted');
    return false;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF69B4',
    });

    await Notifications.setNotificationChannelAsync('releases', {
      name: 'New Releases',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#9370DB',
    });
  }

  return true;
};

export const scheduleNotification = async (
  title: string,
  body: string,
  date: Date,
  channelId: string = 'default'
): Promise<string | null> => {
  try {
    const trigger: Notifications.DateTriggerInput = {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: date,
    };

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: { type: 'reminder' },
      },
      trigger,
    });

    return notificationId;
  } catch (error) {
    console.error('Error scheduling notification:', error);
    return null;
  }
};

export const scheduleEpisodeReminder = async (movie: Movie, episodeNumber: number): Promise<string | null> => {
  const episode = movie.episodes?.find(ep => ep.number === episodeNumber);
  if (!episode) return null;

  const releaseDate = new Date(episode.releaseDate);
  // Set notification for 1 hour before release
  releaseDate.setHours(releaseDate.getHours() - 1);

  if (releaseDate <= new Date()) {
    // If the date has passed, don't schedule
    return null;
  }

  return scheduleNotification(
    `Episode ${episodeNumber} of ${movie.title} releases soon!`,
    `Get ready! Episode ${episodeNumber}: "${episode.title}" will be available in 1 hour.`,
    releaseDate,
    'releases'
  );
};

export const scheduleReleaseReminder = async (movie: Movie): Promise<string | null> => {
  const releaseDate = new Date(movie.releaseDate);
  // Set notification for 1 day before release
  releaseDate.setDate(releaseDate.getDate() - 1);

  if (releaseDate <= new Date()) {
    return null;
  }

  return scheduleNotification(
    `${movie.title} releases tomorrow!`,
    `The ${movie.category.toLowerCase()} "${movie.title}" (${movie.type}) will be available tomorrow!`,
    releaseDate,
    'releases'
  );
};

export const cancelAllNotifications = async (): Promise<void> => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};

export const cancelNotification = async (notificationId: string): Promise<void> => {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
};

export const getScheduledNotifications = async (): Promise<Notifications.NotificationRequest[]> => {
  return await Notifications.getAllScheduledNotificationsAsync();
};

export const sendImmediateNotification = async (title: string, body: string): Promise<void> => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
    },
    trigger: null, // Immediate
  });
};

// Sample notification messages for demo
export const sampleNotifications = [
  {
    id: '1',
    title: 'Episode 4 of Love in the Moonlight releases today!',
    body: "Don't miss the latest episode of this amazing BL series. Streaming now!",
  },
  {
    id: '2',
    title: 'New GL movie available now!',
    body: 'Check out the latest GL romantic movie in our collection.',
  },
  {
    id: '3',
    title: 'Gap The Series - Season Finale',
    body: 'The final episode of Gap The Series is now available!',
  },
  {
    id: '4',
    title: 'Reminder: KinnPorsche Episode 5',
    body: "Don't forget to watch Episode 5 of KinnPorsche tonight!",
  },
];
