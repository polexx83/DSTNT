/**
 * @fileoverview Components Category Page
 * @description Страница для отображения компонентов одной категории
 */

import React from 'react';
import { colors, spacing, typography } from '../../tokens';
import { ComponentSection } from './ComponentSection';
import { getComponentsByCategory } from './componentsConfig';
import { Button } from '../../components/Button';

interface ComponentsCategoryPageProps {
  category: string;
  categoryLabel: string;
}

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
 * Получить параметры компонента
 */
const getComponentParameters = (componentId: string): Array<{
  name: string;
  description: string;
  type: string;
  default?: string;
}> | undefined => {
  if (componentId === 'button') {
    return [
      { name: 'children', description: 'Текст кнопки', type: 'React.ReactNode', default: '-' },
      { name: 'type', description: 'Тип кнопки', type: "'Primary' | 'Secondary' | 'Ghost' | 'Text'", default: "'Primary'" },
      { name: 'size', description: 'Размер кнопки', type: "'S' | 'M' | 'L'", default: "'M'" },
      { name: 'state', description: 'Состояние кнопки (контролируемое)', type: "'default' | 'hover' | 'pressed' | 'disable'", default: '-' },
      { name: 'disabled', description: 'Отключено ли взаимодействие', type: 'boolean', default: 'false' },
      { name: 'leftIcon', description: 'Иконка слева от текста', type: 'React.ReactNode', default: '-' },
      { name: 'rightIcon', description: 'Иконка справа от текста', type: 'React.ReactNode', default: '-' },
      { name: 'onClick', description: 'Обработчик клика', type: '(event: React.MouseEvent<HTMLButtonElement>) => void', default: '-' },
      { name: 'className', description: 'Дополнительный CSS класс', type: 'string', default: '-' },
    ];
  }
  return undefined;
};

/**
 * Рендерит компонент или заглушку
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
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Все типы */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
          <Button type="Primary" size="M">Primary Button</Button>
          <Button type="Secondary" size="M">Secondary Button</Button>
          <Button type="Ghost" size="M">Ghost Button</Button>
          <Button type="Text" size="M">Text Button</Button>
          <Button type="Link" size="M">Link Button</Button>
        </div>
        
        {/* Все размеры */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
          <Button type="Primary" size="S">Small</Button>
          <Button type="Primary" size="M">Medium</Button>
          <Button type="Primary" size="L">Large</Button>
        </div>
        
        {/* С иконками */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
          <Button type="Primary" size="M" leftIcon={<span style={{ fontSize: typography.desktop.button.buttonL.fontSize }}>→</span>}>With Left Icon</Button>
          <Button type="Primary" size="M" rightIcon={<span style={{ fontSize: typography.desktop.button.buttonL.fontSize }}>←</span>}>With Right Icon</Button>
          <Button type="Primary" size="M" leftIcon={<span style={{ fontSize: typography.desktop.button.buttonL.fontSize }}>→</span>} rightIcon={<span style={{ fontSize: typography.desktop.button.buttonL.fontSize }}>←</span>}>Both Icons</Button>
        </div>
        
        {/* Disabled */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
          <Button type="Primary" disabled>Disabled</Button>
          <Button type="Secondary" disabled>Disabled</Button>
        </div>
      </div>
    );
  }
  
  return <ComponentPlaceholder name={componentName} />;
};

export const ComponentsCategoryPage: React.FC<ComponentsCategoryPageProps> = ({ 
  category, 
  categoryLabel 
}) => {
  const categoryComponents = getComponentsByCategory(category);

  return (
    <div style={{ maxWidth: '1000px' }}>
      {/* Заголовок категории */}
      <div style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{ 
          fontSize: typography.desktop.header.h3.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          {categoryLabel}
        </h2>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary 
        }}>
          Компоненты категории "{categoryLabel}". Всего компонентов: {categoryComponents.length}
        </p>
      </div>

      {/* Информация о статусе */}
      {categoryComponents.length === 0 && (
        <section style={{ marginBottom: spacing.xxxl }}>
          <div style={{
            padding: spacing.xl,
            backgroundColor: colors.info.light,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.primary.default}`,
          }}>
            <p style={{
              fontSize: typography.desktop.body.body200Long.fontSize,
              lineHeight: typography.desktop.body.body200Long.lineHeight,
              color: colors.text.secondary
            }}>
              В категории "{categoryLabel}" пока нет компонентов.
            </p>
          </div>
        </section>
      )}

      {/* Компоненты категории */}
      {categoryComponents.map((component) => (
        <ComponentSection
          key={component.id}
          title={component.name}
          figmaUrl={component.figmaUrl}
          description={component.description}
          parameters={getComponentParameters(component.id)}
        >
          {renderComponent(component.id, component.name)}
        </ComponentSection>
      ))}
    </div>
  );
};

