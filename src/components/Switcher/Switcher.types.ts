/**
 * @fileoverview Switcher - типы компонента
 * @module @dstnt/components/Switcher
 */

/**
 * Состояние switcher
 */
export type SwitcherState = 'Default' | 'Hover' | 'Active';

/**
 * Тип switcher
 */
export type SwitcherType = 'Default' | 'Disable' | 'Error';

/**
 * Пропсы базового компонента Switcher
 */
export interface SwitcherProps {
  /** Включен ли switcher */
  checked?: boolean;
  /** Тип switcher */
  type?: SwitcherType;
  /** Состояние switcher */
  state?: SwitcherState;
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
 * Пропсы компонента Switcher с текстом (Toggle)
 */
export interface SwitcherTextProps extends SwitcherProps {
  /** Заголовок слева от switcher */
  label?: string;
  /** Текст справа от switcher */
  helper?: string;
}

