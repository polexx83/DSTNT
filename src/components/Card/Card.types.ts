/**
 * @fileoverview Card - типы компонента
 * @module @dstnt/components/Card
 */

import { LikeButtonProps } from '../Like/Like.types';

/**
 * Тип медиа-контента карточки
 */
export type CardMediaType = 'news' | 'video' | 'big-picture';

/**
 * Размер карточки
 */
export type CardSize = 'S' | 'M' | 'L' | 'XL' | 'Profile' | 'Mini_Avatar';

/**
 * Пропсы компонента Card
 */
export interface CardProps {
  /** URL изображения для карточки */
  image?: string;
  /** Основной заголовок карточки */
  title: string;
  /** Описание/текст карточки (для news и video) или текст бейджа (для size XL) */
  text?: string;
  /** Дата публикации */
  date?: string;
  /** Тип медиа-контента */
  mediaType?: CardMediaType;
  /** Размер карточки */
  size?: CardSize;
  /** Дополнительная информация (для size XL) */
  additionalInfo?: string[];
  /** Обработчик клика на карточку */
  onClick?: () => void;
  /** Кнопки действий (Like компонент) для футера */
  likeButtons?: LikeButtonProps[];
  /** Дополнительный CSS класс */
  className?: string;
  /** Состояние карточки (для интерактивности) */
  interactive?: boolean;
}

