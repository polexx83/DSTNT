/**
 * @fileoverview Accordion - типы компонента
 * @module @dstnt/components/Accordion
 */

import React from 'react';

/**
 * Размер аккордеона
 */
export type AccordionSize = 'S' | 'L';

/**
 * Состояние открытости аккордеона
 */
export type AccordionOpen = 'On' | 'Off';

/**
 * Состояние аккордеона
 */
export type AccordionState = 'Normal' | 'Hover' | 'Click';

/**
 * Элемент для чекбоксов в дополнительном варианте
 */
export interface AccordionCheckboxItem {
  /** Идентификатор элемента */
  id: string;
  /** Текст элемента */
  label: string;
  /** Выбран ли элемент */
  checked?: boolean;
}

/**
 * Пропсы компонента Accordion
 */
export interface AccordionProps {
  /** Размер аккордеона */
  size?: AccordionSize;
  
  /** Открыт ли аккордеон */
  open?: AccordionOpen;
  
  /** Контролируемое состояние открытости (используется вместо open для управляемого компонента) */
  isOpen?: boolean;
  
  /** Callback при изменении состояния открытости */
  onToggle?: (isOpen: boolean) => void;
  
  /** Заголовок аккордеона */
  title: string;
  
  /** Описание под заголовком */
  description?: string;
  
  /** Тег в заголовке */
  tag?: string | React.ReactNode;
  
  /** Контент аккордеона (отображается когда открыт) */
  children?: React.ReactNode;
  
  /** Состояние компонента (для управляемых состояний) */
  state?: AccordionState;
  
  /** Дополнительный вариант: список чекбоксов */
  checkboxItems?: AccordionCheckboxItem[];
  
  /** Callback при изменении состояния чекбоксов */
  onCheckboxChange?: (items: AccordionCheckboxItem[]) => void;
  
  /** Показывать ли слайдер (автоматически, если checkboxItems.length > 5) */
  showSlider?: boolean;
  
  /** Обработчик клика */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  
  /** Дополнительный CSS класс */
  className?: string;
  
  /** HTML атрибуты */
  [key: string]: any;
}


