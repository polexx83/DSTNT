/**
 * @fileoverview RadioButton - радиокнопка с поддержкой разных типов и состояний
 * @module @dstnt/components/RadioButton
 */

import React from 'react';
import { RadioButtonProps, RadioButtonTextProps } from './RadioButton.types';
import { colors, borders, spacing, animations, typography } from '../../tokens';

/**
 * RadioButton компонент
 * 
 * @description Радиокнопка с поддержкой 6 вариантов: Active (On/Off) × Type (Default/Error/Disable).
 * Размер: 24×24px внешний контейнер, 20×20px внутренний круг.
 * 
 * @example
 * ```tsx
 * // Базовая радиокнопка (Off, Default)
 * <RadioButton 
 *   checked={false}
 *   type="Default"
 * />
 * 
 * // Выбранная радиокнопка (On, Default)
 * <RadioButton 
 *   checked={true}
 *   type="Default"
 * />
 * 
 * // Error радиокнопка
 * <RadioButton 
 *   checked={false}
 *   type="Error"
 * />
 * 
 * // Радиокнопка с текстом
 * <RadioButton.Text
 *   checked={true}
 *   title="Item Name"
 *   description="Description"
 * />
 * ```
 */
const RadioButtonComponent: React.FC<RadioButtonProps> = ({
  checked = false,
  type = 'Default',
  disabled = false,
  onChange,
  onClick,
  className,
  ...rest
}) => {
  // Определяем, должен ли быть disabled на основе типа
  const isDisabled = disabled || type === 'Disable';

  // Стили для внешнего контейнера (Box_Master)
  const getContainerStyles = (): React.CSSProperties => {
    return {
      width: '24px',
      height: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      transition: animations.transitions.color, // Только цвет border для контейнера
      boxSizing: 'border-box',
    };
  };

  // Стили для внутреннего круга (Rectangle 2)
  const getCircleStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      width: '20px',
      height: '20px',
      borderRadius: borders.radius.full, // 20px - полный круг
      borderStyle: borders.style.solid,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      // Плавная анимация всех свойств при переключении и hover
      transition: `${animations.transitions.hoverInteractive}, border-width ${animations.duration.normal} ${animations.easing.easeInOut}, opacity ${animations.duration.normal} ${animations.easing.easeInOut}, transform ${animations.duration.normal} ${animations.easing.easeInOut}`,
      boxSizing: 'border-box',
    };

    // Для Active=On (checked)
    if (checked) {
      if (type === 'Default') {
        return {
          ...baseStyle,
          backgroundColor: colors.static.white, // fill1: #ffffff - внутренний круг
          borderColor: colors.primary.default, // stroke5: #0062ff
          borderWidth: '6px', // Толстая граница для активного состояния
          transform: 'scale(1)', // Полный размер для выбранного состояния
        };
      }

      if (type === 'Error') {
        return {
          ...baseStyle,
          backgroundColor: colors.static.white, // fill1: #ffffff
          borderColor: colors.error.default, // stroke6: #f64e4e
          borderWidth: '6px',
          transform: 'scale(1)', // Полный размер для выбранного состояния
        };
      }

      if (type === 'Disable') {
        return {
          ...baseStyle,
          backgroundColor: colors.static.white, // fill1: #ffffff
          borderColor: colors.text.secondary, // stroke7: #8d939d
          borderWidth: '6px',
          opacity: 0.6,
          transform: 'scale(1)', // Полный размер для выбранного состояния
        };
      }
    }

    // Для Active=Off (not checked)
    if (type === 'Default') {
      return {
        ...baseStyle,
        backgroundColor: 'transparent',
        borderColor: '#9ca0a7', // stroke2: #9ca0a7 (TODO: добавить в токены)
        borderWidth: borders.width.base, // 2px
        transform: 'scale(0.95)', // Небольшое уменьшение для невыбранного состояния
      };
    }

    if (type === 'Error') {
      return {
        ...baseStyle,
        backgroundColor: colors.error.light || '#fae6e7', // fill3: #fae6e7 (проверить точное значение)
        borderColor: colors.error.default, // stroke3: #f64e4e
        borderWidth: borders.width.base, // 2px
        transform: 'scale(0.95)', // Небольшое уменьшение для невыбранного состояния
      };
    }

    if (type === 'Disable') {
      return {
        ...baseStyle,
        backgroundColor: '#e7e8ec', // fill4: #e7e8ec (TODO: добавить в токены)
        borderColor: colors.text.secondary, // stroke4: #8d939d
        borderWidth: borders.width.base, // 2px
        opacity: 0.6,
        transform: 'scale(0.95)', // Небольшое уменьшение для невыбранного состояния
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

  // Обработчик клавиатуры для доступности
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isDisabled) return;
    
    // Enter или Space выбирают радиокнопку
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (onChange) {
        onChange(!checked);
      }
    }
  };

  return (
    <div
      className={className}
      style={getContainerStyles()}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="radio"
      aria-checked={checked}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      {...rest}
    >
      <div style={getCircleStyles()} />
    </div>
  );
};

