/**
 * @fileoverview Breadcrumbs - компонент навигационных хлебных крошек
 * @module @dstnt/components/Breadcrumbs
 */

import React, { useState } from 'react';
import { BreadcrumbsProps, BreadcrumbItem, BreadcrumbItemState } from './Breadcrumbs.types';
import { colors, typography, spacing, borders, animations } from '../../tokens';

/**
 * Компонент отдельного элемента крошек
 */
const BreadcrumbItemComponent: React.FC<{
  item: BreadcrumbItem;
  index: number;
  total: number;
}> = ({ item, index, total }) => {
  const [state, setState] = useState<BreadcrumbItemState>('default');
  const isLast = index === total - 1;

  const handleMouseEnter = () => {
    if (!item.isCurrent && !isLast) {
      setState('hover');
    }
  };

  const handleMouseLeave = () => {
    setState('default');
  };

  const handleMouseDown = () => {
    if (!item.isCurrent && !isLast) {
      setState('click');
    }
  };

  const handleMouseUp = () => {
    setState('hover');
  };

  const handleClick = () => {
    if (item.onClick && !item.isCurrent && !isLast) {
      item.onClick();
    }
  };

  // Определяем цвет текста в зависимости от состояния
  const getTextColor = (): string => {
    if (item.isCurrent || isLast) {
      // Текущая страница - серый цвет
      return colors.gray[500]; // #8995a8 (близко к #a7b0be из Figma)
    }

    switch (state) {
      case 'hover':
        // Hover - синий цвет (#0046e2 из Figma, близко к colors.primary.default)
        return colors.primary.default; // #0062ff
      case 'click':
        // Click - темно-синий цвет (#0132b0 из Figma)
        return colors.primary.darker; // #0132b0 - совпадает!
      default:
        // Default - серый цвет (#a7b0be из Figma)
        return '#a7b0be'; // Используем точное значение из Figma, так как нет точного токена
    }
  };

  const itemStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    fontSize: typography.desktop.body.body100Short.fontSize,
    fontWeight: typography.desktop.body.body100Short.fontWeight,
    lineHeight: typography.desktop.body.body100Short.lineHeight,
    fontFamily: typography.fontFamily.base,
    color: getTextColor(),
    cursor: item.isCurrent || isLast ? 'default' : 'pointer',
    transition: animations.transitions.color,
    textDecoration: 'none',
    userSelect: 'none',
  };

  // Всегда используем span для предотвращения случайных переходов
  // В реальном приложении href будет использоваться
  const content = (
    <span
      style={itemStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
    >
      {item.label}
    </span>
  );

  return content;
};

/**
 * Иконка стрелки-разделителя
 */
const SeparatorIcon: React.FC = () => {
  return (
    <svg
      width="5"
      height="8"
      viewBox="0 0 5 8"
      fill="none"
      style={{
        display: 'inline-block',
        margin: `0 ${spacing.xs}`, // 4px отступы
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <path
        d="M1 1L4 4L1 7"
        stroke={colors.gray[500]}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Иконка дома для кнопки Home
 */
const HomeIcon: React.FC = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      style={{
        display: 'block',
        color: colors.gray[500],
      }}
      aria-hidden="true"
    >
      <path
        d="M3.33333 10L10 3.33333L16.6667 10M5 8.33333V16.6667C5 17.1269 5.3731 17.5 5.83333 17.5H9.16667V13.3333C9.16667 12.8731 9.53976 12.5 10 12.5H10.8333C11.2936 12.5 11.6667 12.8731 11.6667 13.3333V17.5H14.1667C14.6269 17.5 15 17.1269 15 16.6667V8.33333M5 8.33333L10 3.33333L15 8.33333"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Кнопка Home
 */
const HomeButton: React.FC<{
  onClick?: () => void;
  href?: string;
}> = ({ onClick, href }) => {
  const [isHovered, setIsHovered] = useState(false);

  const buttonStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '24px',
    height: '24px',
    borderRadius: borders.radius.lg, // 24px (округлая кнопка)
    cursor: 'pointer',
    transition: animations.transitions.color,
    backgroundColor: isHovered ? colors.light.cardPrimary : 'transparent',
    border: 'none',
    padding: 0,
  };

  const iconWrapperStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borders.radius.sm, // 8px
    width: '24px',
    height: '24px',
  };

  // Всегда используем button для предотвращения случайных переходов
  // В реальном приложении href будет использоваться через onClick
  return (
    <button
      style={buttonStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick || (href ? () => {} : undefined)}
      aria-label="Home"
      type="button"
    >
      <div style={iconWrapperStyle}>
        <HomeIcon />
      </div>
    </button>
  );
};

/**
 * Breadcrumbs компонент
 * 
 * @description Компонент навигационных хлебных крошек с кнопкой Home, стрелками-разделителями
 * и элементами с состояниями Default/Hover/Click.
 * 
 * @example
 * ```tsx
 * <Breadcrumbs
 *   items={[
 *     { label: 'Главная', href: '/' },
 *     { label: 'Категория', href: '/category' },
 *     { label: 'Текущая страница', isCurrent: true },
 *   ]}
 *   showHome={true}
 *   homeHref="/"
 * />
 * ```
 */
export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  showHome = true,
  onHomeClick,
  homeHref,
  className,
  ...rest
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.xs, // 4px между элементами
    flexWrap: 'wrap',
    fontFamily: typography.fontFamily.base,
  };

  return (
    <nav
      style={containerStyle}
      className={className}
      aria-label="Breadcrumb navigation"
      {...rest}
    >
      {showHome && (
        <>
          <HomeButton onClick={onHomeClick} href={homeHref} />
          <SeparatorIcon />
        </>
      )}

      {items.map((item, index) => (
        <React.Fragment key={index}>
          <BreadcrumbItemComponent
            item={item}
            index={index}
            total={items.length}
          />
          {index < items.length - 1 && <SeparatorIcon />}
        </React.Fragment>
      ))}
    </nav>
  );
};

Breadcrumbs.displayName = 'Breadcrumbs';

export default Breadcrumbs;

