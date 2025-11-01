/**
 * @fileoverview Card - компонент карточки с изображением и текстом
 * @module @dstnt/components/Card
 */

import React from 'react';
import { CardProps, CardSize } from './Card.types';
import { colors, spacing, borders, typography, animations } from '../../tokens';
import { Like } from '../Like';

/**
 * Card компонент
 * 
 * @description Карточка для отображения контента с изображением, заголовком, текстом и социальными кнопками.
 * Поддерживает три типа: news, video, big-picture
 * 
 * @example
 * ```tsx
 * // News карточка
 * <Card 
 *   image="/path/to/image.jpg"
 *   title="Заголовок новости"
 *   text="Описание новости"
 *   date="06.06"
 *   mediaType="news"
 *   likeButtons={[
 *     { icon: 'heart', count: 8, isActive: false, onClick: () => {} },
 *     { icon: 'comment', count: 8, onClick: () => {} }
 *   ]}
 * />
 * 
 * // Video карточка
 * <Card 
 *   image="/path/to/video.jpg"
 *   title="Видео заголовок"
 *   text="Описание видео"
 *   date="06.06"
 *   mediaType="video"
 *   likeButtons={[{ icon: 'heart', count: 8 }]}
 * />
 * 
 * // Big picture карточка
 * <Card 
 *   image="/path/to/image.jpg"
 *   title="Большое изображение"
 *   mediaType="big-picture"
 * />
 * ```
 */
