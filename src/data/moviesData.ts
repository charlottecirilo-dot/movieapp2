export interface Movie {
  id: string;
  title: string;
  type: 'BL' | 'GL';
  category: 'Series' | 'Movie';
  status: 'Ongoing' | 'Upcoming' | 'Completed';
  releaseDate: string;
  description: string;
  poster: string;
  video: string;
  episodes?: Episode[];
  genres: string[];
  rating: number;
  duration?: string;
}

export interface Episode {
  id: string;
  number: number;
  title: string;
  releaseDate: string;
  video?: string;
}

export interface CalendarEvent {
  id: string;
  date: string;
  title: string;
  type: 'episode' | 'premiere';
  showId: string;
  episodeNumber?: number;
}

export const moviesData: Movie[] = [
  {
    id: '1',
    title: 'Gap The Series',
    type: 'GL',
    category: 'Series',
    status: 'Completed',
    releaseDate: '2023-01-01',
    description: 'The story of Mon and Sam, two women from different worlds who find themselves drawn to each other despite the obstacles in their way.',
    poster: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    episodes: [
      { id: '1-1', number: 1, title: 'Episode 1: The Beginning', releaseDate: '2023-01-01' },
      { id: '1-2', number: 2, title: 'Episode 2: Feelings', releaseDate: '2023-01-08' },
      { id: '1-3', number: 3, title: 'Episode 3: Confession', releaseDate: '2023-01-15' },
      { id: '1-4', number: 4, title: 'Episode 4: Together', releaseDate: '2023-01-22' },
      { id: '1-5', number: 5, title: 'Episode 5: Challenge', releaseDate: '2023-01-29' },
      { id: '1-6', number: 6, title: 'Episode 6: Truth', releaseDate: '2023-02-05' },
      { id: '1-7', number: 7, title: 'Episode 7: Love', releaseDate: '2023-02-12' },
      { id: '1-8', number: 8, title: 'Episode 8: Forever', releaseDate: '2023-02-19' },
    ],
    genres: ['Romance', 'Drama'],
    rating: 4.8,
  },
  {
    id: '2',
    title: 'KinnPorsche',
    type: 'BL',
    category: 'Series',
    status: 'Completed',
    releaseDate: '2022-04-02',
    description: 'The story of Kinn, the second son of a mafia family, and Porsche, a college student who becomes his bodyguard.',
    poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    episodes: [
      { id: '2-1', number: 1, title: 'Episode 1: Bodyguard', releaseDate: '2022-04-02' },
      { id: '2-2', number: 2, title: 'Episode 2: The Deal', releaseDate: '2022-04-09' },
      { id: '2-3', number: 3, title: 'Episode 3: Tension', releaseDate: '2022-04-16' },
      { id: '2-4', number: 4, title: 'Episode 4: Feelings', releaseDate: '2022-04-23' },
      { id: '2-5', number: 5, title: 'Episode 5: Conflict', releaseDate: '2022-04-30' },
      { id: '2-6', number: 6, title: 'Episode 6: Trust', releaseDate: '2022-05-07' },
      { id: '2-7', number: 7, title: 'Episode 7: Love', releaseDate: '2022-05-14' },
      { id: '2-8', number: 8, title: 'Episode 8: End', releaseDate: '2022-05-21' },
    ],
    genres: ['Action', 'Romance', 'Drama'],
    rating: 4.9,
  },
  {
    id: '3',
    title: 'The Eclipse',
    type: 'BL',
    category: 'Series',
    status: 'Completed',
    releaseDate: '2022-11-19',
    description: 'A story about two students who are bound by a curse that requires them to be together during solar eclipses.',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    episodes: [
      { id: '3-1', number: 1, title: 'Episode 1: The Curse', releaseDate: '2022-11-19' },
      { id: '3-2', number: 2, title: 'Episode 2: Discovery', releaseDate: '2022-11-26' },
      { id: '3-3', number: 3, title: 'Episode 3: Connection', releaseDate: '2022-12-03' },
      { id: '3-4', number: 4, title: 'Episode 4: Bond', releaseDate: '2022-12-10' },
    ],
    genres: ['Fantasy', 'Romance', 'Drama'],
    rating: 4.5,
  },
  {
    id: '4',
    title: 'Only Friends',
    type: 'BL',
    category: 'Series',
    status: 'Completed',
    releaseDate: '2023-09-23',
    description: 'A story exploring the complex relationships between friends and lovers in a group of young adults.',
    poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    episodes: [
      { id: '4-1', number: 1, title: 'Episode 1: Friends', releaseDate: '2023-09-23' },
      { id: '4-2', number: 2, title: 'Episode 2: Secrets', releaseDate: '2023-09-30' },
      { id: '4-3', number: 3, title: 'Episode 3: Feelings', releaseDate: '2023-10-07' },
      { id: '4-4', number: 4, title: 'Episode 4: Choices', releaseDate: '2023-10-14' },
    ],
    genres: ['Romance', 'Drama'],
    rating: 4.6,
  },
  {
    id: '5',
    title: 'The Love of Siam',
    type: 'GL',
    category: 'Movie',
    status: 'Completed',
    releaseDate: '2022-11-22',
    description: 'A heartwarming story of two women finding love in the bustling city of Bangkok.',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    genres: ['Romance', 'Drama'],
    rating: 4.7,
    duration: '2h 10m',
  },
  {
    id: '6',
    title: 'Bad Buddy',
    type: 'BL',
    category: 'Series',
    status: 'Completed',
    releaseDate: '2021-10-08',
    description: 'The story of two rival families whose children fall in love with each other.',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    episodes: [
      { id: '6-1', number: 1, title: 'Episode 1: Enemies', releaseDate: '2021-10-08' },
      { id: '6-2', number: 2, title: 'Episode 2: Rivals', releaseDate: '2021-10-15' },
      { id: '6-3', number: 3, title: 'Episode 3: Change', releaseDate: '2021-10-22' },
      { id: '6-4', number: 4, title: 'Episode 4: Feelings', releaseDate: '2021-10-29' },
      { id: '6-5', number: 5, title: 'Episode 5: Together', releaseDate: '2021-11-05' },
      { id: '6-6', number: 6, title: 'Episode 6: End', releaseDate: '2021-11-12' },
    ],
    genres: ['Romance', 'Comedy', 'Drama'],
    rating: 4.8,
  },
  {
    id: '7',
    title: 'Love of Nature',
    type: 'GL',
    category: 'Series',
    status: 'Ongoing',
    releaseDate: '2024-01-15',
    description: 'Two women meet in a small coastal town and find love through their shared love of nature.',
    poster: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    episodes: [
      { id: '7-1', number: 1, title: 'Episode 1: Meeting', releaseDate: '2024-01-15' },
      { id: '7-2', number: 2, title: 'Episode 2: Connection', releaseDate: '2024-01-22' },
      { id: '7-3', number: 3, title: 'Episode 3: Growing', releaseDate: '2024-01-29' },
    ],
    genres: ['Romance', 'Drama', 'Nature'],
    rating: 4.4,
  },
  {
    id: '8',
    title: 'Moonlight Chicken',
    type: 'BL',
    category: 'Series',
    status: 'Completed',
    releaseDate: '2023-02-03',
    description: 'A romantic story set in a restaurant, featuring a chef and a delivery guy who fall in love.',
    poster: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    episodes: [
      { id: '8-1', number: 1, title: 'Episode 1: The Restaurant', releaseDate: '2023-02-03' },
      { id: '8-2', number: 2, title: 'Episode 2: Delivery', releaseDate: '2023-02-10' },
      { id: '8-3', number: 3, title: 'Episode 3: Feelings', releaseDate: '2023-02-17' },
      { id: '8-4', number: 4, title: 'Episode 4: Love', releaseDate: '2023-02-24' },
    ],
    genres: ['Romance', 'Drama'],
    rating: 4.7,
  },
  {
    id: '9',
    title: 'My Secret Romance',
    type: 'GL',
    category: 'Movie',
    status: 'Upcoming',
    releaseDate: '2024-03-20',
    description: 'A romantic movie about a woman who falls in love with a mysterious woman she meets at a café.',
    poster: 'https://images.unsplash.com/photo-1489549132488-d00b7eee80f1?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    genres: ['Romance', 'Drama'],
    rating: 0,
    duration: '1h 55m',
  },
  {
    id: '10',
    title: 'We Best Love',
    type: 'BL',
    category: 'Series',
    status: 'Completed',
    releaseDate: '2021-03-15',
    description: 'A story about two high school friends who reunite years later and discover their feelings for each other.',
    poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    episodes: [
      { id: '10-1', number: 1, title: 'Episode 1: Reunion', releaseDate: '2021-03-15' },
      { id: '10-2', number: 2, title: 'Episode 2: Memories', releaseDate: '2021-03-22' },
      { id: '10-3', number: 3, title: 'Episode 3: Feelings', releaseDate: '2021-03-29' },
      { id: '10-4', number: 4, title: 'Episode 4: Confession', releaseDate: '2021-04-05' },
    ],
    genres: ['Romance', 'Drama'],
    rating: 4.6,
  },
  {
    id: '11',
    title: 'Reverse',
    type: 'GL',
    category: 'Series',
    status: 'Completed',
    releaseDate: '2023-06-01',
    description: 'A story about two women who meet in an unexpected way and their journey of love and self-discovery.',
    poster: 'https://images.unsplash.com/photo-1516410529446-2c777cb7366d?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    episodes: [
      { id: '11-1', number: 1, title: 'Episode 1: Encounter', releaseDate: '2023-06-01' },
      { id: '11-2', number: 2, title: 'Episode 2: Twist', releaseDate: '2023-06-08' },
      { id: '11-3', number: 3, title: 'Episode 3: Love', releaseDate: '2023-06-15' },
    ],
    genres: ['Romance', 'Drama', 'Mystery'],
    rating: 4.5,
  },
  {
    id: '12',
    title: 'Love in the Moonlight',
    type: 'BL',
    category: 'Series',
    status: 'Ongoing',
    releaseDate: '2024-02-10',
    description: 'A romantic story set in historical Thailand, featuring two princes who fall in love.',
    poster: 'https://images.unsplash.com/photo-1532707187824-512a7e4e27e2?w=400',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    episodes: [
      { id: '12-1', number: 1, title: 'Episode 1: Palace', releaseDate: '2024-02-10' },
      { id: '12-2', number: 2, title: 'Episode 2: Meeting', releaseDate: '2024-02-17' },
      { id: '12-3', number: 3, title: 'Episode 3: Feelings', releaseDate: '2024-02-24' },
    ],
    genres: ['Historical', 'Romance', 'Drama'],
    rating: 4.7,
  },
];

