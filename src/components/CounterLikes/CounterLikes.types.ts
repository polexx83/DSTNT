/**
 * @fileoverview CounterLikes - типы компонента
 * @module @dstnt/components/CounterLikes
 */

/**
 * Пропсы компонента CounterLikes
 */
export interface CounterLikesProps {
  /** Количество лайков */
  likes: number;
  /** Количество дизлайков */
  dislikes: number;
  /** Активное состояние (какая сторона выделена) */
  active?: 'like' | 'dislike' | null;
  /** Обработчик клика на лайк */
  onLike?: () => void;
  /** Обработчик клика на дизлайк */
  onDislike?: () => void;
  /** Отключено ли взаимодействие */
  disabled?: boolean;
  /** Дополнительный CSS класс */
  className?: string;
}

