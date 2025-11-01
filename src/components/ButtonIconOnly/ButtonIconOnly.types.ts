/**
 * @fileoverview ButtonIconOnly - типы компонента
 * @module @dstnt/components/ButtonIconOnly
 */

import React from 'react';

/**
 * Размер кнопки с иконкой
 */
export type ButtonIconOnlySize = 'S' | 'M' | 'L';

/**
 * Тип кнопки с иконкой
 */
export type ButtonIconOnlyType = 'Primary' | 'Secondary' | 'Invers' | 'Ghost';

/**
 * Состояние кнопки с иконкой
 */
export type ButtonIconOnlyState = 'default' | 'hover' | 'click' | 'active' | 'disable';

/**
 * Пропсы компонента ButtonIconOnly
 */
export interface ButtonIconOnlyProps {
  /** Иконка для отображения (React элемент) */
  icon: React.ReactNode;
  /** Тип кнопки */
  type?: ButtonIconOnlyType;
  /** Размер кнопки */
  size?: ButtonIconOnlySize;
  /** Состояние кнопки */
  state?: ButtonIconOnlyState;
  /** Отключено ли взаимодействие */
  disabled?: boolean;
  /** Обработчик клика */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Дополнительный CSS класс */
  className?: string;
  /** HTML атрибуты */
  [key: string]: any;
}