RadioButtonComponent.displayName = 'RadioButton';

// Экспортируем как RadioButton с добавлением .Text свойства
export const RadioButton = Object.assign(RadioButtonComponent, {
  Text: null as any, // будет заполнено ниже
});

RadioButton.displayName = 'RadioButton';

/**
 * RadioButton с текстом
 * 
 * @description Вариант радиокнопки с заголовком и опциональным описанием.
 * Использует точные текстовые стили из Figma:
 * - Title: 14px, 500, 16px (lineHeight), цвет #2b313b
 * - Description: 12px, 500, 12px (lineHeight), цвет #626f84
 */
const RadioButtonText: React.FC<RadioButtonTextProps> = ({ 
  title, 
  description, 
  checked = false,
  type = 'Default',
  disabled = false,
  onChange,
  onClick,
  className,
  ...rest 
}: RadioButtonTextProps) => {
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

  // Обработчик клавиатуры для доступности
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isDisabled) return;
    
    // Enter или Space выбирают радиокнопку
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (onChange) {
        onChange(!checked);
      }
    }
  };

  // Стили для текстового блока
  const getTextStyles = (): React.CSSProperties => ({
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xs, // 4px - gap между Title и Description (из Figma)
    flex: 1,
    paddingTop: '6px', // Из Figma: paddingTop 6px
    paddingBottom: '6px', // Из Figma: paddingBottom 6px
    paddingLeft: 0,
    paddingRight: 0,
  });

  // Стили для заголовка (Title Text)
  // Из Figma (3719:18246, 3719:18252): fontSize 14px, fontWeight 500, lineHeightPx 16, color #2b313b
  const getTitleStyles = (): React.CSSProperties => ({
    fontSize: '14px', // Из Figma: fontSize 14 для Title Text
    lineHeight: '16px', // Из Figma: lineHeightPx 16 (точное значение)
    color: colors.gray[900], // fill5: #2b313b
    fontWeight: 500, // Из Figma: fontWeight 500 (Medium)
    fontFamily: typography.fontFamily.base, // Noto Sans
    letterSpacing: 0, // Из Figma: letterSpacing 0
  });

  // Стили для описания (Description)
  // Из Figma (3719:18247, 3719:18253): fontSize 12px, fontWeight 500, lineHeightPx 12, color #626f84
  const getDescriptionStyles = (): React.CSSProperties => ({
    fontSize: '12px', // Из Figma: fontSize 12 для Description
    lineHeight: '12px', // Из Figma: lineHeightPx 12 (1.0, не 1.1 как в caption1)
    color: '#626f84', // fill6: #626f84 (TODO: добавить в токены)
    fontWeight: 500, // Из Figma: fontWeight 500 (Medium)
    fontFamily: typography.fontFamily.base, // Noto Sans
    letterSpacing: 0, // Из Figma: letterSpacing 0
  });

  // Стили для контейнера
  const containerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: spacing.sm, // 8px - gap между radio и текстом
    cursor: isDisabled ? 'not-allowed' : 'pointer',
  };

  return (
    <div
      className={className}
      style={containerStyles}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="radio"
      aria-checked={checked}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      {...rest}
    >
      <RadioButtonComponent
        checked={checked}
        type={type}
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

RadioButtonText.displayName = 'RadioButton.Text';

// Добавляем .Text к экспортируемому компоненту
(RadioButton as any).Text = RadioButtonText;

export default RadioButton;

