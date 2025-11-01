/**
 * @fileoverview Button - типы компонента
 * @module @dstnt/components/Button
 */

/**
 * Состояние кнопки
 */
export type ButtonState = 'default' | 'hover' | 'pressed' | 'disable';

/**
 * Размер кнопки
 */
export type ButtonSize = 'S' | 'M' | 'L';

/**
 * Тип кнопки
 */
export type ButtonType = 'Primary' | 'Secondary' | 'Ghost' | 'Text' | 'Link';

/**
 * Пропсы компонента Button
 */
export interface ButtonProps {
  /** Текст кнопки */
  children: React.ReactNode;
  /** Тип кнопки */
  type?: ButtonType;
  /** Размер кнопки */
  size?: ButtonSize;
  /** Состояние кнопки */
  state?: ButtonState;
  /** Отключено ли взаимодействие */
  disabled?: boolean;
  /** Иконка слева */
  leftIcon?: React.ReactNode;
  /** Иконка справа */
  rightIcon?: React.ReactNode;
  /** Обработчик клика */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Дополнительный CSS класс */
  className?: string;
  /** HTML атрибуты */
  [key: string]: any;
}

