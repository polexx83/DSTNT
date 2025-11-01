/**
 * @fileoverview ButtonIconOnly - кнопка только с иконкой (без текста)
 * @module @dstnt/components/ButtonIconOnly
 */

import React, { useState } from 'react';
import { ButtonIconOnlyProps, ButtonIconOnlyState, ButtonIconOnlySize, ButtonIconOnlyType } from './ButtonIconOnly.types';
import { colors, borders, animations, spacing, shadows } from '../../tokens';

/**
 * ButtonIconOnly компонент
 * 
 * @description Кнопка только с иконкой (без текста) с поддержкой разных типов, размеров и состояний.
 * Поддерживает 60 вариантов: 3 размера × 4 типа × 5 состояний.
 * 
 * @example
 * ```tsx
 * // Primary кнопка
 * <ButtonIconOnly 
 *   icon={<Icon name="Close" size="M" />} 
 *   type="Primary" 
 *   size="M"
 * />
 * 
 * // С обработчиком клика
 * <ButtonIconOnly 
 *   icon={<Icon name="Edit" size="S" />}
 *   type="Ghost"
 *   size="S"
 *   onClick={() => console.log('Clicked')}
 * />
 * 
 * // Disabled кнопка
 * <ButtonIconOnly 
 *   icon={<Icon name="Delete" size="M" />}
 *   type="Primary"
 *   disabled
 * />
 * ```
 */
