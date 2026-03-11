import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CalendarEvent, moviesData, calendarEvents } from '../data/moviesData';
import { colors, borderRadius, spacing, typography, shadows } from '../utils/theme';

interface CalendarScreenProps {
  onEventPress: (showId: string) => void;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 
                'July', 'August', 'September', 'October', 'November', 'December'];

export const CalendarScreen: React.FC<CalendarScreenProps> = ({ onEventPress }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days: (number | null)[] = [];
    
    // Add empty cells for days before the first of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    
    // Add the days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };

  const formatDateString = (day: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const getEventsForDate = (dateStr: string): CalendarEvent[] => {
    return calendarEvents.filter(event => event.date === dateStr);
  };

  const getMonthKey = () => {
    return `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
  };

  const days = getDaysInMonth(currentDate);
  const monthKey = getMonthKey();

  const hasEvents = (day: number | null): boolean => {
    if (!day) return false;
    const dateStr = formatDateString(day);
    return calendarEvents.some(event => event.date === dateStr);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
    setSelectedDate(null);
  };

  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  const renderCalendarDays = () => {
    return (
      <View style={styles.calendarGrid}>
        {DAYS.map((day) => (
          <View key={day} style={styles.dayHeader}>
            <Text style={styles.dayHeaderText}>{day}</Text>
          </View>
        ))}
        {days.map((day, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dayCell,
              day === null && styles.dayCellEmpty,
              selectedDate === formatDateString(day!) && styles.dayCellSelected,
              hasEvents(day) && styles.dayCellHasEvent,
            ]}
            onPress={() => day && setSelectedDate(formatDateString(day))}
            disabled={day === null}
          >
            {day && (
              <>
                <Text
                  style={[
                    styles.dayText,
                    selectedDate === formatDateString(day) && styles.dayTextSelected,
                  ]}
                >
                  {day}
                </Text>
                {hasEvents(day) && (
                  <View style={styles.eventDot} />
                )}
              </>
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderEvents = () => {
    if (!selectedDate) {
      return (
        <View style={styles.eventsContainer}>
          <Text style={styles.eventsPlaceholder}>
            Select a date to see scheduled releases
          </Text>
        </View>
      );
    }

    if (selectedEvents.length === 0) {
      return (
        <View style={styles.eventsContainer}>
          <Text style={styles.eventsPlaceholder}>
            No events scheduled for this date
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.eventsContainer}>
        <Text style={styles.eventsTitle}>
          {MONTHS[currentDate.getMonth()]} {selectedDate.split('-')[2]}
        </Text>
        {selectedEvents.map((event) => {
          const movie = moviesData.find(m => m.id === event.showId);
          return (
            <TouchableOpacity
              key={event.id}
              style={styles.eventCard}
              onPress={() => onEventPress(event.showId)}
            >
              <View style={[
                styles.eventType,
                { backgroundColor: event.type === 'premiere' ? colors.accent : colors.secondary }
              ]}>
                <Text style={styles.eventTypeText}>
                  {event.type === 'premiere' ? '🎬 Premiere' : '📺 Episode'}
                </Text>
              </View>
              <Text style={styles.eventTitle}>{event.title}</Text>
              {movie && (
                <View style={styles.eventMovie}>
                  <Text style={styles.eventMovieText}>
                    {movie.type} • {movie.category}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[colors.background, colors.backgroundLight]}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Release Calendar</Text>
            <Text style={styles.headerSubtitle}>
              Stay updated with upcoming episodes and premieres
            </Text>
          </View>

          <View style={styles.monthNavigator}>
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => navigateMonth('prev')}
            >
              <Text style={styles.navButtonText}>◀</Text>
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
            </Text>
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => navigateMonth('next')}
            >
              <Text style={styles.navButtonText}>▶</Text>
            </TouchableOpacity>
          </View>

          {renderCalendarDays()}

          {renderEvents()}

          <View style={styles.upcomingSection}>
            <Text style={styles.upcomingTitle}>Upcoming Releases</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.upcomingList}
            >
              {calendarEvents.slice(0, 5).map((event) => {
                const movie = moviesData.find(m => m.id === event.showId);
                return (
                  <TouchableOpacity
                    key={event.id}
                    style={styles.upcomingCard}
                    onPress={() => onEventPress(event.showId)}
                  >
                    <View style={[
                      styles.upcomingDate,
                      { backgroundColor: movie?.type === 'BL' ? colors.blColor : colors.glColor }
                    ]}>
                      <Text style={styles.upcomingDateText}>
                        {event.date.split('-')[2]}
                      </Text>
                      <Text style={styles.upcomingMonthText}>
                        {MONTHS[parseInt(event.date.split('-')[1]) - 1].slice(0, 3)}
                      </Text>
                    </View>
                    <Text style={styles.upcomingEventTitle} numberOfLines={2}>
                      {event.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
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
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  monthNavigator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonText: {
    color: colors.text,
    fontSize: 16,
  },
  monthTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  dayHeader: {
    width: `${100 / 7}%`,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  dayHeaderText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dayCellEmpty: {
    opacity: 0,
  },
  dayCellSelected: {
    backgroundColor: colors.accent,
    borderRadius: borderRadius.round,
  },
  dayCellHasEvent: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
  },
  dayText: {
    color: colors.text,
    fontSize: typography.fontSize.md,
  },
  dayTextSelected: {
    fontWeight: typography.fontWeight.bold,
  },
  eventDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.secondary,
    position: 'absolute',
    bottom: 8,
  },
  eventsContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
  },
  eventsPlaceholder: {
    color: colors.textMuted,
    fontSize: typography.fontSize.md,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
  eventsTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  eventCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  eventType: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  eventTypeText: {
    color: colors.text,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semiBold,
  },
  eventTitle: {
    color: colors.text,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
  },
  eventMovie: {
    marginTop: spacing.xs,
  },
  eventMovieText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
  },
  upcomingSection: {
    paddingTop: spacing.md,
  },
  upcomingTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  upcomingList: {
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  upcomingCard: {
    width: 120,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    ...shadows.small,
  },
  upcomingDate: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  upcomingDateText: {
    color: colors.text,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
  },
  upcomingMonthText: {
    color: colors.text,
    fontSize: typography.fontSize.xs,
  },
  upcomingEventTitle: {
    color: colors.text,
    fontSize: typography.fontSize.sm,
    padding: spacing.sm,
  },
});

export default CalendarScreen;
