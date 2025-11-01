/**
 * @fileoverview Accordion - аккордеон с поддержкой разных размеров и состояний
 * @module @dstnt/components/Accordion
 */

import React, { useState, useEffect } from 'react';
import { AccordionProps, AccordionSize, AccordionState, AccordionCheckboxItem } from './Accordion.types';
import { colors, typography, borders, spacing } from '../../tokens';
import { CheckBox } from '../CheckBox';

/**
 * Accordion компонент
 * 
 * @description Аккордеон с поддержкой разных размеров (S, L), состояний открытости (On/Off)
 * и состояний взаимодействия (Normal, Hover, Click). Поддерживает дополнительный вариант
 * с чекбоксами и автоматическим слайдером при количестве элементов > 5.
 * 
 * @example
 * ```tsx
 * // Базовый аккордеон
 * <Accordion 
 *   title="Item Name" 
 *   description="Description"
 *   size="S"
 * >
 *   <div>Content here</div>
 * </Accordion>
 * 
 * // С тегом
 * <Accordion 
 *   title="Item Name"
 *   tag="8"
 *   size="L"
 * >
 *   <div>Content here</div>
 * </Accordion>
 * 
 * // С чекбоксами
 * <Accordion
 *   title="Item Name"
 *   checkboxItems={[
 *     { id: '1', label: 'Все', checked: true },
 *     { id: '2', label: '1', checked: false },
 *   ]}
 *   onCheckboxChange={(items) => console.log(items)}
 * />
 * ```
 */
