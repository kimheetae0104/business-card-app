/**
 * Design System - Colors
 * Based on Tailwind CSS color palette
 */

export const colors = {
  // Primary Colors
  primary: {
    50: '#e8f3ff',
    100: '#d1e7ff',
    200: '#a3d0ff',
    300: '#75b9ff',
    400: '#47a2ff',
    500: '#3182f6', // Toss Blue
    600: '#1b64da',
    700: '#154eac',
    800: '#0f387e',
    900: '#092150',
  },

  // Secondary Colors
  secondary: {
    50: '#f9fafb',
    100: '#f2f4f6', // background
    200: '#e5e8eb', // borders, dividers
    300: '#d1d6db',
    400: '#b0b8c1',
    500: '#8b95a1', // Toss Gray
    600: '#6b7684',
    700: '#4e5968', // secondary text
    800: '#333d4b',
    900: '#191f28', // Toss Black (Primary Text)
  },

  // Neutral Colors
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },

  // Semantic Colors
  success: {
    light: '#6ddb91',
    main: '#34c759', // Toss Green
    dark: '#248a3d',
  },

  error: {
    light: '#f99e9e',
    main: '#f04452', // Toss Red
    dark: '#b3131f',
  },

  warning: {
    light: '#ffdf8f',
    main: '#ffcc00', // Toss Yellow
    dark: '#b38f00',
  },

  info: {
    light: '#7dd3fc',
    main: '#0ea5e9',
    dark: '#0284c7',
  },

  // UI Colors
  background: {
    default: '#f2f4f6', // Toss App Background
    paper: '#ffffff', // Cards
    dark: '#1c1c1e',
  },

  text: {
    primary: '#191f28', // Toss strong text
    secondary: '#4e5968', // Toss sub text
    disabled: '#8b95a1', // Toss hint text
    inverse: '#ffffff',
  },

  border: {
    light: '#f2f4f6',
    main: '#e5e8eb',
    dark: '#d1d6db',
  },

  // Card Colors
  card: {
    background: '#ffffff',
    shadow: 'rgba(0, 0, 0, 0.04)',
    shadowDark: 'rgba(0, 0, 0, 0.08)',
  },

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
} as const;

/**
 * Predefined card background colors for templates
 */
export const cardBackgroundColors = [
  { name: 'White', value: '#ffffff' },
  { name: 'Black', value: '#000000' },
  { name: 'Navy', value: '#1e3a8a' },
  { name: 'Blue', value: '#2563eb' },
  { name: 'Purple', value: '#7c3aed' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Orange', value: '#ea580c' },
  { name: 'Green', value: '#16a34a' },
  { name: 'Teal', value: '#0d9488' },
] as const;
