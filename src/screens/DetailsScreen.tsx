import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  SafeAreaView,
  Modal,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { Movie, Episode } from '../data/moviesData';
import { colors, borderRadius, spacing, typography, shadows } from '../utils/theme';
import { useFavorites } from '../context/FavoritesContext';
import { scheduleEpisodeReminder, scheduleReleaseReminder } from '../utils/notificationService';

interface DetailsScreenProps {
  movie: Movie;
  onBack: () => void;
}

const { width, height } = Dimensions.get('window');

export const DetailsScreen: React.FC<DetailsScreenProps> = ({ movie, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const videoRef = useRef<Video>(null);
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  const handlePlayVideo = (episode?: Episode) => {
    if (episode) {
      setSelectedEpisode(episode);
    }
    setShowPlayer(true);
    setIsPlaying(true);
  };

  const handleClosePlayer = async () => {
    if (videoRef.current) {
      await videoRef.current.stopAsync();
    }
    setShowPlayer(false);
    setIsPlaying(false);
    setSelectedEpisode(null);
  };

  const handleScheduleReminder = async () => {
    if (movie.status === 'Ongoing' && movie.episodes && movie.episodes.length > 0) {
      const nextEpisode = movie.episodes.find(ep => {
        const releaseDate = new Date(ep.releaseDate);
        return releaseDate > new Date();
      });
      if (nextEpisode) {
        await scheduleEpisodeReminder(movie, nextEpisode.number);
        alert(`Reminder set for Episode ${nextEpisode.number} of ${movie.title}!`);
      }
    } else if (movie.status === 'Upcoming') {
      await scheduleReleaseReminder(movie);
      alert(`Reminder set for ${movie.title}!`);
    }
  };

  const renderEpisode = ({ item }: { item: Episode }) => (
    <TouchableOpacity
      style={styles.episodeCard}
      onPress={() => handlePlayVideo(item)}
    >
      <View style={styles.episodeNumber}>
        <Text style={styles.episodeNumberText}>{item.number}</Text>
      </View>
      <View style={styles.episodeInfo}>
        <Text style={styles.episodeTitle}>{item.title}</Text>
        <Text style={styles.episodeDate}>{item.releaseDate}</Text>
      </View>
      <TouchableOpacity style={styles.playButton}>
        <Text style={styles.playButtonText}>▶</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.headerContainer}>
          <Image
            source={{ uri: movie.poster }}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', colors.background]}
            style={styles.headerGradient}
          />
          
          {/* Back Button */}
          <SafeAreaView style={styles.headerButtons}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Text style={styles.backButtonText}>←</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={() => toggleFavorite(movie.id)}
            >
              <Text style={styles.favoriteIcon}>{favorite ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
          </SafeAreaView>

          {/* Play Button Overlay */}
          <View style={styles.playOverlay}>
            <TouchableOpacity
              style={styles.playMainButton}
              onPress={() => handlePlayVideo()}
            >
              <Text style={styles.playMainButtonText}>▶</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title and Tags */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{movie.title}</Text>
            <View style={styles.tagsRow}>
              <View style={[
                styles.typeTag,
                { backgroundColor: movie.type === 'BL' ? colors.blColor : colors.glColor }
              ]}>
                <Text style={styles.typeTagText}>{movie.type}</Text>
              </View>
              <View style={[
                styles.categoryTag,
              ]}>
                <Text style={styles.categoryTagText}>{movie.category}</Text>
              </View>
              <View style={[
                styles.statusTag,
                {
                  backgroundColor: movie.status === 'Ongoing' ? colors.warning :
                    movie.status === 'Upcoming' ? colors.accent : colors.success
                }
              ]}>
                <Text style={styles.statusTagText}>{movie.status}</Text>
              </View>
            </View>
          </View>

          {/* Rating and Duration */}
          <View style={styles.metaRow}>
            {movie.rating > 0 && (
              <Text style={styles.rating}>⭐ {movie.rating.toFixed(1)}</Text>
            )}
            {movie.duration && (
              <Text style={styles.duration}>⏱ {movie.duration}</Text>
            )}
            <Text style={styles.releaseDate}>📅 {movie.releaseDate}</Text>
          </View>

          {/* Genres */}
          <View style={styles.genreContainer}>
            {movie.genres.map((genre, index) => (
              <View key={index} style={styles.genreTag}>
                <Text style={styles.genreText}>{genre}</Text>
              </View>
            ))}
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.watchButton}
              onPress={() => handlePlayVideo()}
            >
              <LinearGradient
                colors={[colors.accent, colors.secondaryDark]}
                style={styles.watchButtonGradient}
              >
                <Text style={styles.watchButtonText}>▶ Watch Now</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            {(movie.status === 'Ongoing' || movie.status === 'Upcoming') && (
              <TouchableOpacity
                style={styles.reminderButton}
                onPress={handleScheduleReminder}
              >
                <Text style={styles.reminderButtonText}>🔔 Reminder</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Synopsis</Text>
            <Text style={styles.description}>{movie.description}</Text>
          </View>

          {/* Episodes */}
          {movie.category === 'Series' && movie.episodes && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Episodes ({movie.episodes.length})
              </Text>
              <FlatList
                data={movie.episodes}
                renderItem={renderEpisode}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Video Player Modal */}
      <Modal
        visible={showPlayer}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={handleClosePlayer}
      >
        <View style={styles.playerContainer}>
          <Video
            ref={videoRef}
            source={{ uri: selectedEpisode?.video || movie.video }}
            style={styles.video}
            useNativeControls
            resizeMode={ResizeMode.CONTAIN}
            shouldPlay={isPlaying}
            isLooping
            onError={(error) => console.error('Video error:', error)}
          />
          <TouchableOpacity
            style={styles.closePlayerButton}
            onPress={handleClosePlayer}
          >
            <Text style={styles.closePlayerText}>✕ Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  headerContainer: {
    height: height * 0.45,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  headerGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.3,
  },
  headerButtons: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: colors.text,
    fontSize: 24,
  },
  favoriteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 20,
  },
  playOverlay: {
    position: 'absolute',
    bottom: height * 0.1,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  playMainButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.large,
  },
  playMainButtonText: {
    color: colors.text,
    fontSize: 28,
    marginLeft: 4,
  },
  content: {
    padding: spacing.md,
    marginTop: -spacing.xl,
  },
  titleContainer: {
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  typeTagText: {
    color: colors.text,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
  },
  categoryTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surface,
  },
  categoryTagText: {
    color: colors.text,
    fontSize: typography.fontSize.sm,
  },
  statusTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusTagText: {
    color: colors.text,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  rating: {
    color: colors.warning,
    fontSize: typography.fontSize.md,
  },
  duration: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.md,
  },
  releaseDate: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.md,
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  genreTag: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  genreText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  watchButton: {
    flex: 1,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  watchButtonGradient: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  watchButtonText: {
    color: colors.text,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semiBold,
  },
  reminderButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reminderButtonText: {
    color: colors.text,
    fontSize: typography.fontSize.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  episodeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  episodeNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  episodeNumberText: {
    color: colors.text,
    fontWeight: typography.fontWeight.bold,
  },
  episodeInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  episodeTitle: {
    color: colors.text,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
  },
  episodeDate: {
    color: colors.textMuted,
    fontSize: typography.fontSize.sm,
    marginTop: 2,
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButtonText: {
    color: colors.accent,
    fontSize: 14,
  },
  playerContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
  },
  video: {
    flex: 1,
  },
  closePlayerButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: colors.overlay,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  closePlayerText: {
    color: colors.text,
    fontSize: typography.fontSize.md,
  },
});

export default DetailsScreen;
