/**
 * @fileoverview Components page for DSTNT
 * @description Главная страница компонентов с категориями и примерами
 * Использует централизованную конфигурацию componentsConfig.ts
 */

import React from 'react';
import { colors, spacing, typography } from '../../tokens';
import { ComponentSection } from './ComponentSection';
import { componentsConfig, getComponentsByCategory, getCategories } from './componentsConfig';
import { Button } from '../../components/Button';
import { ButtonIconOnly } from '../../components/ButtonIconOnly';
import { Icon } from '../../components/Icon';
import { Avatar } from '../../components/Avatar';
import { Accordion } from '../../components/Accordion';
// TODO: Раскомментировать импорты когда компоненты будут созданы
// import { Background } from '../../components/Background';
// import { Divider } from '../../components/Divider';
// import { Title } from '../../components/Title';
// import { Input } from '../../components/Input';
import { CheckBox } from '../../components/CheckBox';
import { RadioButton } from '../../components/RadioButton';
// import { Search } from '../../components/Search';
// import { Card } from '../../components/Card';
// import { Status } from '../../components/Status';
// import { Tag } from '../../components/Tag';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Counter } from '../../components/Counter';
import { CounterLikes } from '../../components/CounterLikes';
// ... и так далее для всех 38 компонентов

/**
 * Заглушка для нереализованных компонентов
 */
const ComponentPlaceholder: React.FC<{ name: string }> = ({ name }) => (
  <div style={{
    padding: spacing.xl,
    backgroundColor: colors.gray[100],
    borderRadius: spacing.sm,
    border: `2px dashed ${colors.border.light}`,
    textAlign: 'center',
    color: colors.text.secondary,
    fontSize: typography.desktop.body.body200Long.fontSize,
  }}>
    {name} - компонент еще не реализован
  </div>
);

/**
 * Примеры ButtonIconOnly с интерактивными состояниями
 */
