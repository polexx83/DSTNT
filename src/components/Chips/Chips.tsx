/**
 * @fileoverview Chips - чипс для фильтров и тегов
 * @module @dstnt/components/Chips
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChipsProps, ChipsActive, ChipsType, ChipsState, ChipsStroke, ChipsDropdownItem } from './Chips.types';
import { colors, typography, borders, spacing, shadows } from '../../tokens';
import { Icon } from '../Icon';
import { ButtonIconOnly } from '../ButtonIconOnly';
import { Avatar } from '../Avatar';

/**
 * Chips компонент
 * 
 * @description Чипс с поддержкой различных состояний. Можно использовать как фильтры или как дополнительный ряд чипсов на странице.
 * 
 * @example
 * ```tsx
 * // Базовый чипс
 * <Chips text="Item Name" />
 * 
 * // Активный чипс
 * <Chips text="Selected" active="On" />
 * 
 * // Чипс с иконкой плюса
 * <Chips type="Plus" />
 * 
 * // Чипс с выпадающим списком
 * <Chips 
 *   text="Размер элемента" 
 *   type="Select" 
 *   dropdownItems={[
 *     { id: '1', label: 'Маленький', selected: false },
 *     { id: '2', label: 'Средний', selected: true },
 *   ]}
 *   onDropdownItemClick={(item) => console.log(item)}
 * />
 * 
 * // Чипс с обводкой
 * <Chips text="With Border" active="On" stroke="On" />
 * 
 * // Чипс с аватаром
 * <Chips 
 *   text="User Name" 
 *   type="Avatar"
 *   avatar={{ src: "/avatar.jpg", alt: "User" }}
 *   onClose={() => console.log('Closed')}
 * />
 * ```
 */
