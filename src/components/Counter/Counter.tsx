/**
 * @fileoverview Counter - компонент для отображения счетчика с кнопками увеличения/уменьшения
 * @module @dstnt/components/Counter
 */

import React from 'react';
import { CounterProps } from './Counter.types';
import { colors, spacing, typography, borders } from '../../tokens';
import { Icon } from '../Icon';

/**
 * Counter компонент
 * 
 * @description Простой счетчик для увеличения/уменьшения значений с кнопками +/-.
 * Используется в карточках для управления количеством (например, количество товара).
 * 
 * @example
 * ```tsx
 * // Базовое использование
 * <Counter value={5} onChange={(value) => console.log(value)} />
 * 
 * // С ограничениями
 * <Counter value={3} min={0} max={10} onChange={handleChange} />
 * 
 * // Отключенный
 * <Counter value={5} disabled />
 * ```
 */
export const Counter: React.FC<CounterProps> = ({
  value,
  min,
  max,
  onChange,
  disabled = false,
  variant = 'default',
  className,
}) => {
  const handleDecrement = () => {
    if (disabled) return;
    const newValue = value - 1;
    if (min === undefined || newValue >= min) {
      onChange?.(newValue);
    }
  };

  const handleIncrement = () => {
    if (disabled) return;
    const newValue = value + 1;
    if (max === undefined || newValue <= max) {
      onChange?.(newValue);
    }
  };

  const canDecrement = min === undefined || value > min;
  const canIncrement = max === undefined || value < max;

  const getButtonStyle = (isActive: boolean): React.CSSProperties => {
    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '24px',
      height: '24px',
      borderRadius: '20px', // Согласно Figma
      border: 'none',
      backgroundColor: isActive ? colors.primary.default : 'transparent',
      color: isActive ? colors.static.white : colors.text.primary,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background-color 0.2s, color 0.2s',
      padding: 0,
    };
  };

  const getMinusButtonStyle = (): React.CSSProperties => {
    const isActive = variant === 'minus';
    return getButtonStyle(isActive);
  };

  const getPlusButtonStyle = (): React.CSSProperties => {
    const isActive = variant === 'plus';
    return getButtonStyle(isActive);
  };

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px', // Согласно Figma layout6
    padding: '0',
    borderRadius: '5px', // Согласно Figma
    border: `1px solid ${colors.border.light}`, // Используем border.light вместо stroke1 (#9747ff)
    backgroundColor: colors.light.tertiary, // fill2: #f9f9f9
    fontFamily: typography.fontFamily.base,
  };

  const textStyle: React.CSSProperties = {
    fontSize: typography.desktop.text.textM.fontSize, // 16px
    fontWeight: typography.desktop.text.textM.fontWeight, // 400
    lineHeight: typography.desktop.text.textM.lineHeight, // 1.45
    color: colors.gray[900], // fill3: #2b313b
    padding: variant === 'default' ? '3px 0' : '4px 0', // Согласно Figma layout7 и layout8
    minWidth: '28px',
    textAlign: 'center',
    userSelect: 'none',
  };

  return (
    <div style={containerStyle} className={className}>
      <button
        onClick={handleDecrement}
        disabled={disabled || !canDecrement}
        aria-label="Уменьшить значение"
        style={getMinusButtonStyle()}
      >
        <Icon
          name="Remove_Minus"
          size="S"
          color={variant === 'minus' ? colors.static.white : colors.text.primary}
        />
      </button>
      <div style={textStyle}>{value}</div>
      <button
        onClick={handleIncrement}
        disabled={disabled || !canIncrement}
        aria-label="Увеличить значение"
        style={getPlusButtonStyle()}
      >
        <Icon
          name="Add_Plus"
          size="S"
          color={variant === 'plus' ? colors.static.white : colors.text.primary}
        />
      </button>
    </div>
  );
};

Counter.displayName = 'Counter';

export default Counter;

