/**
 * Отступы DSTNT Design System
 * 
 * TODO: Заменить на значения из Figma когда будут предоставлены токены
 */

export const spacing = {
  // Base units
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
  xxxl: '64px',

  // Semantic spacing - Семантические отступы
  semantic: {
    component: {
      // Padding внутри компонентов
      small: '4px 8px',
      medium: '8px 16px',
      large: '12px 24px',
    },
    layout: {
      // Отступы между блоками
      small: '16px',
      medium: '24px',
      large: '32px',
    },
    section: {
      // Отступы между секциями
      small: '32px',
      medium: '48px',
      large: '64px',
    },
  },
} as const;

/**
 * Типы отступов для TypeScript
 */
export type SpacingTokens = typeof spacing;
export type SpacingScale = keyof Omit<typeof spacing, 'semantic'>;

