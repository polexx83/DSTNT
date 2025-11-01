/**
 * @fileoverview Breadcrumbs - типы компонента
 * @module @dstnt/components/Breadcrumbs
 */

/**
 * Элемент хлебных крошек
 */
export interface BreadcrumbItem {
  /** Текст элемента */
  label: string;
  /** URL или путь для навигации */
  href?: string;
  /** Обработчик клика (если href не указан) */
  onClick?: () => void;
  /** Является ли элемент текущей страницей (не кликабелен) */
  isCurrent?: boolean;
}

/**
 * Состояние элемента крошек
 */
export type BreadcrumbItemState = 'default' | 'hover' | 'click';

/**
 * Пропсы компонента Breadcrumbs
 */
export interface BreadcrumbsProps {
  /** Массив элементов хлебных крошек */
  items: BreadcrumbItem[];
  /** Показать ли кнопку Home (по умолчанию true) */
  showHome?: boolean;
  /** Обработчик клика по кнопке Home */
  onHomeClick?: () => void;
  /** URL для кнопки Home (если не указан, используется onHomeClick) */
  homeHref?: string;
  /** Дополнительный CSS класс */
  className?: string;
  /** HTML атрибуты */
  [key: string]: any;
}

