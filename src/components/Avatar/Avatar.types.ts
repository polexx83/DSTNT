/**
 * @fileoverview Avatar - типы компонента
 * @module @dstnt/components/Avatar
 */

/**
 * Размер аватара в пикселях
 */
export type AvatarSize = 284 | 48 | 44 | 36 | 32 | 24 | 16;

/**
 * Пропсы компонента Avatar
 */
export interface AvatarProps {
  /** Размер аватара */
  size?: AvatarSize;
  
  /** URL изображения аватара */
  src?: string;
  
  /** Альтернативный текст для изображения */
  alt?: string;
  
  /** Инициалы (если нет изображения) */
  initials?: string;
  
  /** Обработчик клика */
  onClick?: () => void;
  
  /** Дополнительный CSS класс */
  className?: string;
  
  /** Дополнительные стили */
  style?: React.CSSProperties;
  
  /** ARIA label для accessibility */
  'aria-label'?: string;
}


