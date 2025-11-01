/**
 * @fileoverview Chips Page
 * @description Страница компонента Chips с примерами использования
 */

import React, { useState } from 'react';
import { colors, spacing, typography, borders } from '../../tokens';
import { Chips } from '../../components/Chips';
import { ComponentBuilderWithoutCollapse } from './ComponentBuilder';

/**
 * Страница компонента Chips
 */
export const ChipsPage: React.FC = () => {
  const [interactiveChips1, setInteractiveChips1] = useState<'On' | 'Off'>('Off');
  const [interactiveChips2, setInteractiveChips2] = useState<'On' | 'Off'>('Off');
  const [chipsList, setChipsList] = useState(['Category 1', 'Category 2', 'Category 3']);
  const [selectedDropdownItem, setSelectedDropdownItem] = useState<string>('1');

  const handleToggleActive = (index: number) => {
    // Переключение активного состояния для демонстрации
    if (index === 0) {
      setInteractiveChips1(prev => prev === 'Off' ? 'On' : 'Off');
    } else if (index === 1) {
      setInteractiveChips2(prev => prev === 'Off' ? 'On' : 'Off');
    }
  };

  const handleRemoveChip = (chipToRemove: string) => {
    setChipsList(prev => prev.filter(chip => chip !== chipToRemove));
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: spacing.xl }}>
      {/* Заголовок */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: spacing.sm, 
        marginBottom: spacing.lg 
      }}>
        <h1 style={{ 
          fontSize: typography.desktop.header.h2.fontSize, 
          fontWeight: 600, 
          color: colors.text.primary 
        }}>
          Chips
        </h1>
        <a
          href="https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3669-16985&t=aTDk8QIecfocFmp3-4"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: typography.desktop.body.body100Short.fontSize,
            color: colors.primary.default,
            textDecoration: 'none',
            padding: '4px 8px',
            borderRadius: borders.radius.sm,
            backgroundColor: colors.info.light,
          }}
        >
          View in Figma
        </a>
      </div>

      {/* Описание */}
      <p style={{
        fontSize: typography.desktop.body.body200Long.fontSize,
        lineHeight: typography.desktop.body.body200Long.lineHeight,
        color: colors.text.secondary,
        marginBottom: spacing.xl,
      }}>
        Чипс для фильтров и тегов. Можно использовать как фильтры или как дополнительный ряд чипсов на странице.
        Поддерживает варианты через комбинацию свойств: Active (On/Off), Type (Default/Plus/Select), 
        State (Default/Hover/Click/Disable), Stroke (On/Off). Для Type=Select поддерживается выпадающий список с выбором опций.
      </p>

      {/* Варианты Active=Off */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: spacing.sm, 
          marginBottom: spacing.lg 
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h5.fontSize, 
            fontWeight: 600, 
            color: colors.text.primary 
          }}>
            Active=Off - Все варианты
          </h3>
        </div>
        
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
            <Chips text="Item Name" active="Off" type="Default" />
            <Chips type="Plus" active="Off" />
            <Chips text="Select" active="Off" type="Select" />
            <Chips text="Avatar" active="Off" type="Avatar" avatar={{ src: '/avatar.jpg', alt: 'User' }} />
            <Chips text="Hover" active="Off" state="Hover" />
            <Chips text="Click" active="Off" state="Click" />
            <Chips text="Disabled" active="Off" disabled />
          </div>
        </div>
      </section>

      {/* Варианты Active=On */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: spacing.sm, 
          marginBottom: spacing.lg 
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h5.fontSize, 
            fontWeight: 600, 
            color: colors.text.primary 
          }}>
            Active=On - Все варианты
          </h3>
        </div>
        
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
            <Chips text="Default" active="On" stroke="Off" />
            <Chips text="With Border" active="On" stroke="On" />
            <Chips text="Hover" active="On" state="Hover" stroke="Off" />
            <Chips text="Hover Border" active="On" state="Hover" stroke="On" />
            <Chips text="Click" active="On" state="Click" stroke="Off" />
            <Chips text="Click Border" active="On" state="Click" stroke="On" />
          </div>
        </div>
      </section>

      {/* Интерактивные примеры */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: spacing.sm, 
          marginBottom: spacing.lg 
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h5.fontSize, 
            fontWeight: 600, 
            color: colors.text.primary 
          }}>
            Интерактивные примеры
          </h3>
        </div>
        
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <Chips 
                text="Click to toggle" 
                active={interactiveChips1}
                onClick={() => setInteractiveChips1(prev => prev === 'Off' ? 'On' : 'Off')}
              />
              <span style={{ 
                fontSize: typography.desktop.body.body100Short.fontSize, 
                color: colors.text.secondary 
              }}>
                Active: {interactiveChips1}
              </span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <Chips 
                text="With close" 
                active={interactiveChips2}
                onClose={() => setInteractiveChips2('Off')}
              />
              <span style={{ 
                fontSize: typography.desktop.body.body100Short.fontSize, 
                color: colors.text.secondary 
              }}>
                Active: {interactiveChips2} (click X to close)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Примеры использования */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: spacing.sm, 
          marginBottom: spacing.lg 
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h5.fontSize, 
            fontWeight: 600, 
            color: colors.text.primary 
          }}>
            Примеры использования
          </h3>
        </div>
        
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
        }}>
          <div style={{ marginBottom: spacing.lg }}>
            <h4 style={{ 
              fontSize: typography.desktop.header.h6.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.md,
              color: colors.text.primary 
            }}>
              Фильтры
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.sm }}>
              {chipsList.map((chip, index) => (
                <Chips 
                  key={chip}
                  text={chip}
                  active="On"
                  onClose={() => handleRemoveChip(chip)}
                />
              ))}
              <Chips type="Plus" />
            </div>
          </div>
          
          <div>
            <h4 style={{ 
              fontSize: typography.desktop.header.h6.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.md,
              color: colors.text.primary 
            }}>
              Теги
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.sm }}>
              <Chips text="React" active="Off" />
              <Chips text="TypeScript" active="Off" />
              <Chips text="Design System" active="On" />
              <Chips text="Figma" active="Off" />
            </div>
          </div>

          <div style={{ marginTop: spacing.lg }}>
            <h4 style={{ 
              fontSize: typography.desktop.header.h6.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.md,
              color: colors.text.primary 
            }}>
              С выпадающим списком
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.sm }}>
              <Chips
                text="Размер элемента"
                type="Select"
                active="Off"
                dropdownItems={[
                  { id: '1', label: 'Маленький', selected: selectedDropdownItem === '1' },
                  { id: '2', label: 'Средний', selected: selectedDropdownItem === '2' },
                  { id: '3', label: 'Большой', selected: selectedDropdownItem === '3' },
                ]}
                onDropdownItemClick={(item) => setSelectedDropdownItem(item.id)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Конструктор */}
      <ComponentBuilderWithoutCollapse componentId="chips" />

      {/* Параметры */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.lg,
          color: colors.text.primary 
        }}>
          Параметры
        </h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse',
            fontSize: typography.desktop.body.body100Short.fontSize,
          }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${colors.border.light}` }}>
                <th style={{ 
                  padding: spacing.md, 
                  textAlign: 'left', 
                  fontWeight: 600,
                  color: colors.text.primary 
                }}>
                  Параметр
                </th>
                <th style={{ 
                  padding: spacing.md, 
                  textAlign: 'left', 
                  fontWeight: 600,
                  color: colors.text.primary 
                }}>
                  Описание
                </th>
                <th style={{ 
                  padding: spacing.md, 
                  textAlign: 'left', 
                  fontWeight: 600,
                  color: colors.text.primary 
                }}>
                  Тип
                </th>
                <th style={{ 
                  padding: spacing.md, 
                  textAlign: 'left', 
                  fontWeight: 600,
                  color: colors.text.primary 
                }}>
                  По умолчанию
                </th>
                <th style={{ 
                  padding: spacing.md, 
                  textAlign: 'left', 
                  fontWeight: 600,
                  color: colors.text.primary 
                }}>
                  Обязательный
                </th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>text</code></td>
                <td style={{ padding: spacing.md }}>Текст чипса (не используется для Type=Plus)</td>
                <td style={{ padding: spacing.md }}><code>string</code></td>
                <td style={{ padding: spacing.md }}>-</td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>active</code></td>
                <td style={{ padding: spacing.md }}>Активное состояние</td>
                <td style={{ padding: spacing.md }}><code>'On' | 'Off'</code></td>
                <td style={{ padding: spacing.md }}><code>'Off'</code></td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>type</code></td>
                <td style={{ padding: spacing.md }}>Тип чипса</td>
                <td style={{ padding: spacing.md }}><code>'Default' | 'Plus' | 'Select'</code></td>
                <td style={{ padding: spacing.md }}><code>'Default'</code></td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>state</code></td>
                <td style={{ padding: spacing.md }}>Состояние чипса (контролируемое)</td>
                <td style={{ padding: spacing.md }}><code>'Default' | 'Hover' | 'Click' | 'Disable'</code></td>
                <td style={{ padding: spacing.md }}>-</td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>stroke</code></td>
                <td style={{ padding: spacing.md }}>Наличие обводки (работает только с Active=On)</td>
                <td style={{ padding: spacing.md }}><code>'On' | 'Off'</code></td>
                <td style={{ padding: spacing.md }}><code>'Off'</code></td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>disabled</code></td>
                <td style={{ padding: spacing.md }}>Отключить взаимодействие</td>
                <td style={{ padding: spacing.md }}><code>boolean</code></td>
                <td style={{ padding: spacing.md }}><code>false</code></td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>onClose</code></td>
                <td style={{ padding: spacing.md }}>Обработчик клика на иконку закрытия</td>
                <td style={{ padding: spacing.md }}><code>{'() => void'}</code></td>
                <td style={{ padding: spacing.md }}>-</td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>onClick</code></td>
                <td style={{ padding: spacing.md }}>Обработчик клика на чипс</td>
                <td style={{ padding: spacing.md }}><code>{'(event: React.MouseEvent<HTMLDivElement>) => void'}</code></td>
                <td style={{ padding: spacing.md }}>-</td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>dropdownItems</code></td>
                <td style={{ padding: spacing.md }}>Элементы выпадающего списка (для Type=Select)</td>
                <td style={{ padding: spacing.md }}><code>{'ChipsDropdownItem[]'}</code></td>
                <td style={{ padding: spacing.md }}>-</td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <td style={{ padding: spacing.md }}><code>onDropdownItemClick</code></td>
                <td style={{ padding: spacing.md }}>Обработчик выбора элемента выпадающего списка</td>
                <td style={{ padding: spacing.md }}><code>{'(item: ChipsDropdownItem) => void'}</code></td>
                <td style={{ padding: spacing.md }}>-</td>
                <td style={{ padding: spacing.md }}>Нет</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

