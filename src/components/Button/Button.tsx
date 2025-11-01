/**
 * @fileoverview Button - кнопка с поддержкой разных типов, размеров и состояний
 * @module @dstnt/components/Button
 */

import React, { useState } from 'react';
import { ButtonProps, ButtonState, ButtonSize } from './Button.types';
import { colors, typography, borders, animations, spacing } from '../../tokens';
import { Icon } from '../Icon';

/**
 * Button компонент
 * 
 * @description Кнопка с поддержкой 60 вариантов: 4 состояния × 3 размера × 5 типов (Primary, Secondary, Ghost, Text, Link).
 * Поддерживает иконки слева и справа от текста. Тип "Link" автоматически показывает иконку Chevron_Right_MD справа.
 * 
 * @example
 * ```tsx
 * // Primary кнопка
 * <Button type="Primary" size="M">
 *   Primary Button
 * </Button>
 * 
 * // С иконками
 * <Button type="Primary" leftIcon={<Icon />}>
 *   Click me
 * </Button>
 * 
 * // Disabled кнопка
 * <Button type="Primary" disabled>
 *   Disabled
 * </Button>
 * 
 * // Link тип (автоматически показывает иконку справа)
 * <Button type="Link" size="M">
 *   Ленинградская область
 * </Button>
 * ```
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  type = 'Primary',
  size = 'M',
  state,
  disabled = false,
  leftIcon,
  rightIcon,
  onClick,
  className,
  ...rest
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Определяем актуальное состояние
  const currentState: ButtonState = 
    disabled ? 'disable' :
    state || 
    (isPressed ? 'pressed' : isHovered ? 'hover' : 'default');

  // Стили для разных состояний и типов
  const getButtonStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      borderRadius: borders.radius.sm, // 8px
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: animations.transitions.hoverBackground, // Плавная анимация фона при hover (Primary, Secondary, Ghost типы)
      fontFamily: typography.fontFamily.base,
    };

    // Размеры
    const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
      'S': {
        padding: '6px 12px',
        fontSize: typography.desktop.button.buttonS.fontSize,
        fontWeight: typography.desktop.button.buttonS.fontWeight,
        lineHeight: typography.desktop.button.buttonS.lineHeight,
      },
      'M': {
        padding: '12px 16px',
        fontSize: typography.desktop.button.buttonM.fontSize,
        fontWeight: typography.desktop.button.buttonM.fontWeight,
        lineHeight: typography.desktop.button.buttonM.lineHeight,
      },
      'L': {
        padding: '15px 20px',
        fontSize: typography.desktop.button.buttonL.fontSize,
        fontWeight: typography.desktop.button.buttonL.fontWeight,
        lineHeight: typography.desktop.button.buttonL.lineHeight,
      },
    };

    // Primary тип
    if (type === 'Primary') {
      return {
        ...baseStyle,
        ...sizeStyles[size],
        backgroundColor: getPrimaryBackgroundColor(currentState),
        color: colors.static.white,
      };
    }

    // Secondary тип
    if (type === 'Secondary') {
      return {
        ...baseStyle,
        ...sizeStyles[size],
        backgroundColor: getSecondaryBackgroundColor(currentState),
        border: `1px solid ${getSecondaryBorderColor(currentState)}`,
        color: getSecondaryTextColor(currentState),
      };
    }

    // Ghost тип
    if (type === 'Ghost') {
      return {
        ...baseStyle,
        ...sizeStyles[size],
        backgroundColor: getGhostBackgroundColor(currentState),
        border: getGhostBorder(currentState) ? `1px solid ${getGhostBorderColor('disable')}` : 'none',
        color: getGhostTextColor(currentState),
      };
    }

    // Text тип
    if (type === 'Text') {
      return {
        ...baseStyle,
        ...sizeStyles[size],
        backgroundColor: 'transparent',
        border: 'none',
        color: getTextColor(currentState),
        padding: '4px 8px', // Text тип имеет минимальный padding
      };
    }

    // Link тип
    if (type === 'Link') {
      return {
        ...baseStyle,
        ...sizeStyles[size],
        backgroundColor: 'transparent',
        border: 'none',
        color: getLinkTextColor(currentState),
        padding: `${spacing.xs} 0`, // 4px top/bottom, 0 left/right
        gap: '20px', // Gap между текстом и иконкой
        borderRadius: spacing.xs, // 4px
      };
    }

    return baseStyle;
  };

  // Primary цвета
  const getPrimaryBackgroundColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[400]; // Disabled фон
      case 'hover':
        return colors.primary.active; // #0046e2
      case 'pressed':
        return colors.primary.darker; // #0132b0
      default:
        return colors.primary.default; // #0062ff
    }
  };

  // Secondary цвета
  const getSecondaryBackgroundColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return 'transparent';
      case 'hover':
        return colors.gray[100];
      case 'pressed':
        return colors.gray[200];
      default:
        return 'transparent';
    }
  };

  const getSecondaryBorderColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[400];
      default:
        return colors.primary.default;
    }
  };

  const getSecondaryTextColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[400];
      default:
        return colors.primary.default;
    }
  };

  // Ghost цвета
  const getGhostBackgroundColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return 'transparent';
      case 'hover':
      case 'pressed':
        return colors.gray[100];
      default:
        return 'transparent';
    }
  };

  const getGhostBorder = (btnState: ButtonState): boolean => {
    return btnState === 'disable';
  };

  const getGhostBorderColor = (_btnState: ButtonState): string => {
    return colors.gray[400];
  };

  const getGhostTextColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[400];
      default:
        return colors.text.primary;
    }
  };

  // Text цвета
  const getTextColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[400];
      default:
        return colors.primary.default;
    }
  };

  // Link цвета
  const getLinkTextColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[400];
      case 'hover':
        return colors.primary.active; // #0046e2
      case 'pressed':
        return colors.primary.darker; // #0132b0
      default:
        return colors.gray[900]; // #2b313b
    }
  };

  const getLinkIconColor = (btnState: ButtonState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[400];
      case 'hover':
        return colors.primary.default; // #0062ff
      case 'pressed':
        return colors.primary.darker; // #0132b0
      default:
        // #9ca0a7 - специфичный цвет для Link иконки в Default состоянии
        // Используем ближайший доступный токен или можно добавить отдельный токен
        return colors.gray[500]; // #8995a8 (ближайший доступный к #9ca0a7)
    }
  };

  const handleMouseEnter = () => {
    if (!disabled && !state) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
  };

  const handleMouseDown = () => {
    if (!disabled && !state) {
      setIsPressed(true);
    }
  };

  const handleMouseUp = () => {
    setIsPressed(false);
  };

  // Для типа Link всегда показываем иконку Chevron_Right_MD справа
  const shouldShowLinkIcon = type === 'Link';
  const linkIconColor = shouldShowLinkIcon ? getLinkIconColor(currentState) : undefined;

  return (
    <button
      className={className}
      style={getButtonStyles()}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      {...rest}
    >
      {!shouldShowLinkIcon && leftIcon && leftIcon}
      {children}
      {shouldShowLinkIcon ? (
        <Icon 
          name="Chevron_Right_MD" 
          size="M" 
          color={linkIconColor}
          strokeWidth="1px"
        />
      ) : (
        rightIcon && rightIcon
      )}
    </button>
  );
};

Button.displayName = 'Button';

export default Button;