const ButtonIconOnlyExamples: React.FC = () => {
  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.xl,
    }}>
      {/* Размеры */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Размеры
        </h4>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          gap: spacing.lg,
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="S" strokeWidth="2px" />}
              type="Primary"
              size="S"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Size S (24×24)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Size M (32×32)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="L"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Size L (48×48)
            </span>
          </div>
        </div>
      </div>

      {/* Типы */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Типы
        </h4>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          gap: spacing.lg,
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Primary
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Secondary"
              size="M"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Secondary
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Invers"
              size="M"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Invers
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Ghost"
              size="M"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Ghost
            </span>
          </div>
        </div>
      </div>

      {/* Состояния (статические примеры) */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Состояния
        </h4>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          gap: spacing.lg,
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
              state="default"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Default
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
              state="hover"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Hover (статический)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
              state="click"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Click (статический)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
              state="active"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Active
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
              state="disable"
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Disabled
            </span>
          </div>
        </div>
      </div>

      {/* Интерактивные примеры */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Интерактивные примеры (hover/click работают)
        </h4>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          gap: spacing.lg,
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
              onClick={() => console.log('Primary clicked')}
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Primary (интерактивный)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Secondary"
              size="M"
              onClick={() => console.log('Secondary clicked')}
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Secondary (интерактивный)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Ghost"
              size="M"
              onClick={() => console.log('Ghost clicked')}
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Ghost (интерактивный)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Invers"
              size="M"
              onClick={() => console.log('Invers clicked')}
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Invers (интерактивный)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
            <ButtonIconOnly 
              icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
              type="Primary"
              size="M"
              disabled
            />
            <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
              Disabled
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Рендерит компонент или заглушку
 * TODO: Заменить на реальные компоненты когда они будут созданы
 */
const renderComponent = (componentId: string, componentName: string): React.ReactNode => {
  // Специальная обработка для уже реализованных компонентов
  if (componentId === 'cards') {
    return (
      <div style={{ 
        fontSize: typography.desktop.body.body100Short.fontSize, 
        color: colors.text.secondary 
      }}>
        Card компонент уже реализован. Смотри <a 
          href="#card-page" 
          style={{ color: colors.primary.default, textDecoration: 'none' }}
        >
          CardPage
        </a>
      </div>
    );
  }

  if (componentId === 'button') {
    return (
      <div style={{ 
        display: 'flex',
        flexWrap: 'wrap',
        gap: spacing.md,
        alignItems: 'center',
      }}>
        <Button type="Primary" size="M">Primary Button</Button>
        <Button type="Secondary" size="M">Secondary Button</Button>
        <Button type="Ghost" size="M">Ghost Button</Button>
        <Button type="Text" size="M">Text Button</Button>
        <Button type="Link" size="M">Link Button</Button>
        <Button type="Primary" size="S">Small</Button>
        <Button type="Primary" size="L">Large</Button>
        <Button type="Primary" disabled>Disabled</Button>
      </div>
    );
  }

  if (componentId === 'buttonicononly') {
    return <ButtonIconOnlyExamples />;
  }

  if (componentId === 'avatar') {
    return (
      <div style={{ 
        display: 'flex',
        flexWrap: 'wrap',
        gap: spacing.md,
        alignItems: 'center',
      }}>
        <Avatar size={284} initials="ИП" />
        <Avatar size={48} initials="АВ" />
        <Avatar size={44} initials="МК" />
        <Avatar size={36} initials="ПВ" />
        <Avatar size={32} initials="СМ" />
        <Avatar size={24} initials="ДК" />
        <Avatar size={16} initials="АА" />
      </div>
    );
  }

  if (componentId === 'accordion') {
    return (
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.md,
        maxWidth: '500px',
      }}>
        <Accordion 
          title="Item Name" 
          description="Description"
          size="S"
        >
          <div style={{ color: colors.text.secondary }}>
            Content here
          </div>
        </Accordion>
        <Accordion 
          title="Item Name"
          tag="8"
          size="L"
        >
          <div style={{ color: colors.text.secondary }}>
            Content here
          </div>
        </Accordion>
        <Accordion
          title="Фильтры"
          checkboxItems={[
            { id: '1', label: 'Все', checked: true },
            { id: '2', label: 'Вариант 1', checked: false },
            { id: '3', label: 'Вариант 2', checked: false },
          ]}
        />
      </div>
    );
  }

  if (componentId === 'breadcrumbs') {
    return (
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.lg,
      }}>
        <Breadcrumbs
          items={[
            { label: 'Главная' },
            { label: 'Категория' },
            { label: 'Подкатегория' },
            { label: 'Текущая страница', isCurrent: true },
          ]}
          showHome={true}
        />
        <Breadcrumbs
          items={[
            { label: 'Раздел' },
            { label: 'Подраздел' },
            { label: 'Страница', isCurrent: true },
          ]}
          showHome={false}
        />
      </div>
    );
  }

  if (componentId === 'checkbox') {
    return (
      <div style={{ 
        display: 'flex',
        flexWrap: 'wrap',
        gap: spacing.md,
        alignItems: 'center',
      }}>
        <CheckBox checked={false} type="Default" />
        <CheckBox checked={true} type="Default" />
        <CheckBox checked={false} type="Disable" />
        <CheckBox checked={true} type="Multi Chose" />
        <CheckBox checked={true} type="Error" />
        <CheckBox checked={true} type="Success" />
        <CheckBox.Text title="Item Name" checked={false} type="Default" />
        <CheckBox.Text title="Item Name" description="Description" checked={true} type="Default" />
      </div>
    );
  }

  if (componentId === 'counter') {
    return (
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.lg,
      }}>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          gap: spacing.md,
          alignItems: 'center',
        }}>
          <Counter value={5} onChange={(value) => console.log('Counter:', value)} />
          <Counter value={0} min={0} max={10} onChange={(value) => console.log('Counter:', value)} />
          <Counter value={10} min={0} max={10} onChange={(value) => console.log('Counter:', value)} />
          <Counter value={5} variant="plus" onChange={(value) => console.log('Counter:', value)} />
          <Counter value={5} variant="minus" onChange={(value) => console.log('Counter:', value)} />
          <Counter value={5} disabled />
        </div>
      </div>
    );
  }

  if (componentId === 'counterlikes') {
    return (
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.lg,
      }}>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          gap: spacing.md,
          alignItems: 'center',
        }}>
          <CounterLikes likes={10} dislikes={3} />
          <CounterLikes likes={10} dislikes={3} active="like" />
          <CounterLikes likes={10} dislikes={3} active="dislike" />
          <CounterLikes likes={5} dislikes={2} disabled />
        </div>
      </div>
    );
  }

  if (componentId === 'radiobutton') {
    return (
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.lg,
      }}>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          gap: spacing.md,
          alignItems: 'center',
        }}>
          <RadioButton checked={false} type="Default" />
          <RadioButton checked={true} type="Default" />
          <RadioButton checked={false} type="Error" />
          <RadioButton checked={true} type="Error" />
          <RadioButton checked={false} type="Disable" />
          <RadioButton checked={true} type="Disable" />
        </div>
        <div style={{ 
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.md,
        }}>
          <RadioButton.Text title="Item Name" checked={false} type="Default" />
          <RadioButton.Text title="Item Name" checked={true} type="Default" />
          <RadioButton.Text title="Item Name" description="Description" checked={false} type="Default" />
          <RadioButton.Text title="Item Name" description="Description" checked={true} type="Default" />
        </div>
      </div>
    );
  }

  // Для всех остальных - заглушка
  return <ComponentPlaceholder name={componentName} />;
};

export const Components: React.FC = () => {
  const categories = getCategories();

  return (
    <div style={{ maxWidth: '1200px' }}>
      {/* Заголовок страницы */}
      <div style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{ 
          fontSize: typography.desktop.header.h3.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Components
        </h2>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary 
        }}>
          Полная библиотека компонентов DSTNT Design System. Всего {componentsConfig.length} компонентов, 
          организованных по категориям.
        </p>
      </div>

      {/* Рендеринг компонентов по категориям */}
      {categories.map(({ id: categoryId, label: categoryLabel }) => {
        const categoryComponents = getComponentsByCategory(categoryId);

        return (
          <section key={categoryId} style={{ marginBottom: spacing.xxxl }}>
            <h2 style={{ 
              fontSize: typography.desktop.header.h4.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.lg, 
              color: colors.text.primary 
            }}>
              {categoryLabel}
            </h2>

            {categoryComponents.map((component) => (
              <ComponentSection
                key={component.id}
                title={component.name}
                figmaUrl={component.figmaUrl}
              >
                {renderComponent(component.id, component.name)}
              </ComponentSection>
            ))}
          </section>
        );
      })}
    </div>
  );
};