export const Card: React.FC<CardProps> = ({
  image,
  title,
  text,
  date,
  mediaType = 'news',
  size,
  additionalInfo,
  onClick,
  likeButtons,
  className,
  interactive = true,
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isClicked, setIsClicked] = React.useState(false);

  const handleMouseDown = () => {
    setIsClicked(true);
  };

  const handleMouseUp = () => {
    setIsClicked(false);
  };

  // Стили контейнера карточки
  const getCardStyle = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      borderRadius: borders.radius.md,
      backgroundColor: colors.light.pagePrimary,
      border: `1px solid ${colors.border.light}`,
      overflow: 'hidden',
      cursor: onClick || interactive ? 'pointer' : 'default',
      transition: animations.transitions.border + ', ' + animations.transitions.shadow,
      position: 'relative',
      padding: spacing.md,
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.lg,
    };

    if (isHovered && (onClick || interactive)) {
      return {
        ...baseStyle,
        border: `1px solid ${colors.primary.default}`,
      };
    }

    if (isClicked && (onClick || interactive)) {
      return {
        ...baseStyle,
        border: `2px solid ${colors.primary.default}`,
      };
    }

    return baseStyle;
  };

  // Стили изображения
  const getImageStyle = (): React.CSSProperties => {
    if (mediaType === 'big-picture') {
      return {
        width: '100%',
        height: '366px',
        objectFit: 'cover',
        borderRadius: borders.radius.sm,
      };
    }

    return {
      width: '100%',
      height: '200px',
      objectFit: 'cover',
      borderRadius: borders.radius.sm,
    };
  };
  // Стили заголовка (18px, 600, lineHeight 24px)
  const titleStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 600,
    lineHeight: '24px',
    color: (isHovered || isClicked) && (onClick || interactive) ? colors.primary.default : colors.text.primary,
    transition: animations.transitions.color,
  };

  // Стили текста (14px, 500, lineHeight 20px)
  const textStyleElement: React.CSSProperties = {
    fontSize: typography.desktop.body.body100Long.fontSize,
    fontWeight: typography.desktop.body.body100Long.fontWeight,
    lineHeight: '20px',
    color: colors.text.secondary,
  };

  // Стили даты (14px, 500, lineHeight 16px)
  const dateStyle: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '16px',
    color: colors.text.secondary,
    flex: '1 1 0',
  };

  // Определяем нужен ли Play overlay для video
  const showPlayButton = mediaType === 'video';

  // Если указан size, рендерим компактные варианты карточек
  if (size) {
    return (
      <div
        className={className}
        style={getCompactCardStyles()}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setIsClicked(false);
        }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        {renderCompactCardContent()}
      </div>
    );
  }

  // Классические карточки (news, video, big-picture)
  return (
    <div
      className={className}
      style={getCardStyle()}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsClicked(false);
      }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Изображ Referènciesе с возможным Play overlay */}
      <div style={{ position: 'relative', width: '100%' }}>
        {image ? (
          <img src={image} alt={title} style={getImageStyle()} />
        ) : (
          <div style={{
            ...getImageStyle(),
            backgroundColor: colors.gray[100],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: borders.radius.sm,
          }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke={colors.gray[500]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke={colors.gray[500]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke={colors.gray[500]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
        {showPlayButton && (
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid ${colors.border.light}`,
            }}>
              <div style={{
                width: '0',
                height: '0',
                borderLeft: `8px solid ${colors.text.primary}`,
                borderTop: '6px solid transparent',
                borderBottom: '6px solid transparent',
                marginLeft: '2px',
              }} />
            </div>
              )}
        </div>

      {/* Контент карточки */}
      {(mediaType !== 'big-picture' || !image) && (
        <div style={{ flex: '1 1 0', display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
          {/* Middle block: Title и Text с gap: 8px */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
            <h3 style={titleStyle}>{title}</h3>
            {text && mediaType !== 'big-picture' && (
              <p style={textStyleElement}>{text}</p>
            )}
          </div>

          {/* Bottom block: Date и кнопки */}
          {(date || likeButtons) && (
            <div style={{
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              width: '100%',
            }}>
              {date && <span style={dateStyle}>{date}</span>}
              {likeButtons && <Like buttons={likeButtons} />}
            </div>
          )}
        </div>
      )}

      {/* Big picture - только изображение с заголовком */}
      {mediaType === 'big-picture' && image && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '16px',
          background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
        }}>
          <h3 style={{
            ...titleStyle,
            color: colors.text.inverse,
            marginBottom: 0,
          }}>{title}</h3>
        </div>
      )}
    </div>
  );

  // Получение стиля заголовка для компактных карточек
  function getTitleStyle(baseColor: string = colors.text.primary): React.CSSProperties {
    if (isHovered || isClicked) {
      return {
        color: colors.primary.default,
        transition: animations.transitions.color,
      };
    }
    return {
      color: baseColor,
      transition: animations.transitions.color,
    };
  }

  // Получение стилей для компактных карточек
  function getCompactCardStyles() {
    const baseStyle: React.CSSProperties = {
      borderRadius: spacing.md,
      backgroundColor: colors.light.pagePrimary,
      border: `1px solid ${colors.border.light}`,
      overflow: 'hidden',
      cursor: onClick || interactive ? 'pointer' : 'default',
      transition: animations.transitions.border + ', ' + animations.transitions.shadow,
      position: 'relative',
    };

    // Стили для разных размеров
    const sizeStyles: Record<CardSize, React.CSSProperties> = {
      'S': {
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: spacing.sm,
        width: '269px',
        height: '72px',
      },
      'M': {
        padding: '12px',
        width: '348px',
        height: '108px',
        display: 'flex',
        flexDirection: 'column',
      },
      'L': {
        padding: '16px',
        width: '210px',
        height: '210px',
      },
      'XL': {
        padding: '24px',
        width: '269px',
        height: '260px',
      },
      'Profile': {
        padding: '16px',
        width: '348px',
        height: '110px',
      },
      'Mini_Avatar': {
        padding: '6px',
        display: 'flex',
        alignItems: 'center',
        gap: spacing.xs,
        width: '99px',
        height: '36px',
      },
    };

    const containerStyle = {
      ...baseStyle,
      ...sizeStyles[size || 'M'],
    };

    if (isHovered && (onClick || interactive)) {
      containerStyle.border = `1px solid ${colors.primary.default}`;
    }

    if (isClicked && (onClick || interactive)) {
      containerStyle.border = `2px solid ${colors.primary.default}`;
    }

    return containerStyle;
  }

  // Рендер контента для компактных карточек
  function renderCompactCardContent() {
    switch (size) {
      case 'S':
        return renderSizeS();
      case 'Mini_Avatar':
        return renderMiniAvatar();
      case 'M':
        return renderSizeM();
      case 'L':
        return renderSizeL();
      case 'XL':
        return renderSizeXL();
      case 'Profile':
        return renderProfile();
      default:
        return renderSizeM();
    }
  }

  // Size S: иконка + текст + тег
  function renderSizeS() {
    return (
      <>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '8px',
          backgroundColor: colors.gray[100],
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          {image ? (
            <img src={image} alt="" style={{ width: '24px', height: '24px' }} />
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 7V5H21V7H3ZM3 13V11H21V13H3ZM3 19V17H21V19H3Z" fill={colors.gray[500]} />
            </svg>
          )}
        </div>
        <div style={{ 
          flex: 1, 
          minWidth: 0,
          fontSize: typography.desktop.body.body200Short.fontSize,
          fontWeight: typography.desktop.body.body200Short.fontWeight,
          ...getTitleStyle(colors.text.primary),
        }}>
          {title}
        </div>
        {/* Tag */}
        {text && (
          <div style={{
            padding: '4px 8px',
            borderRadius: '5px',
            backgroundColor: colors.gray[100],
            color: colors.text.secondary,
            fontSize: typography.desktop.caption.caption1.fontSize,
            fontWeight: typography.desktop.caption.caption1.fontWeight,
            whiteSpace: 'nowrap',
          }}>
            {text}
          </div>
        )}
      </>
    );
  }

  // Size M: изображение + текст
  function renderSizeM() {
    return (
      <div style={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', gap: spacing.sm }}>
          <div style={{
            width: '78px',
            height: '78px',
            borderRadius: '6px',
            backgroundColor: colors.gray[100],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            overflow: 'hidden',
          }}>
            {image ? (
              <img src={image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke={colors.gray[500]} strokeWidth="2" />
                <path d="M9 9H15M9 12H15M9 15H12" stroke={colors.gray[500]} strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: typography.desktop.body.body200Short.fontSize,
              fontWeight: typography.desktop.body.body200Short.fontWeight,
              lineHeight: String(parseFloat(typography.desktop.body.body200Short.fontSize) * typography.desktop.body.body200Short.lineHeight) + 'px',
              ...getTitleStyle(colors.text.primary),
            }}>{title}</div>
          </div>
        </div>
        
        {/* Footer прикреплен к низу */}
        {text && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: typography.desktop.caption.caption1.fontSize,
            color: colors.text.tertiary,
            marginTop: 'auto',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 15V17M12 9V5M12 5V4M12 4H4V8H12V5Z" stroke={colors.text.tertiary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>1 Мб</span>
            <span style={{ margin: '0 4px' }}>•</span>
            <span>{text}</span>
          </div>
        )}
      </div>
    );
  }

  // Size L: квадратная с изображением и тегом
  function renderSizeL() {
    return (
      <div style={{ position: 'relative', height: '100%' }}>
        <div style={{
          width: '100%',
          height: '140px',
          borderRadius: '6px',
          backgroundColor: colors.gray[100],
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          marginBottom: spacing.sm,
        }}>
          {image ? (
            <img src={image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke={colors.gray[500]} strokeWidth="2" />
            </svg>
          )}
        </div>
        {text && (
          <div style={{
            padding: '4px 8px',
            borderRadius: '5px',
            backgroundColor: colors.gray[100],
            color: colors.primary.default,
            fontSize: typography.desktop.body.body100Long.fontSize,
            fontWeight: typography.desktop.body.body100Long.fontWeight,
            display: 'inline-block',
          }}>
            {text}
          </div>
        )}
      </div>
    );
  }

  // Size XL: большая с бейджем, заголовком и дополнительной информацией
  function renderSizeXL() {
    return (
      <div>
        {/* Badge */}
        {text && (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: spacing.xs,
            marginBottom: '28px',
          }}>
            {/* Icon */}
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '4px',
              backgroundColor: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 21.5L4.5 17L13 8.5L17.5 13L9 21.5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M15.5 7L19 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* Badge text */}
            <div style={{
              fontSize: typography.desktop.body.body100Long.fontSize,
              fontWeight: typography.desktop.body.body100Long.fontWeight,
              color: colors.text.primary,
            }}>{text}</div>
          </div>
        )}
        <div style={{
          fontSize: typography.desktop.text.textL.fontSize,
          fontWeight: typography.desktop.text.textL.fontWeight,
          lineHeight: String(parseFloat(typography.desktop.text.textL.fontSize) * typography.desktop.text.textL.lineHeight) + 'px',
          marginBottom: '15px',
          ...getTitleStyle(colors.text.primary),
        }}>{title}</div>
        <div style={{
          height: '1px',
          width: '221px',
          backgroundColor: colors.border.light,
          marginBottom: '10px',
        }} />
        {/* Additional Info */}
        {additionalInfo && additionalInfo.length > 0 && (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '8px',
            width: '221px',
          }}>
            {additionalInfo.map((info, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: typography.desktop.body.body100Long.fontSize,
                fontWeight: typography.desktop.body.body100Long.fontWeight,
                color: colors.text.secondary,
                lineHeight: String(parseFloat(typography.desktop.body.body100Long.fontSize) * typography.desktop.body.body100Long.lineHeight) + 'px',
              }}>
                {/* Location icon for first item, price icon for second */}
                {index === 0 ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 5.03 7.03 1 12 1C16.97 1 21 5.03 21 10Z" stroke={colors.text.secondary} strokeWidth="2"/>
                      <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke={colors.text.secondary} strokeWidth="2"/>
                    </svg>
                    <span>{info}</span>
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <rect x="1" y="4" width="22" height="16" rx="2" stroke={colors.text.secondary} strokeWidth="2"/>
                      <path d="M1 10H23" stroke={colors.text.secondary} strokeWidth="2"/>
                    </svg>
                    <span>{info}</span>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Size Profile
  function renderProfile() {
    return renderSizeM();
  }

  // Mini Avatar: аватар + текст
  function renderMiniAvatar() {
    return (
      <>
        <div style={{
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          backgroundColor: colors.gray[100],
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          overflow: 'hidden',
        }}>
          {image ? (
            <img src={image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              fontWeight: typography.desktop.caption.caption1.fontWeight,
              color: colors.text.secondary,
            }}>A</div>
          )}
        </div>
        <div style={{
          fontSize: typography.desktop.caption.caption1.fontSize,
          fontWeight: typography.desktop.caption.caption1.fontWeight,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          ...getTitleStyle(colors.text.primary),
        }}>{title}</div>
      </>
    );
  }
};

Card.displayName = 'Card';

export default Card;
