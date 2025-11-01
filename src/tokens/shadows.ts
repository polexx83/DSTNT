/**
 * Shadow tokens для DSTNT Design System
 * 
 * Источник: Figma файл 03.MKVP--Token
 * Последняя синхронизация: 2025-10-27
 */

export const shadows = {
  // Light theme shadows
  light: {
    // Для небольших элементов (дропдауны, меню) - "Light web/Clickable Default"
    clickableDefault: '0 4px 8px rgba(138, 150, 168, 0.40), 0 -2px 4px rgba(138, 150, 168, 0.08)',
    // Для больших карточек - "Light web/Big shadow"
    big: '0 4px 40px rgba(138, 150, 168, 0.20)',
    // Легкая тень - "Light web/Light-Shadow"
    light: '0 0 16px rgba(0, 0, 0, 0.04)',
  },

  // Dark theme shadows
  dark: {
    // Для небольших элементов (дропдауны, меню) - "Dark web/Clickable Default"
    clickableDefault: '0 4px 8px rgba(0, 0, 0, 0.40), 0 -2px 4px rgba(0, 0, 0, 0.08)',
    // Для больших карточек - "Dark web/Big shadow"
    big: '0 4px 40px rgba(0, 0, 0, 0.20)',
    // Легкая тень - "Dark web/Light-Shadow"
    light: '0 0 16px rgba(0, 0, 0, 0.08)',
  },

  // Simplified CSS values (упрощенные для использования в CSS)
  sm: '0 2px 4px rgba(0, 0, 0, 0.08)',
  base: '0 4px 8px rgba(138, 150, 168, 0.40)',
  md: '0 8px 16px rgba(0, 0, 0, 0.16)',
  lg: '0 16px 32px rgba(0, 0, 0, 0.20)',
  xl: '0 24px 48px rgba(0, 0, 0, 0.24)',
} as const;

/**
 * Типы теней для TypeScript
 */
export type ShadowTokens = typeof shadows;
export type ShadowLevel = keyof typeof shadows;