export const calendarEvents: CalendarEvent[] = [
  {
    id: 'c1',
    date: '2024-03-15',
    title: 'GL Series Episode 3',
    type: 'episode',
    showId: '7',
    episodeNumber: 3,
  },
  {
    id: 'c2',
    date: '2024-03-18',
    title: 'BL Movie Premiere',
    type: 'premiere',
    showId: '9',
  },
  {
    id: 'c3',
    date: '2024-03-20',
    title: 'BL Series Episode 6',
    type: 'episode',
    showId: '12',
    episodeNumber: 3,
  },
  {
    id: 'c4',
    date: '2024-03-22',
    title: 'GL Series Episode 4',
    type: 'episode',
    showId: '7',
    episodeNumber: 4,
  },
  {
    id: 'c5',
    date: '2024-03-25',
    title: 'BL Series Episode 7',
    type: 'episode',
    showId: '12',
    episodeNumber: 4,
  },
  {
    id: 'c6',
    date: '2024-04-01',
    title: 'New GL Series Premiere',
    type: 'premiere',
    showId: '1',
  },
];

export const getCategories = () => {
  return [
    { id: 'all', label: 'All' },
    { id: 'BL', label: 'BL Series' },
    { id: 'GL', label: 'GL Series' },
    { id: 'BL-Movie', label: 'BL Movies' },
    { id: 'GL-Movie', label: 'GL Movies' },
  ];
};

export const filterByCategory = (category: string): Movie[] => {
  if (category === 'all') return moviesData;
  if (category === 'BL') return moviesData.filter((m) => m.type === 'BL' && m.category === 'Series');
  if (category === 'GL') return moviesData.filter((m) => m.type === 'GL' && m.category === 'Series');
  if (category === 'BL-Movie') return moviesData.filter((m) => m.type === 'BL' && m.category === 'Movie');
  if (category === 'GL-Movie') return moviesData.filter((m) => m.type === 'GL' && m.category === 'Movie');
  return moviesData;
};

export const searchMovies = (query: string): Movie[] => {
  const lowerQuery = query.toLowerCase();
  return moviesData.filter(
    (movie) =>
      movie.title.toLowerCase().includes(lowerQuery) ||
      movie.genres.some((genre) => genre.toLowerCase().includes(lowerQuery))
  );
};

export const getMovieById = (id: string): Movie | undefined => {
  return moviesData.find((movie) => movie.id === id);
};
