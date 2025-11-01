/**
 * @fileoverview CheckBox - типы компонента
 * @module @dstnt/components/CheckBox
 */

/**
 * Состояние чекбокса
 */
export type CheckBoxState = 'Default' | 'Hover' | 'Active';

/**
 * Тип чекбокса
 */
export type CheckBoxType = 'Default' | 'Disable' | 'Multi Chose' | 'Error' | 'Success';

/**
 * Состояние выбора
 */
export type CheckBoxChecked = 'No' | 'Yes';

/**
 * Пропсы базового компонента CheckBox
 */
export interface CheckBoxProps {
  /** Выбран ли чекбокс */
  checked?: boolean;
  /** Тип чекбокса */
  type?: CheckBoxType;
  /** Состояние чекбокса */
  state?: CheckBoxState;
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
 * Пропсы компонента CheckBox с текстом
 */
export interface CheckBoxTextProps extends CheckBoxProps {
  /** Заголовок */
  title: string;
  /** Описание */
  description?: string;
}

