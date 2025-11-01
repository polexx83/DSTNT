/**
 * @fileoverview CounterLikes - компонент для отображения счетчика лайков и дизлайков
 * @module @dstnt/components/CounterLikes
 */

import React from 'react';
import { CounterLikesProps } from './CounterLikes.types';
import { colors, spacing, typography, borders } from '../../tokens';
import { Icon } from '../Icon';

/**
 * CounterLikes компонент
 * 
 * @description Счетчик лайков и дизлайков с визуальной индикацией активного состояния.
 * Используется для оценки контента (статьи, комментарии и т.д.).
 * 
 * @example
 * ```tsx
 * // Базовое использование
 * <CounterLikes likes={10} dislikes={3} />
 * 
 * // С активным состоянием
 * <CounterLikes 
 *   likes={10} 
 *   dislikes={3} 
 *   active="like"
 *   onLike={() => console.log('liked')}
 *   onDislike={() => console.log('disliked')}
 * />
 * 
 * // Отключенный
 * <CounterLikes likes={5} dislikes={2} disabled />
 * ```
 */
export const CounterLikes: React.FC<CounterLikesProps> = ({
  likes,
  dislikes,
  active = null,
  onLike,
  onDislike,
  disabled = false,
  className,
}) => {
  const handleLikeClick = () => {
    if (disabled) return;
    onLike?.();
  };

  const handleDislikeClick = () => {
    if (disabled) return;
    onDislike?.();
  };

  const isLikeActive = active === 'like';
  const isDislikeActive = active === 'dislike';

  // Стили для левой стороны (лайк)
  const getLikeStyle = (): React.CSSProperties => {
    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '4px', // Согласно Figma layout10
      padding: isLikeActive ? '8px 10px' : '8px 12px', // Согласно Figma layout9 и layout11
      borderRadius: '20px', // Согласно Figma
      backgroundColor: isLikeActive ? 'transparent' : 'transparent', // Фон прозрачный, цвет меняется в тексте/иконке
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background-color 0.2s, color 0.2s',
    };
  };

  // Стили для правой стороны (дизлайк)
  const getDislikeStyle = (): React.CSSProperties => {
    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '4px', // Согласно Figma layout10
      padding: isDislikeActive ? '8px 10px' : '8px 12px', // Согласно Figma layout9 и layout11
      borderRadius: '20px', // Согласно Figma
      backgroundColor: isDislikeActive ? 'transparent' : 'transparent',
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background-color 0.2s, color 0.2s',
    };
  };

  // Цвет для активного лайка
  const getLikeColor = (): string => {
    return isLikeActive ? colors.primary.default : colors.gray[900]; // fill5: #0062ff или fill3: #2b313b
  };

  // Цвет для активного дизлайка
  const getDislikeColor = (): string => {
    // fill4: #fc4135 для активного дизлайка, но в tokens это colors.error.default (#f64e4e)
    // Используем colors.error.default
    return isDislikeActive ? colors.error.default : colors.gray[900]; // fill4 или fill3: #2b313b
  };

  // Стили для текста
  const getTextStyle = (isActive: boolean, color: string): React.CSSProperties => {
    return {
      fontSize: typography.desktop.text.textM.fontSize, // 16px
      fontWeight: typography.desktop.text.textM.fontWeight, // 400
      lineHeight: typography.desktop.text.textM.lineHeight, // 1.45
      color: color,
      fontFamily: typography.fontFamily.base,
      userSelect: 'none',
    };
  };

  // Стили для разделителя
  const dividerStyle: React.CSSProperties = {
    width: '1px',
    height: '18px',
    backgroundColor: colors.border.light, // stroke2: #d6d8dd
  };

  // Стили контейнера
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px', // Согласно Figma layout9
    padding: '8px 12px', // Согласно Figma layout9
    borderRadius: '20px', // Согласно Figma
    border: `1px solid ${colors.border.light}`, // stroke2: #d6d8dd
    backgroundColor: colors.light.tertiary, // fill2: #f9f9f9
    fontFamily: typography.fontFamily.base,
  };

  // Внешний контейнер (если нужен cornerRadius 5px)
  const outerContainerStyle: React.CSSProperties = {
    borderRadius: '5px', // Согласно Figma (внешний контейнер)
    // Внешний контейнер не нужен, если cornerRadius 5px не используется
  };

  return (
    <div style={outerContainerStyle} className={className}>
      <div style={containerStyle}>
        <button
          onClick={handleLikeClick}
          disabled={disabled}
          aria-label="Лайк"
          style={getLikeStyle()}
        >
          <Icon
            name="Arrow_Up_LG" // Временная иконка, нужно заменить на Like иконку когда будет доступна
            size="S"
            color={getLikeColor()}
          />
          <span style={getTextStyle(isLikeActive, getLikeColor())}>{likes}</span>
        </button>
        <div style={dividerStyle} />
        <button
          onClick={handleDislikeClick}
          disabled={disabled}
          aria-label="Дизлайк"
          style={getDislikeStyle()}
        >
          <span style={getTextStyle(isDislikeActive, getDislikeColor())}>{dislikes}</span>
          <Icon
            name="Arrow_Down_LG" // Временная иконка, нужно заменить на Dislike иконку когда будет доступна
            size="S"
            color={getDislikeColor()}
          />
        </button>
      </div>
    </div>
  );
};

CounterLikes.displayName = 'CounterLikes';

export default CounterLikes;