export const Accordion: React.FC<AccordionProps> = ({
  title,
  description,
  tag,
  size = 'S',
  open,
  isOpen: controlledIsOpen,
  onToggle,
  children,
  state,
  checkboxItems,
  onCheckboxChange,
  showSlider,
  onClick,
  className,
  ...rest
}) => {
  // Локальное состояние для неуправляемого компонента
  // По умолчанию развернут, если есть чекбоксы
  const [internalIsOpen, setInternalIsOpen] = useState(
    open === 'On' || (checkboxItems && checkboxItems.length > 0)
  );

  // Определяем актуальное состояние открытости
  const isOpen = controlledIsOpen !== undefined 
    ? controlledIsOpen 
    : internalIsOpen;

  // Локальное состояние для интерактивности (hover/pressed)
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Определяем актуальное состояние взаимодействия
  const currentState: AccordionState = 
    state || 
    (isPressed ? 'Click' : isHovered ? 'Hover' : 'Normal');

  // Обработчик клика для переключения открытости (не срабатывает на клик внутри контента)
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    // Если клик внутри контента с чекбоксами, не переключаем аккордеон
    if (checkboxItems && checkboxItems.length > 0) {
      const target = event.target as HTMLElement;
      if (target.closest('[data-accordion-content]')) {
        return;
      }
    }
    
    if (onClick) {
      onClick(event);
    }
    
    if (controlledIsOpen === undefined) {
      setInternalIsOpen(!isOpen);
    }
    
    if (onToggle) {
      onToggle(!isOpen);
    }
  };

  // Стили для контейнера аккордеона
  const getContainerStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      fontFamily: typography.fontFamily.base,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      backgroundColor: 'transparent', // Прозрачный фон
      border: 'none', // Нет обводки
    };

    // Размеры
    const sizeStyles: Record<AccordionSize, React.CSSProperties> = {
      'S': {
        padding: spacing.md, // 16px
      },
      'L': {
        padding: spacing.md, // 16px
      },
    };

    // Состояния - убраны border и background, остаются только стили для размеров
    // Изменения состояний применяются только к цвету текста и иконки

    return {
      ...baseStyle,
      ...sizeStyles[size],
    };
  };

  // Стили для заголовка
  const getTitleStyles = (): React.CSSProperties => {
    const sizeStyles: Record<AccordionSize, React.CSSProperties> = {
      'S': {
        fontFamily: typography.fontFamily.base, // Явно устанавливаем шрифт из токенов
        fontSize: typography.desktop.subtitle.subtitle0.fontSize, // 18px для Size=S (из Figma: fontSize 18px, fontWeight 700)
        fontWeight: typography.desktop.subtitle.subtitle0.fontWeight, // 700
        lineHeight: typography.desktop.subtitle.subtitle0.lineHeight, // 1.2
        color: colors.gray[900], // $fill3: #2b313b - основной текст заголовка
      },
      'L': {
        fontFamily: typography.fontFamily.base, // Явно устанавливаем шрифт из токенов
        fontSize: typography.desktop.body.body300Short.fontSize, // 20px для Size=L (из Figma: fontSize 20px, fontWeight 600, lineHeight 28px)
        fontWeight: 600, // SemiBold (из Figma: fontStyle "SemiBold", fontWeight 600)
        lineHeight: '28px', // 28px (из Figma: lineHeightPx 28)
        color: colors.gray[900], // $fill3: #2b313b - основной текст заголовка
      },
    };

    return sizeStyles[size];
  };

  // Стили для описания
  const getDescriptionStyles = (): React.CSSProperties => {
    const sizeStyles: Record<AccordionSize, React.CSSProperties> = {
      'S': {
        fontFamily: typography.fontFamily.base, // Явно устанавливаем шрифт из токенов
        fontSize: typography.desktop.caption.caption1.fontSize, // 12px для Size=S (из Figma: fontSize 12px, fontWeight 500)
        fontWeight: typography.desktop.caption.caption1.fontWeight, // 500
        lineHeight: typography.desktop.caption.caption1.lineHeight, // 1.1
        color: colors.gray[700], // $fill6: #626f84 - описание
        marginTop: spacing.xs, // 4px
      },
      'L': {
        fontFamily: typography.fontFamily.base, // Явно устанавливаем шрифт из токенов
        fontSize: typography.desktop.body.body100Short.fontSize, // 14px для Size=L (из Figma: fontSize 14px, fontWeight 500, lineHeight 16px)
        fontWeight: typography.desktop.body.body100Short.fontWeight, // 500 (из Figma: fontStyle "Medium", fontWeight 500)
        lineHeight: '16px', // 16px (из Figma: lineHeightPx 16)
        color: colors.gray[700], // $fill6: #626f84 - описание
        marginTop: spacing.xs, // 4px
      },
    };

    return sizeStyles[size];
  };

  // Стили для тега
  const getTagStyles = (): React.CSSProperties => {
    return {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: `0 ${spacing.sm}`, // 0 8px - используется токен spacing.sm
      borderRadius: borders.radius.sm, // 8px (ближайший токен к 5px из Figma, но используем sm для консистентности)
      backgroundColor: colors.light.cardPrimary, // $fill4: #f6f6f6 - фон тега
      fontFamily: typography.fontFamily.base, // Явно устанавливаем шрифт из токенов
      fontSize: typography.desktop.caption.caption1.fontSize, // 12px
      fontWeight: typography.desktop.caption.caption1.fontWeight,
      lineHeight: typography.desktop.caption.caption1.lineHeight,
      color: colors.gray[500], // $fill5: #a7b0be - текст в теге
      marginLeft: spacing.sm, // 8px
      height: spacing.md, // 16px (используется токен вместо хардкода '13px' - ближайшее значение)
    };
  };

  // Цвет иконки в зависимости от состояния
  const getArrowColor = (): string => {
    switch (currentState) {
      case 'Hover':
        return colors.gray[600]; // $fill8: #74777f
      case 'Click':
        return colors.primary.darker; // $fill9: #0132b0
      default:
        return colors.gray[900]; // $fill7: #37383c (Normal)
    }
  };

  // Стили для иконки стрелки
  const getArrowStyles = (): React.CSSProperties => {
    return {
      width: spacing.xl, // 32px - используется токен
      height: spacing.xl, // 32px - используется токен
      borderRadius: borders.radius.xl, // 30px (cornerRadius: 20 в Figma = 20px border-radius на кнопке)
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      transition: 'transform 0.2s ease',
    };
  };

  // Локальное состояние для чекбоксов
  const [localCheckboxItems, setLocalCheckboxItems] = useState<AccordionCheckboxItem[]>(
    checkboxItems || []
  );

  // Обновляем локальное состояние при изменении checkboxItems извне
  useEffect(() => {
    if (checkboxItems) {
      setLocalCheckboxItems(checkboxItems);
    }
  }, [checkboxItems]);

  // Обработчик изменения чекбокса
  const handleCheckboxChange = (id: string, checked: boolean) => {
    const updatedItems = localCheckboxItems.map(item =>
      item.id === id ? { ...item, checked } : item
    );
    setLocalCheckboxItems(updatedItems);
    
    if (onCheckboxChange) {
      onCheckboxChange(updatedItems);
    }
  };


  // Стили для контейнера чекбоксов
  const getCheckboxContainerStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.xs, // 4px
    };

    return baseStyle;
  };

  return (
    <div
      className={className}
      style={getContainerStyles()}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      {...rest}
    >
      {/* Заголовок аккордеона */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        {/* Левая часть: текст */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: spacing.sm,
            }}
          >
            <span style={getTitleStyles()}>
              {title}
            </span>
            {tag && (
              <span style={getTagStyles()}>
                {tag}
              </span>
            )}
          </div>
          {description && (
            <span style={getDescriptionStyles()}>
              {description}
            </span>
          )}
        </div>

        {/* Правая часть: стрелка */}
        <div style={getArrowStyles()}>
          {/* Size=S использует Caret (24x24), Size=L использует Chevron (24x24) согласно Figma */}
          {size === 'S' ? (
            // Arrow / Caret_Up_MD или Caret_Down_MD в зависимости от isOpen (24x24 для Size=S)
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                color: getArrowColor(),
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            >
              {/* Caret иконка (треугольник) - для Size=S */}
              <path
                d={isOpen ? "M6 15L12 9L18 15" : "M6 9L12 15L18 9"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          ) : (
            // Arrow / Chevron_Up или Chevron_Down в зависимости от isOpen (24x24 для Size=L)
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                color: getArrowColor(),
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            >
              {/* Chevron иконка (две линии) - для Size=L */}
              <path
                d={isOpen ? "M9 15L12 12L15 15" : "M9 9L12 12L15 9"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>

      {/* Контент аккордеона */}
      {isOpen && (
        <div
          style={{
            marginTop: spacing.md, // 16px
            paddingTop: spacing.md, // 16px
            borderTop: `1px solid ${colors.border.light}`,
          }}
        >
          {checkboxItems && checkboxItems.length > 0 ? (
            <div
              data-accordion-content
              style={{
                position: 'relative',
              }}
              onClick={(e) => e.stopPropagation()} // Предотвращаем переключение аккордеона при клике на чекбоксы
            >
              {/* Контейнер чекбоксов */}
              <div style={getCheckboxContainerStyles()}>
                {localCheckboxItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={(e) => e.stopPropagation()} // Предотвращаем всплытие на уровень Accordion
                  >
                    <CheckBox.Text
                      title={item.label}
                      checked={item.checked || false}
                      type="Default"
                      onChange={(newChecked: boolean) => {
                        handleCheckboxChange(item.id, newChecked);
                      }}
                      onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                        e.stopPropagation(); // Дополнительная защита от всплытия
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            children
          )}
        </div>
      )}
    </div>
  );
};

Accordion.displayName = 'Accordion';

export default Accordion;


