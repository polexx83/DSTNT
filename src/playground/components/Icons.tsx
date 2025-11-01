/**
 * @fileoverview Icons page for DSTNT
 * @description Страница с иконками DSTNT Design System
 */

import React, { useState, useMemo } from 'react';
import { Icon } from '../../components/Icon';
import { colors, spacing, typography } from '../../tokens';
import { allIconsByCategory } from './allIcons';

/**
 * Компактная сетка иконок - мелкие иконки с маленькими карточками
 */
const CompactIconGrid: React.FC<{ 
  icons: Array<{ name: string; strokeWidth?: '1px' | '2px' }>, 
  title?: string,
  iconSize?: 'S' | 'M',
  defaultStrokeWidth?: '1px' | '2px'
}> = ({ icons, title, iconSize = 'S', defaultStrokeWidth = '1px' }) => (
  <div style={{ marginBottom: spacing.xl }}>
    {title && (
      <h4 style={{ 
        fontSize: typography.desktop.header.h6.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.sm, 
        color: colors.text.primary 
      }}>
        {title}
      </h4>
    )}
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', 
      gap: spacing.xs, 
      padding: spacing.sm,
      backgroundColor: colors.static.white,
      borderRadius: spacing.sm,
      border: `1px solid ${colors.border.light}`,
    }}>
      {icons.map(({ name, strokeWidth = '1px' }) => (
        <div 
          key={`${name}-${strokeWidth}`}
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            padding: spacing.xs,
            borderRadius: spacing.xs,
            backgroundColor: colors.static.white,
            border: `1px solid ${colors.border.light}`,
            transition: 'background-color 0.2s',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = colors.gray[50];
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = colors.static.white;
          }}
          title={name}
        >
          <div style={{ marginBottom: spacing.xs }}>
            <Icon name={name as any} size={iconSize} strokeWidth={strokeWidth || defaultStrokeWidth} />
          </div>
          <span style={{ 
            fontSize: '10px', 
            color: colors.text.secondary, 
            textAlign: 'center',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            width: '100%',
            maxWidth: '70px',
          }}>
            {name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const Icons: React.FC = () => {
  // Состояние поиска
  const [searchQuery, setSearchQuery] = useState('');
  // Состояние размера иконок
  const [iconSize, setIconSize] = useState<'S' | 'M'>('S');
  // Состояние толщины линии
  const [strokeWidth, setStrokeWidth] = useState<'1px' | '2px'>('1px');

  // Функция фильтрации иконок по поисковому запросу и толщине
  const filterIcons = (
    icons: Array<{ name: string; strokeWidth?: '1px' | '2px' }>,
    query: string,
    strokeWidthFilter: '1px' | '2px'
  ) => {
    let filtered = icons;
    
    // Фильтруем по толщине
    filtered = filtered.filter(icon => {
      const iconStrokeWidth = icon.strokeWidth || '1px';
      // Если выбрана 1px, показываем только иконки с 1px
      // Если выбрана 2px, показываем иконки с 2px (или те, которые доступны только в 2px)
      return iconStrokeWidth === strokeWidthFilter;
    });
    
    // Фильтруем по поисковому запросу
    if (query.trim()) {
      const lowerQuery = query.toLowerCase().trim();
      filtered = filtered.filter(icon => 
        icon.name.toLowerCase().includes(lowerQuery)
      );
    }
    
    return filtered;
  };

  // Получаем все иконки по категориям из allIconsByCategory
  // Arrow - показываем только 1px (все уникальные уже включены в all)
  const arrowIconsBase = allIconsByCategory.Arrow.all.map(name => ({ 
    name, 
    strokeWidth: '1px' as const 
  }));

  // Edit - показываем только уникальные
  const editIconsBase = allIconsByCategory.Edit.all.map(name => ({ 
    name, 
    strokeWidth: (allIconsByCategory.Edit['2px'].includes(name) ? '2px' : '1px') as '1px' | '2px'
  }));

  // Interface - показываем уникальные
  const interfaceIconsBase = allIconsByCategory.Interface.all.map(name => ({ 
    name, 
    strokeWidth: (allIconsByCategory.Interface['2px'].includes(name) ? '2px' : '1px') as '1px' | '2px'
  }));

  // Live - показываем уникальные
  const liveIconsBase = allIconsByCategory.Live.all.map(name => ({ 
    name, 
    strokeWidth: (allIconsByCategory.Live['2px'].includes(name) ? '2px' : '1px') as '1px' | '2px'
  }));

  // User - показываем уникальные
  const userIconsBase = allIconsByCategory.User.all.map(name => ({ 
    name, 
    strokeWidth: (allIconsByCategory.User['2px'].includes(name) ? '2px' : '1px') as '1px' | '2px'
  }));

  // Warning - показываем уникальные
  const warningIconsBase = allIconsByCategory.Warning.all.map(name => ({ 
    name, 
    strokeWidth: (allIconsByCategory.Warning['2px'].includes(name) ? '2px' : '1px') as '1px' | '2px'
  }));

  // Calendar (2px only)
  const calendarIconsBase = allIconsByCategory.Calendar.all.map(name => ({ 
    name, 
    strokeWidth: '2px' as const 
  }));

  // Communication (2px only)
  const communicationIconsBase = allIconsByCategory.Communication.all.map(name => ({ 
    name, 
    strokeWidth: '2px' as const 
  }));

  // File (2px only)
  const fileIconsBase = allIconsByCategory.File.all.map(name => ({ 
    name, 
    strokeWidth: '2px' as const 
  }));

  // Media (2px only)
  const mediaIconsBase = allIconsByCategory.Media.all.map(name => ({ 
    name, 
    strokeWidth: '2px' as const 
  }));

  // Menu (2px only)
  const menuIconsBase = allIconsByCategory.Menu.all.map(name => ({ 
    name, 
    strokeWidth: '2px' as const 
  }));

  // Navigation (2px only)
  const navigationIconsBase = allIconsByCategory.Navigation.all.map(name => ({ 
    name, 
    strokeWidth: '2px' as const 
  }));

  // System (2px only)
  const systemIconsBase = allIconsByCategory.System.all.map(name => ({ 
    name, 
    strokeWidth: '2px' as const 
  }));

  // Toolbar (2px only)
  const toolbarIconsBase = allIconsByCategory.Toolbar.all.map(name => ({ 
    name, 
    strokeWidth: '2px' as const 
  }));

  // Фильтруем иконки по поисковому запросу и толщине
  const arrowIcons = useMemo(() => filterIcons(arrowIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const editIcons = useMemo(() => filterIcons(editIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const interfaceIcons = useMemo(() => filterIcons(interfaceIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const liveIcons = useMemo(() => filterIcons(liveIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const userIcons = useMemo(() => filterIcons(userIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const warningIcons = useMemo(() => filterIcons(warningIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const calendarIcons = useMemo(() => filterIcons(calendarIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const communicationIcons = useMemo(() => filterIcons(communicationIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const fileIcons = useMemo(() => filterIcons(fileIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const mediaIcons = useMemo(() => filterIcons(mediaIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const menuIcons = useMemo(() => filterIcons(menuIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const navigationIcons = useMemo(() => filterIcons(navigationIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const systemIcons = useMemo(() => filterIcons(systemIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);
  const toolbarIcons = useMemo(() => filterIcons(toolbarIconsBase, searchQuery, strokeWidth), [searchQuery, strokeWidth]);

  // Подсчитываем общее количество отфильтрованных иконок
  const filteredIconsCount = useMemo(() => {
    return arrowIcons.length + editIcons.length + interfaceIcons.length + liveIcons.length + 
           userIcons.length + warningIcons.length + calendarIcons.length + communicationIcons.length + 
           fileIcons.length + mediaIcons.length + menuIcons.length + navigationIcons.length + 
           systemIcons.length + toolbarIcons.length;
  }, [arrowIcons, editIcons, interfaceIcons, liveIcons, userIcons, warningIcons, 
      calendarIcons, communicationIcons, fileIcons, mediaIcons, menuIcons, navigationIcons, systemIcons, toolbarIcons]);

  // Подсчитываем общее количество
  const totalIcons = Object.values(allIconsByCategory).reduce((sum, cat) => sum + cat.all.length, 0);

  return (
    <div style={{ maxWidth: '1400px' }}>
      {/* Заголовок */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{ 
          fontSize: typography.desktop.header.h2.fontSize, 
          fontWeight: 700, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Icons
        </h2>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          color: colors.text.secondary, 
          marginBottom: spacing.lg 
        }}>
          Библиотека иконок DSTNT Design System. Поддерживает {totalIcons} уникальных иконок в двух вариантах толщины (1px, 2px), двух размерах (16px, 24px) и с кастомными цветами через токены.
        </p>
        <a 
          href="https://www.figma.com/design/dXjrLWZXtCBZr9jnqJkOGq/-TNT--Icon-pack" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ 
            fontSize: typography.desktop.body.body100Short.fontSize, 
            color: colors.primary.default, 
            textDecoration: 'none', 
            padding: `${spacing.xs} ${spacing.sm}`, 
            borderRadius: spacing.xs, 
            backgroundColor: colors.info.light 
          }}
        >
          View in Figma
        </a>
      </section>

      {/* Поиск по иконкам */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{
          position: 'relative',
          maxWidth: '600px',
          marginBottom: spacing.lg,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: spacing.sm,
            padding: `${spacing.sm} ${spacing.md}`,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
            boxShadow: searchQuery ? `0 0 0 2px ${colors.info.light}` : 'none',
            transition: 'box-shadow 0.2s',
          }}>
            <Icon 
              name="Magnifying" 
              size="M" 
              color={colors.text.secondary}
              strokeWidth="2px"
            />
            <input
              type="text"
              placeholder="Поиск по иконкам..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: typography.desktop.body.body200Short.fontSize,
                color: colors.text.primary,
                backgroundColor: 'transparent',
                padding: 0,
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  padding: spacing.xs,
                  borderRadius: spacing.xs,
                  color: colors.text.secondary,
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.gray[100];
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                title="Очистить поиск"
              >
                <Icon 
                  name="Close_Circle" 
                  size="M" 
                  color={colors.text.secondary}
                />
              </button>
            )}
          </div>
          {searchQuery && (
            <div style={{
              marginTop: spacing.sm,
              fontSize: typography.desktop.body.body100Short.fontSize,
              color: colors.text.secondary,
            }}>
              Найдено иконок: <strong>{filteredIconsCount}</strong>
            </div>
          )}
        </div>

        {/* Переключатели размера и толщины */}
        <div style={{
          display: 'flex',
          gap: spacing.lg,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          {/* Переключатель размера */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: spacing.sm,
          }}>
            <span style={{
              fontSize: typography.desktop.body.body200Short.fontSize,
              color: colors.text.secondary,
              fontWeight: 500,
            }}>
              Размер:
            </span>
            <div style={{
              display: 'flex',
              gap: spacing.xs,
              backgroundColor: colors.gray[100],
              borderRadius: spacing.xs,
              padding: spacing.xs,
            }}>
              {(['S', 'M'] as const).map(size => (
                <button
                  key={size}
                  onClick={() => setIconSize(size)}
                  style={{
                    padding: `${spacing.xs} ${spacing.sm}`,
                    border: 'none',
                    borderRadius: spacing.xs,
                    backgroundColor: iconSize === size ? colors.primary.default : 'transparent',
                    color: iconSize === size ? colors.static.white : colors.text.primary,
                    fontSize: typography.desktop.body.body200Short.fontSize,
                    fontWeight: iconSize === size ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (iconSize !== size) {
                      e.currentTarget.style.backgroundColor = colors.gray[200];
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (iconSize !== size) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  {size === 'S' ? '16px' : '24px'}
                </button>
              ))}
            </div>
          </div>

          {/* Переключатель толщины */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: spacing.sm,
          }}>
            <span style={{
              fontSize: typography.desktop.body.body200Short.fontSize,
              color: colors.text.secondary,
              fontWeight: 500,
            }}>
              Толщина:
            </span>
            <div style={{
              display: 'flex',
              gap: spacing.xs,
              backgroundColor: colors.gray[100],
              borderRadius: spacing.xs,
              padding: spacing.xs,
            }}>
              {(['1px', '2px'] as const).map(width => (
                <button
                  key={width}
                  onClick={() => setStrokeWidth(width)}
                  style={{
                    padding: `${spacing.xs} ${spacing.sm}`,
                    border: 'none',
                    borderRadius: spacing.xs,
                    backgroundColor: strokeWidth === width ? colors.primary.default : 'transparent',
                    color: strokeWidth === width ? colors.static.white : colors.text.primary,
                    fontSize: typography.desktop.body.body200Short.fontSize,
                    fontWeight: strokeWidth === width ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (strokeWidth !== width) {
                      e.currentTarget.style.backgroundColor = colors.gray[200];
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (strokeWidth !== width) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  {width}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Примеры: Размеры, Толщина, Цвета */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Примеры использования
        </h3>
        
        {/* Все размеры */}
        <div style={{ marginBottom: spacing.lg }}>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.sm, 
            color: colors.text.primary 
          }}>
            Размеры (16px и 24px)
          </h4>
          <div style={{
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.lg, alignItems: 'center' }}>
              {(['S', 'M'] as const).map(size => (
                <div key={size} style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
                  <Icon name="Add_Plus" size={size} />
                  <span style={{ 
                    fontSize: typography.desktop.caption.caption1.fontSize, 
                    color: colors.text.secondary 
                  }}>
                    {size === 'S' ? '16px' : '24px'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Толщина линии */}
        <div style={{ marginBottom: spacing.lg }}>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.sm, 
            color: colors.text.primary 
          }}>
            Толщина линии (1px и 2px)
          </h4>
          <div style={{
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.lg, alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
                <Icon name="Add_Plus" strokeWidth="1px" size="M" />
                <span style={{ 
                  fontSize: typography.desktop.caption.caption1.fontSize, 
                  color: colors.text.secondary 
                }}>
                  1px
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
                <Icon name="Add_Plus" strokeWidth="2px" size="M" />
                <span style={{ 
                  fontSize: typography.desktop.caption.caption1.fontSize, 
                  color: colors.text.secondary 
                }}>
                  2px
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Цвета через токены */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.sm, 
            color: colors.text.primary 
          }}>
            Цвета через токены
          </h4>
          <div style={{
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.lg, alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
                <Icon name="Add_Plus" size="M" color={colors.text.primary} />
                <span style={{ 
                  fontSize: typography.desktop.caption.caption1.fontSize, 
                  color: colors.text.secondary 
                }}>
                  Primary
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
                <Icon name="List_Check" size="M" color={colors.primary.default} />
                <span style={{ 
                  fontSize: typography.desktop.caption.caption1.fontSize, 
                  color: colors.text.secondary 
                }}>
                  Blue
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
                <Icon name="Shield_Check" size="M" color={colors.success.default} />
                <span style={{ 
                  fontSize: typography.desktop.caption.caption1.fontSize, 
                  color: colors.text.secondary 
                }}>
                  Success
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
                <Icon name="Warning" size="M" color={colors.warning.default} />
                <span style={{ 
                  fontSize: typography.desktop.caption.caption1.fontSize, 
                  color: colors.text.secondary 
                }}>
                  Warning
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Все иконки по категориям - компактно */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          {searchQuery ? 'Результаты поиска' : 'Все иконки по категориям'} (размер {iconSize === 'S' ? '16px' : '24px'}, толщина {strokeWidth})
        </h3>
        
        {arrowIcons.length > 0 && (
          <CompactIconGrid 
            icons={arrowIcons}
            title={`Arrow (${arrowIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {editIcons.length > 0 && (
          <CompactIconGrid 
            icons={editIcons}
            title={`Edit (${editIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {interfaceIcons.length > 0 && (
          <CompactIconGrid 
            icons={interfaceIcons}
            title={`Interface (${interfaceIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {liveIcons.length > 0 && (
          <CompactIconGrid 
            icons={liveIcons}
            title={`Live (${liveIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {userIcons.length > 0 && (
          <CompactIconGrid 
            icons={userIcons}
            title={`User (${userIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {warningIcons.length > 0 && (
          <CompactIconGrid 
            icons={warningIcons}
            title={`Warning (${warningIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {calendarIcons.length > 0 && (
          <CompactIconGrid 
            icons={calendarIcons}
            title={`Calendar (${calendarIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {communicationIcons.length > 0 && (
          <CompactIconGrid 
            icons={communicationIcons}
            title={`Communication (${communicationIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {fileIcons.length > 0 && (
          <CompactIconGrid 
            icons={fileIcons}
            title={`File (${fileIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {mediaIcons.length > 0 && (
          <CompactIconGrid 
            icons={mediaIcons}
            title={`Media (${mediaIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {menuIcons.length > 0 && (
          <CompactIconGrid 
            icons={menuIcons}
            title={`Menu (${menuIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {navigationIcons.length > 0 && (
          <CompactIconGrid 
            icons={navigationIcons}
            title={`Navigation (${navigationIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {systemIcons.length > 0 && (
          <CompactIconGrid 
            icons={systemIcons}
            title={`System (${systemIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {toolbarIcons.length > 0 && (
          <CompactIconGrid 
            icons={toolbarIcons}
            title={`Toolbar (${toolbarIcons.length} иконок)`}
            iconSize={iconSize}
            defaultStrokeWidth={strokeWidth}
          />
        )}

        {searchQuery && filteredIconsCount === 0 && (
          <div style={{
            padding: spacing.xxxl,
            textAlign: 'center',
            color: colors.text.secondary,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            <p style={{
              fontSize: typography.desktop.body.body200Long.fontSize,
              marginBottom: spacing.sm,
            }}>
              Иконки по запросу "<strong>{searchQuery}</strong>" не найдены
            </p>
            <p style={{
              fontSize: typography.desktop.body.body100Short.fontSize,
              color: colors.text.secondary,
            }}>
              Попробуйте изменить поисковый запрос
            </p>
          </div>
        )}
      </section>

      {/* Информация */}
      <section style={{ 
        marginTop: spacing.xxxl, 
        padding: spacing.xl, 
        backgroundColor: colors.info.light, 
        borderRadius: spacing.sm, 
        border: `1px solid ${colors.primary.default}` 
      }}>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          color: colors.text.secondary, 
          lineHeight: typography.desktop.body.body200Long.lineHeight,
          marginBottom: spacing.md,
        }}>
          <strong>Всего доступно:</strong> {totalIcons} уникальных иконок из 14 категорий. Все иконки поддерживают размеры (16px, 24px), толщину линии (1px, 2px) и кастомные цвета через токены из <code>src/tokens/colors.ts</code>.
        </p>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          color: colors.text.secondary, 
          lineHeight: typography.desktop.body.body200Long.lineHeight 
        }}>
          Используйте переключатели выше для выбора размера (16px или 24px) и толщины линии (1px или 2px). Наведите курсор на иконку, чтобы увидеть её название.
        </p>
      </section>
    </div>
  );
};
