/**
 * Типографика DSTNT Design System
 * 
 * Источник: Figma файл 04.MKVP--Fonts
 * Последняя синхронизация: 2025-10-31
 * 
 * Все стили разделены на Desktop и Mobile
 * Полный список стилей доступен в Figma: https://www.figma.com/design/NK0LCUXAV3P1MsZHLxYl1Q/04.MKVP--Fonts
 * 
 * Основной шрифт: Noto Sans
 * Используется для всего текста в системе. Всегда используйте typography.fontFamily.base
 * для получения правильного шрифта вместо хардкода названия.
 * 
 * Доступные начертания (font weights):
 * - 100 (Thin)
 * - 200 (ExtraLight)
 * - 300 (Light)
 * - 400 (Regular) - используется по умолчанию
 * - 500 (Medium)
 * - 600 (SemiBold)
 * - 700 (Bold)
 * - 800 (ExtraBold)
 * - 900 (Black)
 * 
 * Все начертания подключены через Google Fonts в index.html
 * Подробнее: docs/typography-weights.md
 */

/**
 * Маппинг названий начертаний на числовые значения font-weight
 * 
 * Используйте для удобного доступа к весам шрифта:
 * 
 * ```typescript
 * import { fontWeights } from '@dstnt/tokens';
 * 
 * const style = {
 *   fontWeight: fontWeights.bold, // 700
 * };
 * ```
 */
export const fontWeights = {
  thin: 100,
  extraLight: 200,
  light: 300,
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
  extraBold: 800,
  black: 900,
} as const;

