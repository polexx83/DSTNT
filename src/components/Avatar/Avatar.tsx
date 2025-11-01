/**
 * @fileoverview Avatar - компонент для отображения аватарок пользователей
 * @module @dstnt/components/Avatar
 */

import React, { useState, useEffect } from 'react';
import { AvatarProps, AvatarSize } from './Avatar.types';
import { colors, borders, typography, fontWeights } from '../../tokens';
import { Icon } from '../Icon';
import avatarSrc from './ava.png';

/**
 * Avatar компонент
 * 
 * @description Компонент для отображения аватарок пользователей с поддержкой 7 размеров (284, 48, 44, 36, 32, 24, 16).
 * Поддерживает изображения, инициалы и дефолтное изображение ava.png для всех размеров.
 * 
 * @example
 * ```tsx
 * // С изображением
 * <Avatar 
 *   src="/path/to/avatar.jpg"
 *   alt="User avatar"
 *   size={48}
 * />
 * 
 * // С инициалами (русские буквы)
 * <Avatar 
 *   initials="ИП"
 *   size={48}
 * />
 * 
 * // Дефолтное изображение (ava.png) будет использовано автоматически
 * <Avatar 
 *   size={48}
 * />
 * ```
 */
export const Avatar: React.FC<AvatarProps> = ({
  size = 48,
  src,
  alt = 'Avatar',
  initials,
  onClick,
  className,
  style,
  'aria-label': ariaLabel,
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [defaultImageError, setDefaultImageError] = useState(false);
  const [defaultImageLoaded, setDefaultImageLoaded] = useState(false);

  // Инициализация компонента (аналог конструктора)
  useEffect(() => {
    // Сброс состояний при монтировании компонента
    setImageError(false);
    setImageLoaded(false);
    setDefaultImageError(false);
    setDefaultImageLoaded(false);
  }, []);

  // Дефолтное изображение (ava.png) используется только если нет src и initials
  const shouldUseDefaultImage = !src && !initials;

  // Сбрасываем состояние загрузки при изменении источника
  useEffect(() => {
    if (src) {
      setImageLoaded(false);
      setImageError(false);
    }
    if (shouldUseDefaultImage) {
      setDefaultImageLoaded(false);
      setDefaultImageError(false);
    }
  }, [src, shouldUseDefaultImage]);

  // Получаем стили для размера
  const getSizeStyles = (): React.CSSProperties => {
    const sizeMap: Record<AvatarSize, { size: string; borderRadius: string; innerBorderRadius?: string }> = {
      284: {
        size: '284px',
        borderRadius: borders.radius.xl, // 30px
        innerBorderRadius: borders.radius.xxl, // 20px
      },
      48: {
        size: '48px',
        borderRadius: borders.radius.lg, // 24px (круглый)
      },
      44: {
        size: '44px',
        borderRadius: borders.radius.lg, // 24px (круглый)
      },
      36: {
        size: '36px',
        borderRadius: borders.radius.lg, // 24px (круглый)
      },
      32: {
        size: '32px',
        borderRadius: borders.radius.lg, // 24px (круглый)
      },
      24: {
        size: '24px',
        borderRadius: borders.radius.lg, // 24px (круглый)
      },
      16: {
        size: '16px',
        borderRadius: borders.radius.lg, // 24px (круглый)
      },
    };

    const sizeConfig = sizeMap[size];
    
    const baseStyle: React.CSSProperties = {
      width: sizeConfig.size,
      height: sizeConfig.size,
      borderRadius: sizeConfig.borderRadius,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gray[100],
      flexShrink: 0,
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    };

    return baseStyle;
  };

  // Стили для внутреннего элемента (Size=284)
  const getInnerStyles = (): React.CSSProperties => {
    if (size !== 284) {
      return {};
    }

    return {
      width: '272px',
      height: '272px',
      borderRadius: borders.radius.xxl, // 20px
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gray[100],
    };
  };

  // Стили для инициалов
  const getInitialsStyles = (): React.CSSProperties => {
    const fontSizeMap: Record<AvatarSize, string> = {
      284: '96px',
      48: '18px',
      44: '16px',
      36: '14px',
      32: '12px',
      24: '10px',
      16: '8px',
    };

    const fontWeightMap: Record<AvatarSize, number> = {
      284: fontWeights.semiBold,
      48: fontWeights.medium,
      44: fontWeights.medium,
      36: fontWeights.medium,
      32: fontWeights.medium,
      24: fontWeights.medium,
      16: fontWeights.medium,
    };

    return {
      fontSize: fontSizeMap[size],
      fontWeight: fontWeightMap[size],
      color: colors.text.primary,
      fontFamily: typography.fontFamily.base,
      lineHeight: '1',
      userSelect: 'none',
    };
  };

  // Обработчик ошибки загрузки изображения
  const handleImageError = () => {
    if (src) {
      // Если src не загрузился
      setImageError(true);
      setImageLoaded(false);
    } else if (shouldUseDefaultImage) {
      // Дефолтное изображение не загрузилось
      setDefaultImageError(true);
      setDefaultImageLoaded(false);
    }
  };

  // Обработчик успешной загрузки изображения
  const handleImageLoad = () => {
    if (src) {
      setImageLoaded(true);
      setImageError(false);
    } else if (shouldUseDefaultImage) {
      setDefaultImageLoaded(true);
      setDefaultImageError(false);
    }
  };

  // Обработчик ошибки загрузки дефолтного изображения
  const handleDefaultImageError = () => {
    setDefaultImageError(true);
    setDefaultImageLoaded(false);
  };

  // Обработчик успешной загрузки дефолтного изображения
  const handleDefaultImageLoad = () => {
    setDefaultImageLoaded(true);
    setDefaultImageError(false);
  };

  // Определяем что отображать
  // Приоритет: src изображение > инициалы > дефолтное изображение > иконка
  const hasValidSrc = src && imageLoaded && !imageError;
  const hasValidDefault = shouldUseDefaultImage && defaultImageLoaded && !defaultImageError;
  const shouldShowImage = hasValidSrc || hasValidDefault;
  const shouldShowInitials = !shouldShowImage && !hasValidDefault && initials;
  const shouldShowDefaultIcon = !shouldShowImage && !hasValidDefault && !shouldShowInitials;

  // Размер 284 имеет двухуровневую структуру
  if (size === 284) {
    return (
      <div
        className={className}
        style={getSizeStyles()}
        onClick={onClick}
        role={onClick ? 'button' : 'img'}
        aria-label={ariaLabel || alt}
        tabIndex={onClick ? 0 : undefined}
      >
        <div style={getInnerStyles()}>
          {src && (
            <img
              src={src}
              alt={alt}
              onError={handleImageError}
              onLoad={handleImageLoad}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: hasValidSrc ? 'block' : 'none',
              }}
            />
          )}
          {shouldUseDefaultImage && (
            <img
              src={avatarSrc}
              alt={alt}
              onError={handleDefaultImageError}
              onLoad={handleDefaultImageLoad}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: hasValidDefault ? 'block' : 'none',
              }}
            />
          )}
          {shouldShowInitials && (
            <div style={getInitialsStyles()}>
              {initials}
            </div>
          )}
          {shouldShowDefaultIcon && (
            <Icon
              name="User_02"
              size="M"
              strokeWidth="2px"
              color={colors.text.secondary}
            />
          )}
        </div>
      </div>
    );
  }

  // Размеры 16-48 (круглые)
  return (
    <div
      className={className}
      style={getSizeStyles()}
      onClick={onClick}
      role={onClick ? 'button' : 'img'}
      aria-label={ariaLabel || alt}
      tabIndex={onClick ? 0 : undefined}
    >
      {src && (
        <img
          src={src}
          alt={alt}
          onError={handleImageError}
          onLoad={handleImageLoad}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: hasValidSrc ? 'block' : 'none',
            borderRadius: 'inherit',
          }}
        />
      )}
      {shouldUseDefaultImage && (
        <img
          src={avatarSrc}
          alt={alt}
          onError={handleDefaultImageError}
          onLoad={handleDefaultImageLoad}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: hasValidDefault ? 'block' : 'none',
            borderRadius: 'inherit',
          }}
        />
      )}
      {shouldShowInitials && (
        <div style={getInitialsStyles()}>
          {initials}
        </div>
      )}
      {shouldShowDefaultIcon && (
        <Icon
          name="User_02"
          size="M"
          strokeWidth="2px"
          color={colors.text.secondary}
        />
      )}
    </div>
  );
};

Avatar.displayName = 'Avatar';

export default Avatar;


