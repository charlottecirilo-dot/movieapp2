import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Movie } from '../data/moviesData';
import { getCategories, filterByCategory, searchMovies } from '../data/moviesData';
import { colors, spacing, typography } from '../utils/theme';
import MovieCard from '../components/MovieCard';
import CategoryTabs from '../components/CategoryTabs';
import SearchBar from '../components/SearchBar';

interface HomeScreenProps {
  onMoviePress: (movie: Movie) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onMoviePress }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = getCategories();

  const filteredMovies = useMemo(() => {
    let movies = filterByCategory(selectedCategory);
    
    if (searchQuery.trim()) {
      movies = searchMovies(searchQuery);
      if (selectedCategory !== 'all') {
        movies = movies.filter(m => {
          if (selectedCategory === 'BL') return m.type === 'BL' && m.category === 'Series';
          if (selectedCategory === 'GL') return m.type === 'GL' && m.category === 'Series';
          if (selectedCategory === 'BL-Movie') return m.type === 'BL' && m.category === 'Movie';
          if (selectedCategory === 'GL-Movie') return m.type === 'GL' && m.category === 'Movie';
          return true;
        });
      }
    }
    
    return movies;
  }, [selectedCategory, searchQuery]);

  const renderMovie = ({ item }: { item: Movie }) => (
    <MovieCard movie={item} onPress={() => onMoviePress(item)} />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[colors.background, colors.backgroundLight]}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>BL & GL Universe</Text>
            <Text style={styles.headerSubtitle}>
              {filteredMovies.length} {filteredMovies.length === 1 ? 'show' : 'shows'} available
            </Text>
          </View>

          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search by title or genre..."
          />

          <CategoryTabs
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <FlatList
            data={filteredMovies}
            renderItem={renderMovie}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>🎬</Text>
                <Text style={styles.emptyText}>No movies found</Text>
                <Text style={styles.emptySubtext}>
                  Try adjusting your search or filters
                </Text>
              </View>
            }
          />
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
    paddingTop: spacing.md,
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
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: spacing.xxl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text,
  },
  emptySubtext: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});

export default HomeScreen;
