/**
 * remAIn Design System
 * Concept: Abstract, Safe, Non-judgmental
 * Colors: Soft, Muted, Nature-inspired
 */

const tintColorLight = '#2a9d8f';
const tintColorDark = '#FFFFFF';

export const Colors = {
  light: {
    text: '#264653',
    background: '#F0F4F8', // Warm cool grey
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
    surface: '#FFFFFF',
    primary: '#2a9d8f',   // Soft Teal
    secondary: '#e9c46a', // Muted Sand
    accent: '#f4a261',    // Warm Earth
    muted: '#8D99AE',
    error: '#E76F51',     // Soft Red
    success: '#2A9D8F',
  },
  dark: {
    text: '#EDF2F4',
    background: '#1D232A', // Deep Navy Grey
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
    surface: '#2B3440',
    primary: '#64D2C3',   // Brighter Teal for dark mode
    secondary: '#FFE08F',
    accent: '#FFB888',
    muted: '#8D99AE',
    error: '#FF8A65',
    success: '#64D2C3',
  },
};

export const Layout = {
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
  },
  radius: {
    s: 8,
    m: 16,
    l: 24,
    xl: 32, // Smooth abstract shapes
  },
};
