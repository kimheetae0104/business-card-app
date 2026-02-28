/**
 * Design System - Sizes and Spacing
 */

import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const sizes = {
  // Screen
  screen: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },

  // Business Card Dimensions
  // Standard business card: 3.5" × 2" (ratio 1.75:1)
  card: {
    aspectRatio: 1.75,
    width: SCREEN_WIDTH * 0.85, // 85% of screen width
    get height() {
      return this.width / this.aspectRatio;
    },
    borderRadius: 12,
  },

  // Spacing (8px base unit)
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Icon Sizes
  icon: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 32,
    xl: 48,
  },

  // Typography
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 24,
    xxxl: 32,
  },

  // Border Radius
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    round: 999,
  },

  // Border Width
  borderWidth: {
    thin: 1,
    medium: 2,
    thick: 3,
  },

  // Header
  header: {
    height: 60,
  },

  // Tab Bar
  tabBar: {
    height: 60,
  },

  // Button
  button: {
    height: {
      sm: 32,
      md: 44,
      lg: 56,
    },
    minWidth: 88,
  },

  // Input
  input: {
    height: 44,
    borderRadius: 8,
  },

  // QR Code
  qr: {
    size: SCREEN_WIDTH * 0.7,
  },
} as const;

/**
 * Animation durations (in milliseconds)
 */
export const durations = {
  fast: 200,
  normal: 300,
  slow: 500,
  cardFlip: 600,
} as const;

/**
 * Z-index layers
 */
export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  tooltip: 1600,
} as const;