export const typography = {
  // Font families
  // Основной шрифт: Noto Sans
  fontFamily: {
    base: '"Noto Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    mono: 'Monaco, Menlo, "Ubuntu Mono", "Courier New", monospace',
  },

  // Desktop styles
  desktop: {
    // Headers - Заголовки
    header: {
      hL1: { name: 'Desktop/Header/HL1', fontSize: '72px', fontWeight: 700, lineHeight: '80px', description: 'Самый большой заголовок для лендингов' },
      hL2: { name: 'Desktop/Header/HL2', fontSize: '56px', fontWeight: 700, lineHeight: '64px', description: 'Большой заголовок для лендингов' },
      hL3: { name: 'Desktop/Header/HL3', fontSize: '48px', fontWeight: 700, lineHeight: '56px', description: 'Большой заголовок для лендингов' },
      h1: { name: 'Desktop/Header/H1', fontSize: '40px', fontWeight: 700, lineHeight: '48px', description: 'Заголовок первого уровня' },
      h2: { name: 'Desktop/Header/H2', fontSize: '34px', fontWeight: 700, lineHeight: '40px', description: 'Заголовок второго уровня' },
      h3: { name: 'Desktop/Header/H3', fontSize: '28px', fontWeight: 700, lineHeight: '36px', description: 'Заголовок третьего уровня' },
      h4: { name: 'Desktop/Header/H4', fontSize: '24px', fontWeight: 700, lineHeight: '32px', description: 'Заголовок четвертого уровня' },
      h5: { name: 'Desktop/Header/H5', fontSize: '20px', fontWeight: 700, lineHeight: '28px', description: 'Заголовок пятого уровня' },
      h6: { name: 'Desktop/Header/H6', fontSize: '18px', fontWeight: 700, lineHeight: '24px', description: 'Заголовок шестого уровня' },
    },

    // Subtitles - Подзаголовки
    subtitle: {
      subtitle0: { name: 'Desktop/Subtitle/Subtitle 0', fontSize: '18px', fontWeight: 700, lineHeight: 1.2 },
      subtitle1: { name: 'Desktop/Subtitle/Subtitle 1', fontSize: '18px', fontWeight: 600, lineHeight: 1.2, description: 'Крупный шрифт параграфа' },
      subtitle2: { name: 'Desktop/Subtitle/Subtitle 2', fontSize: '16px', fontWeight: 600, lineHeight: 1.2, description: 'Акцентированный текст' },
      subtitle3: { name: 'Desktop/Subtitle/Subtitle 3', fontSize: '14px', fontWeight: 600, lineHeight: 1.2, description: 'Акцентированный текст' },
    },

    // Body - Основной текст
    body: {
      body300Long: { name: 'Desktop/Body/Body 300 Long', fontSize: '20px', fontWeight: 500, lineHeight: 1.45, description: 'Большой шрифт для длинных текстов' },
      body300Short: { name: 'Desktop/Body/Body 300 Short', fontSize: '20px', fontWeight: 500, lineHeight: 1.15, description: 'Большой шрифт для коротких текстов' },
      body200Long: { name: 'Desktop/Body/Body 200 Long', fontSize: '16px', fontWeight: 500, lineHeight: 1.45, description: 'Для набора больших текстов' },
      body200Short: { name: 'Desktop/Body/Body 200 Short', fontSize: '16px', fontWeight: 500, lineHeight: 1.15, description: 'Для набора коротких текстов' },
      body100Long: { name: 'Desktop/Body/Body 100 Long', fontSize: '14px', fontWeight: 500, lineHeight: 1.45, description: 'Для набора больших текстов' },
      body100Short: { name: 'Desktop/Body/Body 100 Short', fontSize: '14px', fontWeight: 500, lineHeight: 1.15, description: 'Для набора коротких текстов' },
    },

    // Text - Текстовые элементы
    text: {
      textL: { name: 'Desktop/Text/Text L', fontSize: '18px', fontWeight: 400, lineHeight: 1.45 },
      textM: { name: 'Desktop/Text/Text M', fontSize: '16px', fontWeight: 400, lineHeight: 1.45 },
    },

    // Buttons - Кнопки
    button: {
      buttonL: { name: 'Desktop/Button/Button L', fontSize: '20px', fontWeight: 500, lineHeight: 1.2 },
      buttonM: { name: 'Desktop/Button/Button M', fontSize: '16px', fontWeight: 500, lineHeight: 1.2, description: 'Шрифт в кнопках первого уровня' },
      buttonS: { name: 'Desktop/Button/Button S', fontSize: '13px', fontWeight: 500, lineHeight: 1.2, description: 'Шрифт в кнопках второго уровня' },
    },

    // Caption - Подписи
    caption: {
      caption1: { name: 'Desktop/Caption/Caption 1', fontSize: '12px', fontWeight: 500, lineHeight: 1.1, description: 'Самый маленький шрифт системы' },
    },
  },

  // Mobile styles
  mobile: {
    // Headers - Заголовки
    header: {
      hL1: { name: 'Mobile/Header/HL1', fontSize: '36px', fontWeight: 700, lineHeight: 1.33 },
      hL2: { name: 'Mobile/Header/HL2', fontSize: '32px', fontWeight: 700, lineHeight: 1.375 },
      hL3: { name: 'Mobile/Header/HL3', fontSize: '28px', fontWeight: 700, lineHeight: 1.286 },
      h1: { name: 'Mobile/Header/H1', fontSize: '28px', fontWeight: 700, lineHeight: 1.286 },
      h2: { name: 'Mobile/Header/H2', fontSize: '24px', fontWeight: 700, lineHeight: 1.33 },
      h3: { name: 'Mobile/Header/H3', fontSize: '20px', fontWeight: 700, lineHeight: 1.4 },
      h4: { name: 'Mobile/Header/H4', fontSize: '18px', fontWeight: 700, lineHeight: 1.44 },
      h5: { name: 'Mobile/Header/H5', fontSize: '16px', fontWeight: 700, lineHeight: 1.5 },
      h6: { name: 'Mobile/Header/H6', fontSize: '14px', fontWeight: 700, lineHeight: 1.57 },
    },

    // Subtitles - Подзаголовки
    subtitle: {
      subtitle0: { name: 'Mobile/Subtitle/Subtitle 0', fontSize: '16px', fontWeight: 500, lineHeight: 1.5 },
      subtitle1: { name: 'Mobile/Subtitle/Subtitle 1', fontSize: '18px', fontWeight: 500, lineHeight: 1.44 },
      subtitle2: { name: 'Mobile/Subtitle/Subtitle 2', fontSize: '16px', fontWeight: 500, lineHeight: 1.5 },
      subtitle3: { name: 'Mobile/Subtitle/Subtitle 3', fontSize: '14px', fontWeight: 500, lineHeight: 1.57 },
    },

    // Body - Основной текст
    body: {
      body200Long: { name: 'Mobile/Body/Body 200 Long', fontSize: '16px', fontWeight: 400, lineHeight: 1.625 },
      body200Short: { name: 'Mobile/Body/Body 200 Short', fontSize: '16px', fontWeight: 400, lineHeight: 1.375 },
      body100Long: { name: 'Mobile/Body/Body 100 Long', fontSize: '14px', fontWeight: 400, lineHeight: 1.571 },
      body100Short: { name: 'Mobile/Body/Body 100 Short', fontSize: '14px', fontWeight: 400, lineHeight: 1.357 },
    },

    // Buttons - Кнопки
    button: {
      buttonL: { name: 'Mobile/Button/Button L', fontSize: '18px', fontWeight: 500, lineHeight: 1.56 },
      buttonM: { name: 'Mobile/Button/Button M', fontSize: '16px', fontWeight: 500, lineHeight: 1.5 },
      buttonS: { name: 'Mobile/Button/Button S', fontSize: '14px', fontWeight: 500, lineHeight: 1.429 },
    },

    // Caption - Подписи
    caption: {
      caption1: { name: 'Mobile/Caption/Caption 1', fontSize: '12px', fontWeight: 400, lineHeight: 1.5 },
    },
  },
} as const;

/**
 * Типы типографики для TypeScript
 */
export type TypographyTokens = typeof typography;
export type DesktopStyles = typeof typography.desktop;
export type MobileStyles = typeof typography.mobile;
export type FontWeight = typeof fontWeights[keyof typeof fontWeights];

/**
 * Пример использования:
 * 
 * import { typography } from '@dstnt/tokens';
 * 
 * // Desktop
 * const heading = {
 *   fontSize: typography.desktop.header.h1.fontSize,
 *   fontWeight: typography.desktop.header.h1.fontWeight,
 *   lineHeight: typography.desktop.header.h1.lineHeight,
 * };
 * 
 * // Mobile
 * const mobileHeading = {
 *   fontSize: typography.mobile.header.h1.fontSize,
 *   fontWeight: typography.mobile.header.h1.fontWeight,
 *   lineHeight: typography.mobile.header.h1.lineHeight,
 * };
 */

