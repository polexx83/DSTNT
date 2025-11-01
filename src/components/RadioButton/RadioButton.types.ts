/**
 * @fileoverview RadioButton - типы компонента
 * @module @dstnt/components/RadioButton
 */

/**
 * Состояние выбора радиокнопки
 */
export type RadioButtonActive = 'On' | 'Off';

/**
 * Тип радиокнопки
 */
export type RadioButtonType = 'Default' | 'Error' | 'Disable';

/**
 * Пропсы базового компонента RadioButton
 */
export interface RadioButtonProps {
  /** Выбрана ли радиокнопка */
  checked?: boolean;
  /** Тип радиокнопки */
  type?: RadioButtonType;
  /** Отключено ли взаимодействие */
  disabled?: boolean;
  /** Обработчик изменения состояния */
  onChange?: (checked: boolean) => void;
  /** Обработчик клика */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** Дополнительный CSS класс */
  className?: string;
  /** HTML атрибуты */
  [key: string]: any;
}

/**
 * Пропсы компонента RadioButton с текстом
 */
export interface RadioButtonTextProps extends Omit<RadioButtonProps, 'className'> {
  /** Заголовок */
  title: string;
  /** Описание */
  description?: string;
  /** Дополнительный CSS класс */
  className?: string;
}

