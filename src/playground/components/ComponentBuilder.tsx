/**
 * @fileoverview Component Builder
 * @description Интерактивный конструктор для настройки параметров компонента
 */

import React, { useState } from 'react';
import { colors, spacing, typography } from '../../tokens';
import { Button } from '../../components/Button';
import { Accordion } from '../../components/Accordion';
import { Chips } from '../../components/Chips';
import { ChipsDropdownItem } from '../../components/Chips/Chips.types';
import { ButtonIconOnly } from '../../components/ButtonIconOnly';
import { Icon } from '../../components/Icon';
import { IconName } from '../../components/Icon/Icon.types';
import { allIconsByCategory } from './allIcons';

interface ComponentBuilderProps {
  componentId: string;
}

export const ComponentBuilder: React.FC<ComponentBuilderProps> = ({ componentId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCodeOpen, setIsCodeOpen] = useState(false);

  if (componentId === 'button') {
    return <ButtonBuilder isOpen={isOpen} isCodeOpen={isCodeOpen} onToggleOpen={() => setIsOpen(!isOpen)} onToggleCode={() => setIsCodeOpen(!isCodeOpen)} />;
  }

  return null;
};

export const ComponentBuilderWithoutCollapse: React.FC<ComponentBuilderProps> = ({ componentId }) => {
  const [isCodeOpen, setIsCodeOpen] = useState(false);

  if (componentId === 'button') {
    return <ButtonBuilderWithoutCollapse isCodeOpen={isCodeOpen} onToggleCode={() => setIsCodeOpen(!isCodeOpen)} />;
  }

  if (componentId === 'accordion') {
    return <AccordionBuilderWithoutCollapse isCodeOpen={isCodeOpen} onToggleCode={() => setIsCodeOpen(!isCodeOpen)} />;
  }

  if (componentId === 'chips') {
    return <ChipsBuilderWithoutCollapse isCodeOpen={isCodeOpen} onToggleCode={() => setIsCodeOpen(!isCodeOpen)} />;
  }

  if (componentId === 'buttonicononly') {
    return <ButtonIconOnlyBuilderWithoutCollapse isCodeOpen={isCodeOpen} onToggleCode={() => setIsCodeOpen(!isCodeOpen)} />;
  }

  return null;
};

interface ButtonBuilderProps {
  isOpen: boolean;
  isCodeOpen: boolean;
  onToggleOpen: () => void;
  onToggleCode: () => void;
}

