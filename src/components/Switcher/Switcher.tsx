/**
 * @fileoverview Switcher - переключатель с поддержкой разных типов и состояний
 * @module @dstnt/components/Switcher
 */

import React, { useState } from 'react';
import { SwitcherProps, SwitcherTextProps, SwitcherState } from './Switcher.types';
import { colors, borders, spacing, typography, animations } from '../../tokens';

/**
 * Switcher компонент
 * 
 * @description Переключатель с поддержкой 2 состояний: On/Off
 * Поддерживает состояния Default, Hover, Active и типы Default, Disable, Error.
 * 
 * @example
 * ```tsx
 * // Базовый switcher
 * <Switcher 
 *   checked={false}
 *   type="Default"
 * />
 * 
 * // Switcher с текстом (Toggle)
 * <Switcher.Text
 *   checked={true}
 *   label="Enable notifications"
 *   helper="Get updates about your activity"
 * />
 * 
 * // Error switcher
 * <Switcher 
 *   checked={true}
 *   type="Error"
 *   state="Active"
 * />
 * ```
 */
export const Switcher = ({
  checked = false,
  type = 'Default',
  state,
  disabled = false,
  onChange,
  onClick,
  className,
  ...rest
}: SwitcherProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Определяем актуальное состояние
  const currentState: SwitcherState = 
    disabled || type === 'Disable' ? 'Default' :
    state || 
    (isPressed ? 'Active' : isHovered ? 'Hover' : 'Default');

  // Определяем, должен ли быть disabled на основе типа
  const isDisabled = disabled || type === 'Disable';

  // Стили для switcher
  const getSwitcherStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      width: '38px',
      height: '20px',
      borderRadius: borders.radius.xl, // 10px
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      transition: animations.transitions.interactiveHover,
      boxSizing: 'border-box',
      padding: '2px',
    };

    // Цвета и обводки для разных типов и состояний
    if (type === 'Default') {
      if (currentState === 'Hover' && !checked) {
        return {
          ...baseStyle,
          backgroundColor: '#a6c7ff', // hover фон
        };
      }
      if (checked) {
        return {
          ...baseStyle,
          backgroundColor: colors.primary.default, // $fill5
        };
      }
      return {
        ...baseStyle,
        backgroundColor: '#ddd5e4', // #dde3ea альтернативный серый (#ddd5e4 close to #dde3ea)
      };
    }

    if (type === 'Disable') {
      if (checked) {
        return {
          ...baseStyle,
          backgroundColor: '#e7e8ec', // disable фон
          opacity: 0.6,
        };
      }
      return {
        ...baseStyle,
        backgroundColor: '#ddd5e4',
        opacity: 0.6,
      };
    }

    if (type === 'Error') {
      if (currentState === 'Hover' && !checked) {
        return {
          ...baseStyle,
          backgroundColor: '#fae6e7', // error hover фон
        };
      }
      if (checked) {
        return {
          ...baseStyle,
          backgroundColor: colors.error.default, // error цвет
        };
      }
      return {
        ...baseStyle,
        backgroundColor: '#ddd5e4',
      };
    }

    return baseStyle;
  };

  // Стили для кнопки (ellipse)
  const getButtonStyles = (): React.CSSProperties => {
    return {
      width: '16px',
      height: '16px',
      borderRadius: '50%',
      backgroundColor: colors.static.white,
      boxShadow: '0 0 16px rgba(0, 0, 0, 0.04)', // Drop shadow из Figma
      transition: `${animations.transitions.transform}, ${animations.transitions.shadow}`,
      position: 'absolute',
      left: '2px', // Базовая позиция
      top: '2px',
      transform: checked ? 'translateX(18px)' : 'translateX(0)', // 20px - 2px = 18px перемещение
    };
  };

  // Обработчик клика
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDisabled) return;
    
    if (onChange) {
      onChange(!checked);
    }
    
    if (onClick) {
      onClick(e);
    }
  };

  // Обработчик наведения
  const handleMouseEnter = () => {
    if (!isDisabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
  };

  // Обработчик нажатия
  const handleMouseDown = () => {
    if (!isDisabled) {
      setIsPressed(true);
    }
  };

  const handleMouseUp = () => {
    setIsPressed(false);
  };

  return (
    <div
      className={className}
      style={getSwitcherStyles()}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      role="switch"
      aria-checked={checked}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      {...rest}
    >
      <div style={getButtonStyles()} />
    </div>
  );
};

/**
 * Switcher с текстом (Toggle)
 * 
 * @description Вариант switcher с лейблом слева и опциональным хелпером справа
 */
Switcher.Text = ({ 
  label,
  helper,
  checked = false,
  type = 'Default',
  state,
  disabled = false,
  onChange,
  onClick,
  className,
  ...rest 
}: SwitcherTextProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Определяем актуальное состояние
  const currentState: SwitcherState = 
    disabled || type === 'Disable' ? 'Default' :
    state || 
    (isPressed ? 'Active' : isHovered ? 'Hover' : 'Default');

  const isDisabled = disabled || type === 'Disable';

  // Обработчик клика
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDisabled) return;
    
    if (onChange) {
      onChange(!checked);
    }
    
    if (onClick) {
      onClick(e);
    }
  };

  // Обработчик наведения на весь блок
  const handleMouseEnter = () => {
    if (!isDisabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
  };

  const handleMouseDown = () => {
    if (!isDisabled) {
      setIsPressed(true);
    }
  };

  const handleMouseUp = () => {
    setIsPressed(false);
  };

  // Стили для текста
  const getTextStyles = (): React.CSSProperties => ({
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xs, // 4px
    flex: 1,
  });

  // Стили для label
  const getLabelStyles = (): React.CSSProperties => ({
    fontSize: typography.desktop.body.body100Short.fontSize, // 14px
    lineHeight: typography.desktop.body.body100Short.lineHeight, // 1.15 ≈ 16px
    color: colors.text.primary, // $fill3 - #2b313b (близко к #161617)
    fontWeight: typography.desktop.body.body100Short.fontWeight, // 500
    fontFamily: typography.fontFamily.base,
  });

  // Стили для helper
  const getHelperStyles = (): React.CSSProperties => ({
    fontSize: typography.desktop.caption.caption1.fontSize, // 12px
    lineHeight: typography.desktop.caption.caption1.lineHeight, // 1.1 ≈ 13px
    color: colors.text.secondary, // $fill4 - #626f84 (близко к #8d939d)
    fontWeight: typography.desktop.caption.caption1.fontWeight, // 500
    fontFamily: typography.fontFamily.base,
  });

  // Стили для контейнера
  const containerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.sm, // 8px
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    padding: spacing.xs, // 4px
  };

  return (
    <div
      className={className}
      style={containerStyles}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      role="switch"
      aria-checked={checked}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      {...rest}
    >
      {label && (
        <div style={getTextStyles()}>
          <span style={getLabelStyles()}>{label}</span>
          {helper && (
            <span style={getHelperStyles()}>{helper}</span>
          )}
        </div>
      )}
      <Switcher
        checked={checked}
        type={type}
        state={currentState}
        disabled={isDisabled}
        onChange={onChange}
      />
      {helper && !label && (
        <span style={getHelperStyles()}>{helper}</span>
      )}
    </div>
  );
};

export default Switcher;

