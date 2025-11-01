/**
 * @fileoverview Центральная точка экспорта всех токенов дизайна
 * @module @dstnt/tokens
 */

// Импорт токенов
import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { shadows } from './shadows';
import { borders } from './borders';
import { animations } from './animations';

// Ре-экспорт всех токенов
export * from './colors';
export * from './typography';
export * from './spacing';
export * from './shadows';
export * from './borders';
export * from './animations';

/**
 * Полный набор токенов DSTNT Design System
 */
export interface DesignTokens {
  colors: typeof colors;
  typography: typeof typography;
  spacing: typeof spacing;
  shadows: typeof shadows;
  borders: typeof borders;
  animations: typeof animations;
}

/**
 * Экспорт всех токенов как единого объекта
 */
export const tokens: DesignTokens = {
  colors,
  typography,
  spacing,
  shadows,
  borders,
  animations,
};
