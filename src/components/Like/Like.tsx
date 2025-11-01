/**
 * @fileoverview Like - компонент для отображения кнопок Like
 * @module @dstnt/components/Like
 */

import React from 'react';
import { LikeProps } from './Like.types';
import { colors, spacing, typography } from '../../tokens';

/**
 * Like компонент
 * 
 * @description Компонент для отображения кнопок Like с иконками и счетчиками
 * 
 * @example
 * ```tsx
 * <Like buttons={[{ icon: 'heart', count: 8 }]} />
 * ```
 */
export const Like: React.FC<LikeProps> = ({ buttons, className }) => {
  return (
    <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }} className={className}>
      {buttons.map((button, index) => (
        <button
          key={index}
          onClick={button.onClick}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: spacing.xs,
            padding: spacing.xs,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            color: colors.text.secondary,
            fontSize: typography.desktop.caption.caption1.fontSize,
          }}
        >
          <span>{button.icon}</span>
          {button.count !== undefined && <span>{button.count}</span>}
        </button>
      ))}
    </div>
  );
};

export default Like;