const ButtonBuilder: React.FC<ButtonBuilderProps> = ({ isOpen, isCodeOpen, onToggleOpen, onToggleCode }) => {
  const [type, setType] = useState<'Primary' | 'Secondary' | 'Ghost' | 'Text'>('Primary');
  const [size, setSize] = useState<'S' | 'M' | 'L'>('M');
  const [disabled, setDisabled] = useState(false);
  const [hasLeftIcon, setHasLeftIcon] = useState(false);
  const [hasRightIcon, setHasRightIcon] = useState(false);
  const [buttonText, setButtonText] = useState('Button Text');

  const leftIcon = hasLeftIcon ? <span style={{ fontSize: '20px' }}>→</span> : undefined;
  const rightIcon = hasRightIcon ? <span style={{ fontSize: '20px' }}>←</span> : undefined;

  const generateCode = () => {
    const props: string[] = [];
    if (type !== 'Primary') props.push(`type="${type}"`);
    if (size !== 'M') props.push(`size="${size}"`);
    if (disabled) props.push('disabled');
    if (hasLeftIcon) props.push('leftIcon={<Icon />}');
    if (hasRightIcon) props.push('rightIcon={<Icon />}');
    
    return `<Button${props.length > 0 ? ' ' + props.join(' ') : ''}>
  ${buttonText}
</Button>`;
  };

  return (
    <div style={{ marginBottom: spacing.lg }}>
      <button
        onClick={onToggleOpen}
        style={{
          width: '100%',
          padding: spacing.md,
          backgroundColor: colors.gray[50],
          border: `1px solid ${colors.border.light}`,
          borderRadius: spacing.sm,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: typography.desktop.body.body100Short.fontSize,
          color: colors.text.primary,
          fontWeight: 500,
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = colors.gray[100];
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = colors.gray[50];
        }}
      >
        <span>Конструктор компонента</span>
        <span style={{
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.2s',
        }}>▼</span>
      </button>

      {isOpen && (
        <div style={{
          marginTop: spacing.sm,
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: spacing.xl,
        }}>
          {/* Левая колонка - компонент */}
          <div style={{
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px dashed ${colors.border.light}`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '200px',
          }}>
            <Button
              type={type}
              size={size}
              disabled={disabled}
              leftIcon={leftIcon}
              rightIcon={rightIcon}
            >
              {buttonText}
            </Button>
          </div>

          {/* Правая колонка - настройки */}
          <div style={{
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            {/* Тип */}
            <div style={{ marginBottom: spacing.sm }}>
              <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                Тип
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                style={{
                  width: '100%',
                  padding: spacing.sm,
                  borderRadius: spacing.xs,
                  border: `1px solid ${colors.border.light}`,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  backgroundColor: colors.static.white,
                  color: colors.text.primary,
                }}
              >
                <option value="Primary">Primary</option>
                <option value="Secondary">Secondary</option>
                <option value="Ghost">Ghost</option>
                <option value="Text">Text</option>
              </select>
            </div>

            {/* Размер */}
            <div style={{ marginBottom: spacing.sm }}>
              <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                Размер
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as any)}
                style={{
                  width: '100%',
                  padding: spacing.sm,
                  borderRadius: spacing.xs,
                  border: `1px solid ${colors.border.light}`,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  backgroundColor: colors.static.white,
                  color: colors.text.primary,
                }}
              >
                <option value="S">S (Small)</option>
                <option value="M">M (Medium)</option>
                <option value="L">L (Large)</option>
              </select>
            </div>

            {/* Текст */}
            <div style={{ marginBottom: spacing.sm }}>
              <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                Текст
              </label>
              <input
                type="text"
                value={buttonText}
                onChange={(e) => setButtonText(e.target.value)}
                style={{
                  width: '100%',
                  padding: spacing.sm,
                  borderRadius: spacing.xs,
                  border: `1px solid ${colors.border.light}`,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  backgroundColor: colors.static.white,
                  color: colors.text.primary,
                }}
              />
            </div>

            {/* Disabled */}
            <div style={{ marginBottom: spacing.sm }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={disabled}
                  onChange={(e) => setDisabled(e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <span style={{ color: colors.text.primary }}>Disabled</span>
              </label>
            </div>

            {/* Иконки */}
            <div style={{ marginBottom: spacing.lg }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={hasLeftIcon}
                  onChange={(e) => setHasLeftIcon(e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <span style={{ color: colors.text.primary }}>Левая иконка</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={hasRightIcon}
                  onChange={(e) => setHasRightIcon(e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <span style={{ color: colors.text.primary }}>Правая иконка</span>
              </label>
            </div>

            {/* Код */}
            <div>
              <button
                onClick={onToggleCode}
                style={{
                  width: '100%',
                  padding: spacing.md,
                  backgroundColor: colors.gray[50],
                  border: `1px solid ${colors.border.light}`,
                  borderRadius: spacing.sm,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  color: colors.text.primary,
                  fontWeight: 500,
                  transition: 'all 0.2s',
                  marginBottom: spacing.sm,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.gray[100];
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = colors.gray[50];
                }}
              >
                <span>Показать код</span>
                <span style={{
                  transform: isCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s',
                }}>▼</span>
              </button>

              {isCodeOpen && (
                <div style={{
                  padding: spacing.lg,
                  backgroundColor: colors.dark.pagePrimary,
                  borderRadius: spacing.sm,
                  border: `1px solid ${colors.border.light}`,
                  overflowX: 'auto',
                }}>
                  <pre style={{
                    margin: 0,
                    color: colors.text.inverse,
                    fontSize: typography.desktop.body.body100Short.fontSize,
                    lineHeight: '1.5',
                    fontFamily: 'Monaco, "Courier New", monospace',
                    whiteSpace: 'pre-wrap',
                    wordWrap: 'break-word',
                  }}>
                    <code>{generateCode()}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface ButtonBuilderWithoutCollapseProps {
  isCodeOpen: boolean;
  onToggleCode: () => void;
}

const ButtonBuilderWithoutCollapse: React.FC<ButtonBuilderWithoutCollapseProps> = ({ isCodeOpen, onToggleCode }) => {
  const [type, setType] = useState<'Primary' | 'Secondary' | 'Ghost' | 'Text'>('Primary');
  const [size, setSize] = useState<'S' | 'M' | 'L'>('M');
  const [disabled, setDisabled] = useState(false);
  const [hasLeftIcon, setHasLeftIcon] = useState(false);
  const [hasRightIcon, setHasRightIcon] = useState(false);
  const [leftIconName, setLeftIconName] = useState<IconName>('Arrow_Right_MD');
  const [rightIconName, setRightIconName] = useState<IconName>('Arrow_Left_MD');
  const [leftIconStrokeWidth, setLeftIconStrokeWidth] = useState<'1px' | '2px'>('2px');
  const [rightIconStrokeWidth, setRightIconStrokeWidth] = useState<'1px' | '2px'>('2px');
  const [leftIconSearch, setLeftIconSearch] = useState('');
  const [rightIconSearch, setRightIconSearch] = useState('');
  const [buttonText, setButtonText] = useState('Button Text');

  // Получаем все доступные иконки
  const getAllIcons = (): IconName[] => {
    const allIcons: IconName[] = [];
    Object.values(allIconsByCategory).forEach(category => {
      category.all.forEach(icon => {
        if (!allIcons.includes(icon as IconName)) {
          allIcons.push(icon as IconName);
        }
      });
    });
    return allIcons.sort();
  };

  const allAvailableIcons = getAllIcons();

  // Фильтруем иконки по поисковому запросу
  const filterIcons = (icons: IconName[], query: string): IconName[] => {
    if (!query.trim()) return icons;
    const lowerQuery = query.toLowerCase().trim();
    return icons.filter(icon => icon.toLowerCase().includes(lowerQuery));
  };

  const filteredLeftIcons = filterIcons(allAvailableIcons, leftIconSearch);
  const filteredRightIcons = filterIcons(allAvailableIcons, rightIconSearch);

  // Определяем размер иконки на основе размера кнопки
  const getIconSize = (): 'S' | 'M' => {
    if (size === 'S') return 'S';
    return 'M'; // Для M и L используем M размер иконки
  };

  // Иконки автоматически наследуют цвет текста кнопки через currentColor
  // (Icon компонент использует currentColor по умолчанию)
  const leftIcon = hasLeftIcon ? (
    <Icon 
      name={leftIconName} 
      size={getIconSize()} 
      strokeWidth={leftIconStrokeWidth}
    />
  ) : undefined;
  const rightIcon = hasRightIcon ? (
    <Icon 
      name={rightIconName} 
      size={getIconSize()} 
      strokeWidth={rightIconStrokeWidth}
    />
  ) : undefined;

  const generateCode = () => {
    const props: string[] = [];
    if (type !== 'Primary') props.push(`type="${type}"`);
    if (size !== 'M') props.push(`size="${size}"`);
    if (disabled) props.push('disabled');
    
    const leftIconCode = hasLeftIcon ? `<Icon name="${leftIconName}" size="${getIconSize()}" strokeWidth="${leftIconStrokeWidth}" />` : '';
    const rightIconCode = hasRightIcon ? `<Icon name="${rightIconName}" size="${getIconSize()}" strokeWidth="${rightIconStrokeWidth}" />` : '';
    
    if (hasLeftIcon) props.push(`leftIcon={${leftIconCode}}`);
    if (hasRightIcon) props.push(`rightIcon={${rightIconCode}}`);
    
    return `<Button${props.length > 0 ? ' ' + props.join(' ') : ''}>
  ${buttonText}
</Button>`;
  };

  return (
    <div>
      <h3 style={{
        fontSize: typography.desktop.header.h6.fontSize,
        fontWeight: 600,
        color: colors.text.primary,
        marginBottom: spacing.lg,
      }}>
        Конструктор
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: spacing.xl,
      }}>
        {/* Левая колонка - компонент */}
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.gray[50],
          borderRadius: spacing.sm,
          border: `1px dashed ${colors.border.light}`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '200px',
        }}>
          <Button
            type={type}
            size={size}
            disabled={disabled}
            leftIcon={leftIcon}
            rightIcon={rightIcon}
          >
            {buttonText}
          </Button>
        </div>

        {/* Правая колонка - настройки */}
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
          maxHeight: '80vh',
          overflowY: 'auto',
        }}>
          {/* Тип */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Тип
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="Primary">Primary</option>
              <option value="Secondary">Secondary</option>
              <option value="Ghost">Ghost</option>
              <option value="Text">Text</option>
            </select>
          </div>

          {/* Размер */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Размер
            </label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value as any)}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="S">S (Small)</option>
              <option value="M">M (Medium)</option>
              <option value="L">L (Large)</option>
            </select>
          </div>

          {/* Текст */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Текст
            </label>
            <input
              type="text"
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            />
          </div>

          {/* Disabled */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <span style={{ color: colors.text.primary }}>Disabled</span>
            </label>
          </div>

          {/* Левая иконка */}
          <div style={{ marginBottom: spacing.md }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, cursor: 'pointer', marginBottom: spacing.xs }}>
              <input
                type="checkbox"
                checked={hasLeftIcon}
                onChange={(e) => setHasLeftIcon(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <span style={{ color: colors.text.primary, fontWeight: 500 }}>Левая иконка</span>
            </label>
            {hasLeftIcon && (
              <>
                <div style={{ marginBottom: spacing.xs }}>
                  <input
                    type="text"
                    placeholder="Поиск иконки..."
                    value={leftIconSearch}
                    onChange={(e) => setLeftIconSearch(e.target.value)}
                    style={{
                      width: '100%',
                      padding: spacing.sm,
                      borderRadius: spacing.xs,
                      border: `1px solid ${colors.border.light}`,
                      fontSize: typography.desktop.body.body100Short.fontSize,
                      backgroundColor: colors.static.white,
                      color: colors.text.primary,
                    }}
                  />
                </div>
                <select
                  value={leftIconName}
                  onChange={(e) => setLeftIconName(e.target.value as IconName)}
                  style={{
                    width: '100%',
                    padding: spacing.sm,
                    borderRadius: spacing.xs,
                    border: `1px solid ${colors.border.light}`,
                    fontSize: typography.desktop.body.body100Short.fontSize,
                    backgroundColor: colors.static.white,
                    color: colors.text.primary,
                    maxHeight: '150px',
                    overflowY: 'auto',
                  }}
                  size={Math.min(filteredLeftIcons.length, 5)}
                >
                  {filteredLeftIcons.map(icon => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
                <div style={{ marginTop: spacing.xs }}>
                  <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                    Толщина линии
                  </label>
                  <select
                    value={leftIconStrokeWidth}
                    onChange={(e) => setLeftIconStrokeWidth(e.target.value as '1px' | '2px')}
                    style={{
                      width: '100%',
                      padding: spacing.sm,
                      borderRadius: spacing.xs,
                      border: `1px solid ${colors.border.light}`,
                      fontSize: typography.desktop.body.body100Short.fontSize,
                      backgroundColor: colors.static.white,
                      color: colors.text.primary,
                    }}
                  >
                    <option value="1px">1px</option>
                    <option value="2px">2px</option>
                  </select>
                </div>
              </>
            )}
          </div>

          {/* Правая иконка */}
          <div style={{ marginBottom: spacing.lg }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, cursor: 'pointer', marginBottom: spacing.xs }}>
              <input
                type="checkbox"
                checked={hasRightIcon}
                onChange={(e) => setHasRightIcon(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <span style={{ color: colors.text.primary, fontWeight: 500 }}>Правая иконка</span>
            </label>
            {hasRightIcon && (
              <>
                <div style={{ marginBottom: spacing.xs }}>
                  <input
                    type="text"
                    placeholder="Поиск иконки..."
                    value={rightIconSearch}
                    onChange={(e) => setRightIconSearch(e.target.value)}
                    style={{
                      width: '100%',
                      padding: spacing.sm,
                      borderRadius: spacing.xs,
                      border: `1px solid ${colors.border.light}`,
                      fontSize: typography.desktop.body.body100Short.fontSize,
                      backgroundColor: colors.static.white,
                      color: colors.text.primary,
                    }}
                  />
                </div>
                <select
                  value={rightIconName}
                  onChange={(e) => setRightIconName(e.target.value as IconName)}
                  style={{
                    width: '100%',
                    padding: spacing.sm,
                    borderRadius: spacing.xs,
                    border: `1px solid ${colors.border.light}`,
                    fontSize: typography.desktop.body.body100Short.fontSize,
                    backgroundColor: colors.static.white,
                    color: colors.text.primary,
                    maxHeight: '150px',
                    overflowY: 'auto',
                  }}
                  size={Math.min(filteredRightIcons.length, 5)}
                >
                  {filteredRightIcons.map(icon => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
                <div style={{ marginTop: spacing.xs }}>
                  <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                    Толщина линии
                  </label>
                  <select
                    value={rightIconStrokeWidth}
                    onChange={(e) => setRightIconStrokeWidth(e.target.value as '1px' | '2px')}
                    style={{
                      width: '100%',
                      padding: spacing.sm,
                      borderRadius: spacing.xs,
                      border: `1px solid ${colors.border.light}`,
                      fontSize: typography.desktop.body.body100Short.fontSize,
                      backgroundColor: colors.static.white,
                      color: colors.text.primary,
                    }}
                  >
                    <option value="1px">1px</option>
                    <option value="2px">2px</option>
                  </select>
                </div>
              </>
            )}
          </div>

          {/* Код */}
          <div>
            <button
              onClick={onToggleCode}
              style={{
                width: '100%',
                padding: spacing.md,
                backgroundColor: colors.gray[50],
                border: `1px solid ${colors.border.light}`,
                borderRadius: spacing.sm,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: typography.desktop.body.body100Short.fontSize,
                color: colors.text.primary,
                fontWeight: 500,
                transition: 'all 0.2s',
                marginBottom: spacing.sm,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.gray[100];
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.gray[50];
              }}
            >
              <span>Показать код</span>
              <span style={{
                transform: isCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
              }}>▼</span>
            </button>

            {isCodeOpen && (
              <div style={{
                padding: spacing.lg,
                backgroundColor: colors.dark.pagePrimary,
                borderRadius: spacing.sm,
                border: `1px solid ${colors.border.light}`,
                overflowX: 'auto',
              }}>
                <pre style={{
                  margin: 0,
                  color: colors.text.inverse,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  lineHeight: '1.5',
                  fontFamily: 'Monaco, "Courier New", monospace',
                  whiteSpace: 'pre-wrap',
                  wordWrap: 'break-word',
                }}>
                  <code>{generateCode()}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface AccordionBuilderWithoutCollapseProps {
  isCodeOpen: boolean;
  onToggleCode: () => void;
}

const AccordionBuilderWithoutCollapse: React.FC<AccordionBuilderWithoutCollapseProps> = ({ isCodeOpen, onToggleCode }) => {
  const [size, setSize] = useState<'S' | 'L'>('S');
  const [title, setTitle] = useState('Item Name');
  const [description, setDescription] = useState('Description');
  const [tag, setTag] = useState('');
  const [hasTag, setHasTag] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const generateCode = () => {
    const props: string[] = [];
    if (size !== 'S') props.push(`size="${size}"`);
    if (hasTag && tag) props.push(`tag="${tag}"`);
    if (description) props.push(`description="${description}"`);
    
    return `<Accordion${props.length > 0 ? ' ' + props.join(' ') : ''}
  title="${title}"
  isOpen={isOpen}
  onToggle={setIsOpen}
>
  <div>Content here</div>
</Accordion>`;
  };

  const getAccordionProps = () => {
    const props: any = {
      title,
      size,
      isOpen,
      onToggle: setIsOpen,
    };
    if (description) props.description = description;
    if (hasTag && tag && tag.trim()) {
      props.tag = tag;
    }
    return props;
  };

  return (
    <div>
      <h3 style={{
        fontSize: typography.desktop.header.h6.fontSize,
        fontWeight: 600,
        color: colors.text.primary,
        marginBottom: spacing.lg,
      }}>
        Конструктор
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: spacing.xl,
      }}>
        {/* Левая колонка - компонент */}
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.gray[50],
          borderRadius: spacing.sm,
          border: `1px dashed ${colors.border.light}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: '200px',
        }}>
          <Accordion {...getAccordionProps()}>
            <div style={{ padding: spacing.md, color: colors.text.secondary }}>
              Content here
            </div>
          </Accordion>
        </div>

        {/* Правая колонка - настройки */}
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
        }}>
          {/* Размер */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Размер
            </label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value as 'S' | 'L')}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="S">S</option>
              <option value="L">L</option>
            </select>
          </div>

          {/* Заголовок */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Заголовок
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Item Name"
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            />
          </div>

          {/* Описание */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Описание
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            />
          </div>

          {/* Тег */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              <input
                type="checkbox"
                checked={hasTag}
                onChange={(e) => setHasTag(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <span>Показать тег</span>
            </label>
            {hasTag && (
              <input
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="8"
                style={{
                  width: '100%',
                  padding: spacing.sm,
                  borderRadius: spacing.xs,
                  border: `1px solid ${colors.border.light}`,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  backgroundColor: colors.static.white,
                  color: colors.text.primary,
                }}
              />
            )}
          </div>

          {/* Открыт */}
          <div style={{ marginBottom: spacing.md }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              <input
                type="checkbox"
                checked={isOpen}
                onChange={(e) => setIsOpen(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <span>Открыт по умолчанию</span>
            </label>
          </div>

          {/* Код */}
          <div>
            <button
              onClick={onToggleCode}
              style={{
                width: '100%',
                padding: spacing.md,
                backgroundColor: colors.gray[50],
                border: `1px solid ${colors.border.light}`,
                borderRadius: spacing.sm,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: typography.desktop.body.body100Short.fontSize,
                color: colors.text.primary,
                fontWeight: 500,
                transition: 'all 0.2s',
                marginBottom: spacing.sm,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.gray[100];
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.gray[50];
              }}
            >
              <span>Показать код</span>
              <span style={{
                transform: isCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
              }}>▼</span>
            </button>

            {isCodeOpen && (
              <div style={{
                padding: spacing.lg,
                backgroundColor: colors.dark.pagePrimary,
                borderRadius: spacing.sm,
                border: `1px solid ${colors.border.light}`,
                overflowX: 'auto',
              }}>
                <pre style={{
                  margin: 0,
                  color: colors.text.inverse,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  lineHeight: '1.5',
                  fontFamily: 'Monaco, "Courier New", monospace',
                  whiteSpace: 'pre-wrap',
                  wordWrap: 'break-word',
                }}>
                  <code>{generateCode()}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ChipsBuilderWithoutCollapseProps {
  isCodeOpen: boolean;
  onToggleCode: () => void;
}

const ChipsBuilderWithoutCollapse: React.FC<ChipsBuilderWithoutCollapseProps> = ({ isCodeOpen, onToggleCode }) => {
  const [text, setText] = useState('Item Name');
  const [active, setActive] = useState<'On' | 'Off'>('Off');
  const [type, setType] = useState<'Default' | 'Plus' | 'Select'>('Default');
  const [state, setState] = useState<'Default' | 'Hover' | 'Click' | 'Disable' | ''>('');
  const [stroke, setStroke] = useState<'On' | 'Off'>('Off');
  const [disabled, setDisabled] = useState(false);
  const [hasClose, setHasClose] = useState(false);
  const [dropdownItems, setDropdownItems] = useState([
    { id: '1', label: 'Вариант 1', selected: false },
    { id: '2', label: 'Вариант 2', selected: true },
    { id: '3', label: 'Вариант 3', selected: false },
  ]);

  const generateCode = () => {
    if (type === 'Select') {
      const basicProps: string[] = [];
      if (text) basicProps.push(`text="${text}"`);
      if (active !== 'Off') basicProps.push(`active="${active}"`);
      basicProps.push(`type="${type}"`);
      if (state) basicProps.push(`state="${state}"`);
      if (stroke !== 'Off') basicProps.push(`stroke="${stroke}"`);
      if (disabled) basicProps.push('disabled');
      
      const itemsCode = `[\n${dropdownItems.map(item => `    { id: '${item.id}', label: '${item.label}', selected: ${item.selected} }`).join(',\n')}\n  ]`;
      
      return `<Chips${basicProps.length > 0 ? ' ' + basicProps.join(' ') : ''}\n  dropdownItems={${itemsCode}}\n  onDropdownItemClick={(item) => console.log(item)}\n/>`;
    }
    
    const props: string[] = [];
    if (text && type !== 'Plus') props.push(`text="${text}"`);
    if (active !== 'Off') props.push(`active="${active}"`);
    if (type !== 'Default') props.push(`type="${type}"`);
    if (state) props.push(`state="${state}"`);
    if (stroke !== 'Off') props.push(`stroke="${stroke}"`);
    if (disabled) props.push('disabled');
    if (hasClose) props.push('onClose={() => {}}');
    
    return `<Chips${props.length > 0 ? ' ' + props.join(' ') : ''} />`;
  };

  const getChipsProps = () => {
    const props: any = {
      active,
      type,
      stroke,
      disabled,
    };
    if (text && (type === 'Default' || type === 'Select')) props.text = text;
    if (state) props.state = state;
    if (hasClose && type === 'Default') props.onClose = () => {};
    if (type === 'Select') {
      props.dropdownItems = dropdownItems;
      props.onDropdownItemClick = (item: any) => {
        setDropdownItems(prev => prev.map(i => ({ ...i, selected: i.id === item.id })));
      };
    }
    return props;
  };

  return (
    <div>
      <h3 style={{
        fontSize: typography.desktop.header.h6.fontSize,
        fontWeight: 600,
        color: colors.text.primary,
        marginBottom: spacing.lg,
      }}>
        Конструктор
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: spacing.xl,
      }}>
        {/* Левая колонка - компонент */}
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.gray[50],
          borderRadius: spacing.sm,
          border: `1px dashed ${colors.border.light}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '200px',
        }}>
          <Chips {...getChipsProps()} />
        </div>

        {/* Правая колонка - настройки */}
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
        }}>
          {/* Тип */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Тип
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'Default' | 'Plus')}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="Default">Default</option>
              <option value="Plus">Plus</option>
              <option value="Select">Select</option>
            </select>
          </div>

          {/* Текст */}
          {(type === 'Default' || type === 'Select') && (
            <div style={{ marginBottom: spacing.sm }}>
              <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                Текст
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Item Name"
                style={{
                  width: '100%',
                  padding: spacing.sm,
                  borderRadius: spacing.xs,
                  border: `1px solid ${colors.border.light}`,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  backgroundColor: colors.static.white,
                  color: colors.text.primary,
                }}
              />
            </div>
          )}

          {/* Активное состояние */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Активное состояние
            </label>
            <select
              value={active}
              onChange={(e) => setActive(e.target.value as 'On' | 'Off')}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="Off">Off</option>
              <option value="On">On</option>
            </select>
          </div>

          {/* Состояние */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Состояние (опционально)
            </label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value as 'Default' | 'Hover' | 'Click' | 'Disable' | '')}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="">Автоматически</option>
              <option value="Default">Default</option>
              <option value="Hover">Hover</option>
              <option value="Click">Click</option>
              <option value="Disable">Disable</option>
            </select>
          </div>

          {/* Обводка (только для Active=On) */}
          {active === 'On' && (
            <div style={{ marginBottom: spacing.sm }}>
              <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                Обводка
              </label>
              <select
                value={stroke}
                onChange={(e) => setStroke(e.target.value as 'On' | 'Off')}
                style={{
                  width: '100%',
                  padding: spacing.sm,
                  borderRadius: spacing.xs,
                  border: `1px solid ${colors.border.light}`,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  backgroundColor: colors.static.white,
                  color: colors.text.primary,
                }}
              >
                <option value="Off">Off</option>
                <option value="On">On</option>
              </select>
            </div>
          )}

          {/* Отключено */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <span>Отключено</span>
            </label>
          </div>

          {/* Иконка закрытия */}
          {type === 'Default' && (
            <div style={{ marginBottom: spacing.md }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                <input
                  type="checkbox"
                  checked={hasClose}
                  onChange={(e) => setHasClose(e.target.checked)}
                  style={{ cursor: 'pointer' }}
                />
                <span>Показать иконку закрытия</span>
              </label>
            </div>
          )}

          {/* Выпадающий список (для Type=Select) */}
          {type === 'Select' && (
            <div style={{ marginBottom: spacing.md }}>
              <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
                Элементы выпадающего списка
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xs }}>
                {dropdownItems.map((item, index) => (
                  <div key={item.id} style={{ display: 'flex', gap: spacing.xs, alignItems: 'center' }}>
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => {
                        const newItems = [...dropdownItems];
                        newItems[index].label = e.target.value;
                        setDropdownItems(newItems);
                      }}
                      placeholder="Название элемента"
                      style={{
                        flex: 1,
                        padding: spacing.xs,
                        borderRadius: spacing.xs,
                        border: `1px solid ${colors.border.light}`,
                        fontSize: typography.desktop.body.body100Short.fontSize,
                        backgroundColor: colors.static.white,
                        color: colors.text.primary,
                      }}
                    />
                    <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.primary }}>
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={(e) => {
                          const newItems = [...dropdownItems];
                          newItems[index].selected = e.target.checked;
                          setDropdownItems(newItems);
                        }}
                        style={{ cursor: 'pointer' }}
                      />
                      <span>Выбран</span>
                    </label>
                    <button
                      onClick={() => {
                        setDropdownItems(prev => prev.filter((_, i) => i !== index));
                      }}
                      style={{
                        padding: spacing.xs,
                        borderRadius: spacing.xs,
                        border: `1px solid ${colors.border.light}`,
                        backgroundColor: colors.static.white,
                        color: colors.text.primary,
                        cursor: 'pointer',
                        fontSize: typography.desktop.body.body100Short.fontSize,
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    setDropdownItems(prev => [...prev, { id: String(prev.length + 1), label: `Вариант ${prev.length + 1}`, selected: false }]);
                  }}
                  style={{
                    padding: spacing.xs,
                    borderRadius: spacing.xs,
                    border: `1px solid ${colors.border.light}`,
                    backgroundColor: colors.static.white,
                    color: colors.text.primary,
                    cursor: 'pointer',
                    fontSize: typography.desktop.body.body100Short.fontSize,
                  }}
                >
                  + Добавить элемент
                </button>
              </div>
            </div>
          )}

          {/* Код */}
          <div>
            <button
              onClick={onToggleCode}
              style={{
                width: '100%',
                padding: spacing.md,
                backgroundColor: colors.gray[50],
                border: `1px solid ${colors.border.light}`,
                borderRadius: spacing.sm,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: typography.desktop.body.body100Short.fontSize,
                color: colors.text.primary,
                fontWeight: 500,
                transition: 'all 0.2s',
                marginBottom: spacing.sm,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.gray[100];
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.gray[50];
              }}
            >
              <span>Показать код</span>
              <span style={{
                transform: isCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
              }}>▼</span>
            </button>

            {isCodeOpen && (
              <div style={{
                padding: spacing.lg,
                backgroundColor: colors.dark.pagePrimary,
                borderRadius: spacing.sm,
                border: `1px solid ${colors.border.light}`,
                overflowX: 'auto',
              }}>
                <pre style={{
                  margin: 0,
                  color: colors.text.inverse,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  lineHeight: '1.5',
                  fontFamily: 'Monaco, "Courier New", monospace',
                  whiteSpace: 'pre-wrap',
                  wordWrap: 'break-word',
                }}>
                  <code>{generateCode()}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ButtonIconOnlyBuilderWithoutCollapseProps {
  isCodeOpen: boolean;
  onToggleCode: () => void;
}

const ButtonIconOnlyBuilderWithoutCollapse: React.FC<ButtonIconOnlyBuilderWithoutCollapseProps> = ({ isCodeOpen, onToggleCode }) => {
  const [type, setType] = useState<'Primary' | 'Secondary' | 'Invers' | 'Ghost'>('Primary');
  const [size, setSize] = useState<'S' | 'M' | 'L'>('M');
  const [state, setState] = useState<'default' | 'hover' | 'click' | 'active' | 'disable'>('default');
  const [disabled, setDisabled] = useState(false);
  const [iconName, setIconName] = useState<IconName>('Close_SM');
  const [iconStrokeWidth, setIconStrokeWidth] = useState<'1px' | '2px'>('2px');
  const [iconSearch, setIconSearch] = useState('');

  // Получаем все доступные иконки
  const getAllIcons = (): IconName[] => {
    const allIcons: IconName[] = [];
    Object.values(allIconsByCategory).forEach(category => {
      category.all.forEach(icon => {
        if (!allIcons.includes(icon as IconName)) {
          allIcons.push(icon as IconName);
        }
      });
    });
    return allIcons.sort();
  };

  const allAvailableIcons = getAllIcons();

  // Фильтруем иконки по поисковому запросу
  const filterIcons = (icons: IconName[], query: string): IconName[] => {
    if (!query.trim()) return icons;
    const lowerQuery = query.toLowerCase().trim();
    return icons.filter(icon => icon.toLowerCase().includes(lowerQuery));
  };

  const filteredIcons = filterIcons(allAvailableIcons, iconSearch);

  const generateCode = () => {
    const props: string[] = [];
    if (type !== 'Primary') props.push(`type="${type}"`);
    if (size !== 'M') props.push(`size="${size}"`);
    if (state !== 'default') props.push(`state="${state}"`);
    if (disabled) props.push('disabled');
    
    const iconCode = `<Icon name="${iconName}" size="${size}" strokeWidth="${iconStrokeWidth}" />`;
    
    return `<ButtonIconOnly${props.length > 0 ? ' ' + props.join(' ') : ''}
  icon={${iconCode}}
/>`;
  };

  // Определяем размер иконки на основе размера кнопки
  const getIconSize = (): 'S' | 'M' | 'L' => {
    if (size === 'S') return 'S';
    return 'M'; // Для M и L используем M размер иконки
  };

  return (
    <div>
      <h3 style={{
        fontSize: typography.desktop.header.h6.fontSize,
        fontWeight: 600,
        color: colors.text.primary,
        marginBottom: spacing.lg,
      }}>
        Конструктор
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: spacing.xl,
      }}>
        {/* Левая колонка - компонент */}
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.gray[50],
          borderRadius: spacing.sm,
          border: `1px dashed ${colors.border.light}`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '200px',
        }}>
          <ButtonIconOnly
            type={type}
            size={size}
            state={disabled ? 'disable' : state}
            disabled={disabled}
            icon={<Icon name={iconName} size={getIconSize()} strokeWidth={iconStrokeWidth} />}
          />
        </div>

        {/* Правая колонка - настройки */}
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
          maxHeight: '80vh',
          overflowY: 'auto',
        }}>
          {/* Тип */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Тип
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'Primary' | 'Secondary' | 'Invers' | 'Ghost')}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="Primary">Primary</option>
              <option value="Secondary">Secondary</option>
              <option value="Invers">Invers</option>
              <option value="Ghost">Ghost</option>
            </select>
          </div>

          {/* Размер */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Размер
            </label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value as 'S' | 'M' | 'L')}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="S">S (24×24)</option>
              <option value="M">M (32×32)</option>
              <option value="L">L (48×48)</option>
            </select>
          </div>

          {/* Состояние */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Состояние
            </label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value as 'default' | 'hover' | 'click' | 'active' | 'disable')}
              disabled={disabled}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
                opacity: disabled ? 0.5 : 1,
              }}
            >
              <option value="default">Default</option>
              <option value="hover">Hover</option>
              <option value="click">Click</option>
              <option value="active">Active</option>
              <option value="disable">Disable</option>
            </select>
          </div>

          {/* Disabled */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => {
                  setDisabled(e.target.checked);
                  if (e.target.checked) {
                    setState('disable');
                  } else {
                    setState('default');
                  }
                }}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <span style={{ color: colors.text.primary }}>Disabled</span>
            </label>
          </div>

          {/* Иконка */}
          <div style={{ marginBottom: spacing.sm }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Иконка
            </label>
            <div style={{ marginBottom: spacing.xs }}>
              <input
                type="text"
                placeholder="Поиск иконки..."
                value={iconSearch}
                onChange={(e) => setIconSearch(e.target.value)}
                style={{
                  width: '100%',
                  padding: spacing.sm,
                  borderRadius: spacing.xs,
                  border: `1px solid ${colors.border.light}`,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  backgroundColor: colors.static.white,
                  color: colors.text.primary,
                }}
              />
            </div>
            <select
              value={iconName}
              onChange={(e) => setIconName(e.target.value as IconName)}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
                maxHeight: '150px',
                overflowY: 'auto',
              }}
              size={Math.min(filteredIcons.length, 5)}
            >
              {filteredIcons.map(icon => (
                <option key={icon} value={icon}>{icon}</option>
              ))}
            </select>
          </div>

          {/* Толщина линии иконки */}
          <div style={{ marginBottom: spacing.lg }}>
            <label style={{ display: 'block', marginBottom: spacing.xs, fontSize: typography.desktop.body.body100Short.fontSize, fontWeight: 500, color: colors.text.primary }}>
              Толщина линии иконки
            </label>
            <select
              value={iconStrokeWidth}
              onChange={(e) => setIconStrokeWidth(e.target.value as '1px' | '2px')}
              style={{
                width: '100%',
                padding: spacing.sm,
                borderRadius: spacing.xs,
                border: `1px solid ${colors.border.light}`,
                fontSize: typography.desktop.body.body100Short.fontSize,
                backgroundColor: colors.static.white,
                color: colors.text.primary,
              }}
            >
              <option value="1px">1px</option>
              <option value="2px">2px</option>
            </select>
          </div>

          {/* Код */}
          <div>
            <button
              onClick={onToggleCode}
              style={{
                width: '100%',
                padding: spacing.md,
                backgroundColor: colors.gray[50],
                border: `1px solid ${colors.border.light}`,
                borderRadius: spacing.sm,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: typography.desktop.body.body100Short.fontSize,
                color: colors.text.primary,
                fontWeight: 500,
                transition: 'all 0.2s',
                marginBottom: spacing.sm,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.gray[100];
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.gray[50];
              }}
            >
              <span>Показать код</span>
              <span style={{
                transform: isCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
              }}>▼</span>
            </button>

            {isCodeOpen && (
              <div style={{
                padding: spacing.lg,
                backgroundColor: colors.dark.pagePrimary,
                borderRadius: spacing.sm,
                border: `1px solid ${colors.border.light}`,
                overflowX: 'auto',
              }}>
                <pre style={{
                  margin: 0,
                  color: colors.text.inverse,
                  fontSize: typography.desktop.body.body100Short.fontSize,
                  lineHeight: '1.5',
                  fontFamily: 'Monaco, "Courier New", monospace',
                  whiteSpace: 'pre-wrap',
                  wordWrap: 'break-word',
                }}>
                  <code>{generateCode()}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