export const Chips: React.FC<ChipsProps> = ({
  text,
  active = 'Off',
  type = 'Default',
  state,
  stroke = 'Off',
  disabled = false,
  onClose,
  onClick,
  dropdownItems,
  onDropdownItemClick,
  avatar,
  className,
  ...rest
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Определяем актуальное состояние
  const currentState: ChipsState = 
    disabled ? 'Disable' :
    state || 
    (isPressed ? 'Click' : isHovered ? 'Hover' : 'Default');

  // Получаем стили компонента
  const getChipsStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: borders.radius.xxl, // 20px
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily: typography.fontFamily.base,
      fontSize: typography.desktop.body.body100Short.fontSize, // 14px
      fontWeight: typography.desktop.body.body100Short.fontWeight, // 500
      lineHeight: typography.desktop.body.body100Short.lineHeight, // 1.15
      transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
    };

    // Padding в зависимости от типа
    if (type === 'Plus') {
      baseStyle.padding = spacing.sm; // 8px
      baseStyle.gap = '0';
    } else if (type === 'Avatar') {
      baseStyle.padding = spacing.sm; // 8px (10px - 2px для компенсации Avatar)
      baseStyle.gap = spacing.sm; // 10px gap между Avatar и текстом
    } else {
      baseStyle.padding = '10px 16px'; // 10px вертикально, 16px горизонтально
      baseStyle.gap = '2px'; // gap между текстом и иконкой
    }
    

    // Стили для Active=Off
    if (active === 'Off') {
      if (currentState === 'Disable') {
        return {
          ...baseStyle,
          backgroundColor: colors.gray[200], // #e2e5e9 (ближайший к #e5e7eb)
          color: colors.text.secondary, // #8d939d
        };
      }

      if (type === 'Plus') {
        return {
          ...baseStyle,
          backgroundColor: colors.info.light, // #edf5ff (ближайший к #eaf1ff)
        };
      }

      // Active=Off, Type=Default
      if (currentState === 'Hover') {
        return {
          ...baseStyle,
          backgroundColor: colors.static.white,
          color: colors.primary.active, // #0046e2
        };
      }

      if (currentState === 'Click') {
        return {
          ...baseStyle,
          backgroundColor: colors.static.white,
          color: colors.primary.darker, // #0132b0
        };
      }

      // Default
      return {
        ...baseStyle,
        backgroundColor: colors.static.white,
        color: colors.gray[900], // #2b313b
      };
    }

    // Стили для Active=On
    if (stroke === 'On') {
      let borderColor: string = colors.border.light; // #dde3ea (ближайший к #d6d8dd)
      
      if (currentState === 'Hover') {
        borderColor = '#a6c7ff'; // TODO: добавить в токены
      } else if (currentState === 'Click') {
        borderColor = colors.primary.default; // #0062ff
      }

      return {
        ...baseStyle,
        backgroundColor: currentState === 'Default' 
          ? colors.primary.default // #0062ff
          : currentState === 'Hover'
          ? colors.primary.active // #0046e2
          : colors.primary.darker, // #0132b0
        color: colors.static.white,
        border: `1px solid ${borderColor}`,
      };
    }

    // Active=On, Stroke=Off
    return {
      ...baseStyle,
      backgroundColor: currentState === 'Default' 
        ? colors.primary.default // #0062ff
        : currentState === 'Hover'
        ? colors.primary.active // #0046e2
        : colors.primary.darker, // #0132b0
      color: colors.static.white,
    };
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
  };

  const handleMouseDown = () => {
    if (!disabled) {
      setIsPressed(true);
    }
  };

  const handleMouseUp = () => {
    setIsPressed(false);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!disabled && onClick) {
      onClick(e);
    }
  };

  const handleCloseClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!disabled && onClose) {
      onClose();
    }
  };

  const handleChipsClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (type === 'Select' && !disabled && dropdownItems && dropdownItems.length > 0) {
      e.stopPropagation();
      setIsDropdownOpen(!isDropdownOpen);
    }
    if (onClick) {
      handleClick(e);
    }
  };

  const handleDropdownItemClick = (item: ChipsDropdownItem) => {
    if (!item.disabled && onDropdownItemClick) {
      onDropdownItemClick(item);
      setIsDropdownOpen(false);
    }
  };

  // Закрытие выпадающего списка при клике вне компонента
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div
        ref={containerRef}
        style={getChipsStyles()}
        className={className}
        onClick={handleChipsClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        role={onClick || type === 'Select' ? 'button' : undefined}
        tabIndex={disabled || (!onClick && type !== 'Select') ? undefined : 0}
        aria-disabled={disabled}
        aria-expanded={type === 'Select' ? isDropdownOpen : undefined}
        aria-haspopup={type === 'Select' ? 'listbox' : undefined}
        {...rest}
      >
        {type === 'Plus' ? (
          <Icon name="Add_Plus" size="S" strokeWidth="1px" />
        ) : type === 'Select' ? (
          <>
            {text && <span>{text}</span>}
            <Icon 
              name="Caret_Down_MD" 
              size="S"
              strokeWidth="1px"
              style={{
                transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            />
          </>
        ) : type === 'Avatar' ? (
          <>
            {avatar && (
              <Avatar 
                {...avatar}
                size={24}
              />
            )}
            {text && <span>{text}</span>}
            {onClose && (
              <ButtonIconOnly
                icon={<Icon name="Close_MD" size="S" strokeWidth="1px" />}
                type="Ghost"
                size="S"
                onClick={handleCloseClick}
                disabled={disabled}
              />
            )}
          </>
        ) : (
          <>
            {text && <span>{text}</span>}
            {onClose && (
              <ButtonIconOnly
                icon={<Icon name="Close_MD" size="S" strokeWidth="1px" />}
                type="Ghost"
                size="S"
                onClick={handleCloseClick}
                disabled={disabled}
              />
            )}
          </>
        )}
      </div>

      {type === 'Select' && isDropdownOpen && dropdownItems && dropdownItems.length > 0 && (
        <div
          ref={dropdownRef}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            marginTop: spacing.xs, // 4px
            minWidth: '100%',
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm, // 12px
            border: `1px solid ${colors.border.light}`,
            boxShadow: shadows.light.clickableDefault,
            zIndex: 1000,
            padding: spacing.xs, // 4px
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.xs, // 2px между элементами
            maxHeight: '300px',
            overflowY: 'auto',
          }}
        >
          {dropdownItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleDropdownItemClick(item)}
              style={{
                padding: `${spacing.md} ${spacing.lg}`, // 10px 16px
                borderRadius: spacing.xs, // 8px
                cursor: item.disabled ? 'not-allowed' : 'pointer',
                backgroundColor: item.selected 
                  ? colors.info.light 
                  : item.disabled 
                  ? colors.gray[50] 
                  : 'transparent',
                color: item.disabled 
                  ? colors.text.secondary 
                  : item.selected
                  ? colors.primary.default
                  : colors.text.primary,
                fontSize: typography.desktop.body.body100Short.fontSize,
                fontWeight: item.selected ? 500 : 400,
                transition: 'background-color 0.2s ease, color 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: spacing.sm,
              }}
              onMouseEnter={(e) => {
                if (!item.disabled && !item.selected) {
                  e.currentTarget.style.backgroundColor = colors.gray[50];
                }
              }}
              onMouseLeave={(e) => {
                if (!item.disabled && !item.selected) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              {item.label}
              {item.selected && (
                <Icon name="Check" size="S" strokeWidth="1px" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