export const ButtonIconOnly: React.FC<ButtonIconOnlyProps> = ({
  icon,
  type = 'Primary',
  size = 'M',
  state,
  disabled = false,
  onClick,
  className,
  ...rest
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Определяем актуальное состояние
  const currentState: ButtonIconOnlyState = 
    disabled ? 'disable' :
    state || 
    (isPressed ? 'click' : isHovered ? 'hover' : 'default');

  // Размеры кнопки и иконки
  const sizeConfig: Record<ButtonIconOnlySize, {
    buttonSize: string;
    iconSize: string;
  }> = {
    'S': {
      buttonSize: '24px',
      iconSize: '20px', // 20×20px внутри 24×24px
    },
    'M': {
      buttonSize: '32px',
      iconSize: '24px', // 24×24px внутри 32×32px
    },
    'L': {
      buttonSize: '48px',
      iconSize: '24px', // 24×24px внутри 48×48px
    },
  };

  const { buttonSize, iconSize } = sizeConfig[size];

  // Стили для разных состояний и типов
  const getButtonStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: buttonSize,
      height: buttonSize,
      borderRadius: borders.radius.xxl, // 20px - для всех размеров иконок
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: animations.transitions.hoverBackground,
      padding: 0,
    };

    // Primary тип
    if (type === 'Primary') {
      return {
        ...baseStyle,
        backgroundColor: getPrimaryBackgroundColor(currentState),
        ...getPrimaryIconColor(currentState),
      };
    }

    // Secondary тип
    if (type === 'Secondary') {
      return {
        ...baseStyle,
        backgroundColor: getSecondaryBackgroundColor(currentState),
        ...getSecondaryIconColor(currentState),
      };
    }

    // Ghost тип
    if (type === 'Ghost') {
      return {
        ...baseStyle,
        backgroundColor: getGhostBackgroundColor(currentState),
        ...getGhostIconColor(currentState),
      };
    }

    // Invers тип (для белых кнопок, используется в слайдерах)
    if (type === 'Invers') {
      return {
        ...baseStyle,
        backgroundColor: getInversBackgroundColor(currentState),
        ...getInversIconColor(currentState),
        // Тени для белых кнопок (используются в слайдерах)
        boxShadow: currentState === 'disable' 
          ? 'none' 
          : shadows.light.clickableDefault, // drop-shadow тени для эффекта всплывания
        opacity: currentState === 'disable' ? 0.5 : 1,
      };
    }

    return baseStyle;
  };

  // Primary цвета
  const getPrimaryBackgroundColor = (btnState: ButtonIconOnlyState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[150]; // #e5e7eb из Figma
      case 'hover':
        return colors.static.white; // #ffffff
      case 'click':
        return colors.static.white; // #ffffff
      case 'active':
        return colors.primary.default; // #0062ff - синий фон для Active (из Figma fill2 на Button Master)
      default:
        return colors.info.light; // #eaf1ff из Figma fill2
    }
  };

  const getPrimaryIconColor = (btnState: ButtonIconOnlyState): { color?: string } => {
    switch (btnState) {
      case 'disable':
        return { color: colors.text.secondary }; // #8d939d из Figma
      case 'hover':
        return { color: colors.primary.active }; // #0046e2 из Figma fill6
      case 'click':
        return { color: colors.primary.darker }; // #0132b0 из Figma fill7
      case 'active':
        return { color: colors.static.white }; // #ffffff - белая иконка для Active (из Figma fill1)
      default:
        return { color: colors.primary.default }; // #0062ff из Figma fill3
    }
  };

  // Secondary цвета
  const getSecondaryBackgroundColor = (btnState: ButtonIconOnlyState): string => {
    switch (btnState) {
      case 'disable':
        return 'transparent';
      case 'hover':
        return colors.light.cardPrimary; // #f6f6f6 из Figma fill8
      case 'click':
        return colors.light.cardPrimary; // #f6f6f6 из Figma fill8
      case 'active':
        return 'transparent';
      default:
        return 'transparent';
    }
  };

  const getSecondaryIconColor = (btnState: ButtonIconOnlyState): { color?: string } => {
    switch (btnState) {
      case 'disable':
        return { color: colors.text.secondary }; // #8d939d из Figma
      case 'hover':
        return { color: colors.primary.active }; // #0046e2 из Figma fill6
      case 'click':
        return { color: colors.primary.darker }; // #0132b0 из Figma fill2 (Click)
      case 'active':
        return { color: colors.primary.default }; // #0062ff - синяя иконка для Active (из Figma fill2)
      default:
        return { color: colors.gray[450] }; // #4c4c4c из Figma
    }
  };

  // Ghost цвета
  const getGhostBackgroundColor = (btnState: ButtonIconOnlyState): string => {
    switch (btnState) {
      case 'disable':
        return 'transparent';
      case 'hover':
        return colors.light.cardPrimary; // #f6f6f6 из Figma fill8
      case 'click':
        return colors.light.cardPrimary; // #f6f6f6 из Figma fill8
      case 'active':
        return 'transparent';
      default:
        return 'transparent';
    }
  };

  const getGhostIconColor = (btnState: ButtonIconOnlyState): { color?: string } => {
    switch (btnState) {
      case 'disable':
        return { color: colors.text.secondary }; // #8d939d из Figma
      case 'hover':
        return { color: colors.primary.active }; // #0046e2 из Figma fill6
      case 'click':
        return { color: colors.primary.darker }; // #0132b0 из Figma fill2 (Click)
      case 'active':
        return { color: colors.primary.default }; // #0062ff - синяя иконка для Active (из Figma fill2)
      default:
        return { color: colors.gray[600] }; // #74777f из Figma fill5
    }
  };

  // Invers цвета
  const getInversBackgroundColor = (btnState: ButtonIconOnlyState): string => {
    switch (btnState) {
      case 'disable':
        return colors.gray[150]; // #e5e7eb из Figma
      case 'hover':
        return colors.static.white; // #ffffff
      case 'click':
        return colors.static.white; // #ffffff
      case 'active':
        return colors.info.light; // #eaf1ff
      default:
        return colors.static.white; // #ffffff
    }
  };

  const getInversIconColor = (btnState: ButtonIconOnlyState): { color?: string } => {
    switch (btnState) {
      case 'disable':
        return { color: colors.text.secondary }; // #8d939d из Figma
      case 'hover':
        return { color: colors.primary.active }; // #0046e2 из Figma fill6
      case 'click':
        return { color: colors.primary.darker }; // #0132b0 из Figma fill2 (Click)
      case 'active':
        return { color: colors.primary.default }; // #0062ff из Figma fill3
      default:
        return { color: colors.primary.default }; // #0062ff из Figma fill3
    }
  };

  // Стили для иконки
  const iconStyles: React.CSSProperties = {
    width: iconSize,
    height: iconSize,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const buttonStyles = getButtonStyles();
  const iconColor = (buttonStyles as any).color;

  // Клонируем иконку с цветом, если это React элемент
  const iconWithColor = React.isValidElement(icon) && iconColor
    ? React.cloneElement(icon as React.ReactElement<any>, {
        color: iconColor,
      })
    : icon;

  // Убираем color из стилей кнопки, так как он передается иконке
  const { color, ...buttonStylesWithoutColor } = buttonStyles as any;

  return (
    <button
      type="button"
      className={className}
      style={buttonStylesWithoutColor}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => !disabled && !state && setIsHovered(true)}
      onMouseLeave={() => !disabled && !state && setIsHovered(false)}
      onMouseDown={() => !disabled && !state && setIsPressed(true)}
      onMouseUp={() => !disabled && !state && setIsPressed(false)}
      aria-label={rest['aria-label'] || 'Icon button'}
      {...rest}
    >
      <span style={iconStyles}>
        {iconWithColor}
      </span>
    </button>
  );
};

ButtonIconOnly.displayName = 'ButtonIconOnly';

export default ButtonIconOnly;

