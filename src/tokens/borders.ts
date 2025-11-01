/**
 * Border tokens для DSTNT Design System
 * 
 * Источник: Figma файл 03.MKVP--Token
 * Последняя синхронизация: 2025-10-27
 */

export const borders = {
  // Border radius (радиус скругления)
  radius: {
    none: '0',
    sm: '8px', // Маленькие элементы (кнопки, инпуты)
    base: '12px', // Карточки, дропдауны
    md: '16px', // Большие карточки
    lg: '24px', // Chips, круглые аватары
    xl: '30px', // Внешний контейнер Avatar 284px
    xxl: '20px', // Внутренний элемент Avatar 284px
    full: '9999px',
  },
  
  // Border width (толщина границ)
  width: {
    none: '0',
    thin: '1px', // Базовая толщина
    base: '2px',
    thick: '3px',
  },

  // Border style (стиль границ)
  style: {
    solid: 'solid',
    dashed: 'dashed',
    dotted: 'dotted',
  },

  // Стандартные границы
  standard: {
    align: 'inside', // Выравнивание внутрь
    color: '#dde3ea', // Светлая граница (light theme)
    width: '1px',
  },
} as const;

/**
 * Типы границ для TypeScript
 */
export type BorderTokens = typeof borders;
export type BorderWidth = keyof typeof borders.width;
export type BorderRadius = keyof typeof borders.radius;
export type BorderStyle = keyof typeof borders.style;
