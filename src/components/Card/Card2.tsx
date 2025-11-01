/**
 * @fileoverview Card2 - тестовый компонент карточки для проверки отступов
 * @module @dstnt/components/Card2
 */

import React from 'react';
import { colors, spacing, borders, typography } from '../../tokens';

interface Card2Props {
  image?: string;
  title: string;
  text?: string;
  date?: string;
  likeCount?: number;
  commentCount?: number;
}

export const Card2: React.FC<Card2Props> = ({
  image,
  title,
  text,
  date,
  likeCount = 8,
  commentCount = 8,
}) => {
  // Стили контейнера карточки
  const cardStyle: React.CSSProperties = {
    width: '100%',
    height: '466px',
    position: 'relative',
    borderRadius: borders.radius.md, // 16px
    backgroundColor: colors.light.pagePrimary, // #fff
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: spacing.md, // 16px
    boxSizing: 'border-box',
    gap: spacing.lg, // 24px
    textAlign: 'left',
    fontSize: '18px',
    color: colors.text.primary, // #2b313b
    fontFamily: typography.fontFamily.base, // Исправлено: используется правильный путь к fontFamily
  };

  // Стили изображения
  const imageStyle: React.CSSProperties = {
    alignSelf: 'stretch',
    height: '200px',
    position: 'relative',
    borderRadius: borders.radius.sm, // 8px
    maxWidth: '100%',
    overflow: 'hidden',
    flexShrink: 0,
    objectFit: 'cover' as const,
  };

  // Стили контента
  const contentStyle: React.CSSProperties = {
    alignSelf: 'stretch',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: spacing.lg, // 24px
  };

  // Стили middle блока
  const middleStyle: React.CSSProperties = {
    alignSelf: 'stretch',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: spacing.sm, // 8px
  };

  // Стили заголовка
  const titleStyle: React.CSSProperties = {
    alignSelf: 'stretch',
    position: 'relative',
    lineHeight: '24px',
    fontWeight: 600,
  };

  // Стили текста
  const textStyle: React.CSSProperties = {
    alignSelf: 'stretch',
    position: 'relative',
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: 500,
    color: colors.text.secondary, // # technical debt: #626f84
  };

  // Стили bottom блока
  const bottomStyle: React.CSSProperties = {
    alignSelf: 'stretch',
    display: 'flex',
    alignItems: 'center',
    fontSize: '14px',
    color: colors.text.secondary,
  };

  // Стили даты
  const dateStyle: React.CSSProperties = {
    flex: 1,
    position: 'relative',
    lineHeight: '16px',
    fontWeight: 500,
  };

  // Стили social panel
  const socialPanelStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: spacing.md, // 16px
  };

  // Стили social variant
  const socialVariantStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  };

  // Стили текста счетчика
  const counterStyle: React.CSSProperties = {
    position: 'relative',
    lineHeight: '16px',
    fontWeight: 500,
    fontSize: '14px',
    color: colors.text.secondary,
  };

  // Placeholder для изображения
  const placeholderImage = (
    <div style={{
      ...imageStyle,
      backgroundColor: colors.gray[100],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke={colors.gray[500]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke={colors.gray[500]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke={colors.gray[500]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );

  return (
    <div style={cardStyle}>
      {image ? (
        <img src={image} alt={title} style={imageStyle} />
      ) : placeholderImage}

      <div style={contentStyle}>
        <div style={middleStyle}>
          <div style={titleStyle}>{title}</div>
          {text && <div style={textStyle}>{text}</div>}
        </div>
        <div style={bottomStyle}>
          {date && <div style={dateStyle}>{date}</div>}
          <div style={socialPanelStyle}>
            <div style={socialVariantStyle}>
              <div style={{
                borderRadius: '20px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <div style={{
                  height: '24px',
                  width: '24px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: colors.gray[500] }}>
                    <path d="M10 16.6667C10 16.6667 3.33333 11.6667 3.33333 6.66667C3.33333 4.5 5 3.33333 7.33333 3.33333C8.66667 3.33333 10 4 10.8333 4.66667C11.6667 4 13 3.33333 14.3333 3.33333C16.6667 3.33333 18.3333 4.5 18.3333 6.66667C18.3333 11.6667 11.6667 16.6667 11.6667 16.6667H10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
              </div>
              <div style={counterStyle}>{likeCount}</div>
            </div>
            <div style={socialVariantStyle}>
              <div style={{
                borderRadius: '20px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <div style={{
                  height: '24px',
                  width: '24px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: colors.gray[500] }}>
                    <path d="M3.33333 16.6667L4.58333 12.5C3.575 11.3167 3 9.76667 3 8.33333C3 4.65 6.01667 1.66667 10 1.66667C13.9833 1.66667 17 4.65 17 8.33333C17 12.0167 13.9833 15 10 15C8.41667 15 6.93333 14.5833 5.66667 13.85L3.33333 16.6667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
              </div>
              <div style={counterStyle}>{commentCount}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Card2.displayName = 'Card2';

export default Card2;



