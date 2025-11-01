/**
 * TypeScript типы для Divider
 */

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps {
  /**
   * Направление разделителя
   * @default 'horizontal'
   */
  orientation?: DividerOrientation;

  /**
   * Дополнительный CSS класс
   */
  className?: string;

  /**
   * Дополнительные inline стили
   */
  style?: React.CSSProperties;

  /**
   * HTML атрибуты
   */
  [key: string]: any;
}

