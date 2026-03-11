export const colors = {
  // Primary colors - Pastel Purple/Lavender theme
  primary: '#E6E6FA',        // Lavender
  primaryDark: '#D8BFD8',     // Thistle
  primaryLight: '#F5F5FF',    // Light lavender
  
  // Secondary colors - Pink
  secondary: '#FFB6C1',       // Light Pink
  secondaryDark: '#FF69B4',   // Hot Pink
  secondaryLight: '#FFC0CB',  // Pink
  
  // Accent - Soft Purple
  accent: '#9370DB',           // Medium Purple
  accentDark: '#8A2BE2',      // Blue Violet
  accentLight: '#DDA0DD',     // Plum
  
  // Background colors
  background: '#1A1A2E',      // Dark purple-blue
  backgroundLight: '#16213E', // Darker blue
  surface: '#2D2D44',         // Card background
  surfaceLight: '#3D3D5C',    // Lighter surface
  
  // Text colors
  text: '#FFFFFF',
  textSecondary: '#B8B8D1',
  textMuted: '#8888A0',
  
  // Status colors
  success: '#4CAF50',
  warning: '#FFC107',
  error: '#FF5252',
  
  // Other
  border: '#4A4A6A',
  overlay: 'rgba(0, 0, 0, 0.5)',
  transparent: 'transparent',
  
  // Gradient colors
  gradientStart: '#FF69B4',   // Hot Pink
  gradientEnd: '#9370DB',     // Medium Purple
  
  // Category colors
  blColor: '#6495ED',         // Cornflower Blue for BL
  glColor: '#FF69B4',         // Hot Pink for GL
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};

export const typography = {
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const glassmorphism = {
  background: 'rgba(255, 255, 255, 0.1)',
  borderWidth: 1,
  borderColor: 'rgba(255, 255, 255, 0.2)',
};
