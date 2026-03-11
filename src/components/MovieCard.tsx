import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Movie } from '../data/moviesData';
import { colors, borderRadius, spacing, typography, shadows } from '../utils/theme';
import { useFavorites } from '../context/FavoritesContext';

interface MovieCardProps {
  movie: Movie;
  onPress: () => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.md * 3) / 2;

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.posterContainer}>
        <Image
          source={{ uri: movie.poster }}
          style={styles.poster}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(movie.id)}
        >
          <Text style={styles.favoriteIcon}>{favorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
        <View style={[
          styles.typeTag,
          { backgroundColor: movie.type === 'BL' ? colors.blColor : colors.glColor }
        ]}>
          <Text style={styles.typeTagText}>{movie.type}</Text>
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
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <View style={styles.metaContainer}>
          <Text style={styles.category}>{movie.category}</Text>
          {movie.rating > 0 && (
            <Text style={styles.rating}>⭐ {movie.rating.toFixed(1)}</Text>
          )}
        </View>
        <View style={styles.genreContainer}>
          {movie.genres.slice(0, 2).map((genre, index) => (
            <View key={index} style={styles.genreTag}>
              <Text style={styles.genreText}>{genre}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  posterContainer: {
    width: '100%',
    height: cardWidth * 1.4,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.overlay,
    borderRadius: borderRadius.round,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 16,
  },
  typeTag: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  typeTagText: {
    color: colors.text,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  statusTag: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusTagText: {
    color: colors.text,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semiBold,
  },
  infoContainer: {
    padding: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semiBold,
    marginBottom: spacing.xs,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  category: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
  },
  rating: {
    color: colors.warning,
    fontSize: typography.fontSize.sm,
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  genreTag: {
    backgroundColor: colors.surfaceLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  genreText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
  },
});

export default MovieCard;
