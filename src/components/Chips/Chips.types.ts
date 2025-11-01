/**
 * @fileoverview Chips - типы компонента
 * @module @dstnt/components/Chips
 */

import { AvatarProps } from '../Avatar/Avatar.types';

/**
 * Активное состояние чипса
 */
export type ChipsActive = 'On' | 'Off';

/**
 * Тип чипса
 */
export type ChipsType = 'Default' | 'Plus' | 'Select' | 'Avatar';

/**
 * Состояние чипса
 */
export type ChipsState = 'Default' | 'Hover' | 'Click' | 'Disable';

/**
 * Наличие обводки
 */
export type ChipsStroke = 'On' | 'Off';

/**
 * Элемент выпадающего списка
 */
export interface ChipsDropdownItem {
  /** Уникальный идентификатор элемента */
  id: string;
  /** Текст элемента */
  label: string;
  /** Выбран ли элемент */
  selected?: boolean;
  /** Отключен ли элемент */
  disabled?: boolean;
}

/**
 * Пропсы компонента Chips
 */
export interface ChipsProps {
  /** Текст чипса (не используется для Type=Plus) */
  text?: string;
  /** Активное состояние */
  active?: ChipsActive;
  /** Тип чипса */
  type?: ChipsType;
  /** Состояние чипса */
  state?: ChipsState;
  /** Наличие обводки (работает только с Active=On) */
  stroke?: ChipsStroke;
  /** Отключено ли взаимодействие (автоматически устанавливает state=Disable) */
  disabled?: boolean;
  /** Обработчик клика на иконку закрытия */
  onClose?: () => void;
  /** Обработчик клика на чипс */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** Элементы выпадающего списка (для Type=Select) */
  dropdownItems?: ChipsDropdownItem[];
  /** Обработчик выбора элемента выпадающего списка */
  onDropdownItemClick?: (item: ChipsDropdownItem) => void;
  /** Пропсы для Avatar (для Type=Avatar) */
  avatar?: Omit<AvatarProps, 'size'>; // Размер Avatar определяется автоматически
  /** Дополнительный CSS класс */
  className?: string;
  /** HTML атрибуты */
  [key: string]: any;
}

