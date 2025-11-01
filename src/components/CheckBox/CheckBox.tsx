/**
 * @fileoverview CheckBox - чекбокс с поддержкой разных типов и состояний
 * @module @dstnt/components/CheckBox
 */

import React, { useState } from 'react';
import { CheckBoxProps, CheckBoxTextProps, CheckBoxState } from './CheckBox.types';
import { colors, borders, spacing, animations, typography } from '../../tokens';
import { Icon } from '../Icon';

/**
 * CheckBox компонент
 * 
 * @description Чекбокс с поддержкой 10 вариантов: State × Type.
 * Поддерживает состояния Default, Hover, Active и типы Default, Disable, Multi Chose, Error, Success.
 * 
 * @example
 * ```tsx
 * // Базовый чекбокс
 * <CheckBox 
 *   checked={false}
 *   type="Default"
 * />
 * 
 * // Чекбокс с текстом
 * <CheckBox.Text
 *   checked={true}
 *   title="Item Name"
 *   description="Description"
 * />
 * 
 * // Error чекбокс
 * <CheckBox 
 *   checked={true}
 *   type="Error"
 *   state="Active"
 * />
 * ```
 */
const CheckBoxComponent: React.FC<CheckBoxProps> = ({
  checked = false,
  type = 'Default',
  state,
  disabled = false,
  onChange,
  onClick,
  className,
  ...rest
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Определяем актуальное состояние
  const currentState: CheckBoxState = 
    disabled || type === 'Disable' ? 'Default' :
    state || 
    (isPressed ? 'Active' : isHovered ? 'Hover' : 'Default');

  // Определяем, должен ли быть disabled на основе типа
  const isDisabled = disabled || type === 'Disable';

  // Стили для checkbox box
  const getBoxStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      width: '20px',
      height: '20px',
      borderRadius: '5px', // TODO: Добавить токен для checkbox (5px в Figma, sm=8px)
      borderWidth: borders.width.base, // 2px
      borderStyle: borders.style.solid,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      transition: animations.transitions.hoverInteractive, // Плавная анимация фона и границы при hover
      position: 'relative',
      boxSizing: 'border-box',
    };

    // Цвета и обводки для разных типов и состояний
    if (type === 'Default') {
      if (currentState === 'Hover') {
        return {
          ...baseStyle,
          backgroundColor: '#a6c7ff', // $fill6 - hover фон
          borderColor: '#6fa3ff', // $stroke3 - hover border
        };
      }
      if (checked) {
        return {
          ...baseStyle,
          backgroundColor: colors.primary.default, // $fill5
          borderColor: colors.primary.default,
        };
      }
      return {
        ...baseStyle,
        backgroundColor: colors.static.white, // $fill1
        borderColor: colors.gray[600], // $stroke2 - default border (#74777f)
      };
    }

    if (type === 'Disable') {
      if (checked) {
        return {
          ...baseStyle,
          backgroundColor: '#e7e8ec', // $fill10 - disable фон
          borderColor: colors.text.secondary, // #8d939d
          opacity: 0.6,
        };
      }
      return {
        ...baseStyle,
        backgroundColor: colors.static.white,
        borderColor: colors.text.secondary, // #8d939d
        opacity: 0.6,
      };
    }

    if (type === 'Multi Chose') {
      if (checked) {
        return {
          ...baseStyle,
          backgroundColor: colors.primary.default,
          borderColor: '#9ca0a7', // $stroke6 - multi chose border
        };
      }
      return {
        ...baseStyle,
        backgroundColor: colors.static.white,
        borderColor: '#9ca0a7', // $stroke6
      };
    }

    if (type === 'Error') {
      if (currentState === 'Hover') {
        return {
          ...baseStyle,
          backgroundColor: '#fae6e7', // $fill7 - error фон
          borderColor: colors.error.default, // $stroke4
        };
      }
      if (checked) {
        return {
          ...baseStyle,
          backgroundColor: '#fae6e7', // $fill7
          borderColor: colors.error.default, // $stroke4 (#f64e4e)
        };
      }
      return {
        ...baseStyle,
        backgroundColor: colors.static.white,
        borderColor: colors.error.default, // $stroke4
      };
    }

    if (type === 'Success') {
      if (checked) {
        return {
          ...baseStyle,
          backgroundColor: colors.success.light, // близко к success фону
          borderColor: colors.success.border, // success border
        };
      }
      return {
        ...baseStyle,
        backgroundColor: colors.static.white,
        borderColor: colors.success.border,
      };
    }

    return baseStyle;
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
      style={getBoxStyles()}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      role="checkbox"
      aria-checked={checked}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      {...rest}
    >
      {checked && (
        <Icon 
          name="Check" 
          strokeWidth="2px"
          size="S"
          color={
            type === 'Disable' ? colors.text.secondary :
            type === 'Error' ? colors.error.default :
            type === 'Success' ? colors.success.border :
            colors.static.white
          }
        />
      )}
    </div>
  );
};

CheckBoxComponent.displayName = 'CheckBox';

// Экспортируем как CheckBox с добавлением .Text свойства
export const CheckBox = Object.assign(CheckBoxComponent, {
  Text: null as any, // будет заполнено ниже
});

CheckBox.displayName = 'CheckBox';

/**
 * CheckBox с текстом
 * 
 * @description Вариант чекбокса с заголовком и опциональным описанием
 */
const CheckBoxText: React.FC<CheckBoxTextProps> = ({ 
  title, 
  description, 
  checked = false,
  type = 'Default',
  state,
  disabled = false,
  onChange,
  onClick,
  className,
  ...rest 
}: CheckBoxTextProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Определяем актуальное состояние
  const currentState: CheckBoxState = 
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

  // Стили для заголовка
  const getTitleStyles = (): React.CSSProperties => ({
    fontSize: typography.desktop.body.body100Short.fontSize, // 14px
    lineHeight: typography.desktop.body.body100Short.lineHeight, // 1.15 ≈ 16px
    color: colors.text.primary, // $fill3 - #2b313b (близко к #161617)
    fontWeight: typography.desktop.body.body100Short.fontWeight, // 500
    fontFamily: typography.fontFamily.base,
  });

  // Стили для описания
  const getDescriptionStyles = (): React.CSSProperties => ({
    fontSize: typography.desktop.caption.caption1.fontSize, // 12px
    lineHeight: typography.desktop.caption.caption1.lineHeight, // 1.1 ≈ 13px
    color: colors.text.secondary, // $fill4 - #626f84 (близко к #8d939d)
    fontWeight: typography.desktop.caption.caption1.fontWeight, // 500
    fontFamily: typography.fontFamily.base,
  });

  // Стили для контейнера
  const containerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: spacing.sm, // 8px
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    padding: spacing.xs, // 6px (близко)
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
      role="checkbox"
      aria-checked={checked}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      {...rest}
    >
      <CheckBoxComponent
        checked={checked}
        type={type}
        state={currentState}
        disabled={isDisabled}
        onChange={onChange}
      />
      <div style={getTextStyles()}>
        <span style={getTitleStyles()}>{title}</span>
        {description && (
          <span style={getDescriptionStyles()}>{description}</span>
        )}
      </div>
    </div>
  );
};

CheckBoxText.displayName = 'CheckBox.Text';

// Добавляем .Text к экспортируемому компоненту
(CheckBox as any).Text = CheckBoxText;

// Экспортируем типы для .Text
export type CheckBoxComponentType = typeof CheckBox & {
  Text: React.FC<CheckBoxTextProps>;
};

export default CheckBox;

