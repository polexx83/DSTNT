/**
 * @fileoverview Divider - компонент для визуального разделения контента
 * @module @dstnt/components/Divider
 */

import React from 'react';
import { DividerProps, DividerOrientation } from './Divider.types';
import { colors, borders } from '../../tokens';

/**
 * Divider компонент
 * 
 * @description Компонент для визуального разделения контента. Поддерживает горизонтальное и вертикальное направления.
 * 
 * @example
 * ```tsx
 * // Горизонтальный разделитель
 * <Divider orientation="horizontal" />
 * 
 * // Вертикальный разделитель
 * <Divider orientation="vertical" />
 * ```
 */
export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  className,
  style,
  ...rest
}) => {
  const dividerStyles: React.CSSProperties = {
    backgroundColor: colors.border.light, // Используем существующий токен
    flexShrink: 0,
    ...style,
  };

  if (orientation === 'horizontal') {
    dividerStyles.width = '100%';
    dividerStyles.height = borders.width.thin; // 1px
  } else {
    dividerStyles.width = borders.width.thin; // 1px
    dividerStyles.height = '100%';
  }

  return (
    <div
      className={className}
      style={dividerStyles}
      role="separator"
      aria-orientation={orientation}
      {...rest}
    />
  );
};

Divider.displayName = 'Divider';

export default Divider;

