/**
 * Цветовая палитра DSTNT Design System
 * 
 * Источник: Figma файл 03.MKVP--Token
 * Последняя синхронизация: 2025-10-27
 */

export const colors = {
  // Primary - Основной цвет бренда
  primary: {
    default: '#0062ff', // Primary blue
    hover: '#1760cf', // Primary hover
    active: '#0046e2', // Primary dark blue
    darker: '#0132b0', // Primary darker blue
  },

  // Link - Цвета ссылок
  link: {
    default: '#4788ea', // Link blue
    hover: '#1a6be5', // Link hover
    active: '#1760cf', // Link active
  },

  // Semantic colors - Семантические цвета
  success: {
    default: '#49b56e', // Success green
    light: '#e1fbe6', // Success light background
    dark: '#1d3345', // Success dark
    border: '#2abb5a', // Success border color
  },
  
  warning: {
    default: '#fe8c19', // Orange accent
    light: '#fff7f0', // Warning light background
    dark: '#322c25', // Warning dark
  },
  
  error: {
    default: '#f64e4e', // Error red
    alternate: '#e04353', // Error alternate
    light: '#f9e5e7', // Error light background
    dark: '#713636', // Error dark
  },
  
  info: {
    default: '#1c7ec6', // Info blue
    light: '#edf5ff', // Info light background
  },

  // Neutral - Нейтральные цвета
  gray: {
    50: '#f6f6f6', // Very light background
    100: '#ebebeb', // Light gray border
    150: '#e5e7eb', // Light gray для disabled
    200: '#e2e5e9', // Border light
    300: '#dde3ea', // Light border
    400: '#d4d4d4', // Disabled
    450: '#4c4c4c', // Gray medium для кнопок
    500: '#8995a8', // Gray blue light
    600: '#74777f', // Neutral gray
    700: '#5e6d83', // Gray blue
    800: '#4c5767', // Gray blue dark
    900: '#2b313b', // Dark blue-gray
  },

  // Light theme background
  light: {
    pagePrimary: '#ffffff', // Основной фон у страниц
    cardPrimary: '#f6f6f6', // Основной фон у карточек
    secondary: '#f1f2f4', // Background light
    tertiary: '#fbfbfb', // Very light gray
  },

  // Dark theme background
  dark: {
    pagePrimary: '#161617', // Dark background
    cardPrimary: '#1d1e26', // Dark surface
    secondary: '#474a59', // Background dark
    tertiary: '#2b313b', // Dark blue-gray
  },

  // Text - Текст
  text: {
    primary: '#161617', // Основной текст
    secondary: '#8d939d', // Вторичный текст
    tertiary: '#7f7f7f', // Дополнительный текст
    disabled: '#d4d4d4', // Disabled текст
    inverse: '#ffffff', // Инвертированный текст
  },

  // Border - Границы
  border: {
    light: '#dde3ea', // Light border
    base: '#ebebeb', // Light gray border
    dark: '#2b313b', // Dark blue-gray
  },

  // Static colors - Статичные цвета (не меняются при смене темы)
  static: {
    white: '#ffffff',
    black: '#000000',
  },

  // Overlay - Цвета для затемнения макета
  overlay: {
    light: '#d8d9db', // 40% opacity - для поиска, drawer
    dark: '#74787e',  // 80% opacity - для модалок, видео
  },
} as const;

/**
 * Типы цветов для TypeScript
 */
export type ColorPalette = typeof colors;
export type PrimaryColor = keyof typeof colors.primary;
