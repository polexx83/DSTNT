/**
 * @fileoverview Like - типы компонента
 * @module @dstnt/components/Like
 */

/**
 * Свойства кнопки Like
 */
export interface LikeButtonProps {
  /** Иконка для кнопки */
  icon: string;
  /** Количество лайков */
  count?: number;
  /** Активна ли кнопка (для состояния selected) */
  isActive?: boolean;
  /** Обработчик клика */
  onClick?: () => void;
}

/**
 * Пропсы компонента Like
 */
export interface LikeProps {
  /** Массив кнопок Like */
  buttons: LikeButtonProps[];
  /** Дополнительный CSS класс */
  className?: string;
}

