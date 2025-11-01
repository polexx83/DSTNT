/**
 * @fileoverview Component Page
 * @description Страница для отображения одного компонента
 */

import React, { useState } from 'react';
import { colors, spacing, typography, borders, animations } from '../../tokens';
import { ComponentBuilderWithoutCollapse } from './ComponentBuilder';
import { componentsConfig } from './componentsConfig';
import { Button } from '../../components/Button';
import { Avatar } from '../../components/Avatar';
import { Accordion } from '../../components/Accordion';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { CheckBox } from '../../components/CheckBox';
import { RadioButton } from '../../components/RadioButton';
import { Switcher } from '../../components/Switcher';
import { Counter } from '../../components/Counter';
import { CounterLikes } from '../../components/CounterLikes';
import { Chips } from '../../components/Chips';
import { ButtonIconOnly } from '../../components/ButtonIconOnly';
import { Icon } from '../../components/Icon';
import { Divider } from '../../components/Divider';
import { SliderButtons } from '../../components/SliderButtons';

interface ComponentPageProps {
  componentId: string;
}

/**
 * Пример использования SliderButtons с анимацией всплывания при hover
 */
const SliderButtonsWithHoverExample: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 5;

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '348px',
        height: '300px',
        borderRadius: borders.radius.base,
        backgroundColor: colors.static.white, // Фон карточки белый
        padding: spacing.md,
        cursor: 'pointer',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Карточка контента */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.md,
        height: '100%',
      }}>
        {/* Изображение */}
        <div style={{
          width: '100%',
          height: '200px',
          backgroundColor: colors.gray[100],
          borderRadius: borders.radius.sm,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: colors.text.secondary,
          fontSize: typography.desktop.body.body200Short.fontSize,
        }}>
          Слайд {currentSlide + 1} из {totalSlides}
        </div>
        
        {/* Текст */}
        <div style={{
          fontSize: typography.desktop.body.body200Short.fontSize,
          color: colors.text.primary,
          fontWeight: 500,
        }}>
          Открылся выставочный зал ПАО «Транснефть»
        </div>
      </div>

      {/* Левая кнопка слайдера с анимацией всплывания */}
      <div
        style={{
          position: 'absolute',
          left: '-24px', // Выступает за карточку на 24px (половина размера кнопки 48px)
          top: '50%',
          transform: 'translateY(-50%)',
          opacity: isHovered ? 1 : 0,
          transition: animations.transitions.popup, // 300ms, Easy In and Out
          pointerEvents: isHovered ? 'auto' : 'none',
        }}
      >
        <ButtonIconOnly
          icon={<Icon name="Chevron_Left_MD" size="M" strokeWidth="1px" />}
          type="Invers"
          size="L"
          disabled={currentSlide === 0}
          onClick={handlePrevious}
          aria-label="Previous slide"
        />
      </div>

      {/* Правая кнопка слайдера с анимацией всплывания */}
      <div
        style={{
          position: 'absolute',
          right: '-24px', // Выступает за карточку на 24px (половина размера кнопки 48px)
          top: '50%',
          transform: 'translateY(-50%)',
          opacity: isHovered ? 1 : 0,
          transition: animations.transitions.popup, // 300ms, Easy In and Out
          pointerEvents: isHovered ? 'auto' : 'none',
        }}
      >
        <ButtonIconOnly
          icon={<Icon name="Chevron_Right_MD" size="M" strokeWidth="1px" />}
          type="Invers"
          size="L"
          disabled={currentSlide === totalSlides - 1}
          onClick={handleNext}
          aria-label="Next slide"
        />
      </div>
    </div>
  );
};

/**
 * Интерактивные примеры CheckBox с состоянием
 */
const CheckBoxExamples: React.FC = () => {
  const [interactiveCheckbox1, setInteractiveCheckbox1] = useState(false);
  const [interactiveCheckbox2, setInteractiveCheckbox2] = useState(true);
  const [interactiveCheckbox3, setInteractiveCheckbox3] = useState(false);
  const [interactiveText1, setInteractiveText1] = useState(false);
  const [interactiveText2, setInteractiveText2] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
      {/* Интерактивные примеры */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Интерактивные примеры (кликните для переключения)
        </h4>
        <div style={{ 
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.md,
        }}>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <CheckBox 
              checked={interactiveCheckbox1} 
              type="Default" 
              onChange={setInteractiveCheckbox1}
            />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
              Интерактивный Default ({interactiveCheckbox1 ? 'checked' : 'unchecked'})
            </span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <CheckBox 
              checked={interactiveCheckbox2} 
              type="Default" 
              onChange={setInteractiveCheckbox2}
            />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
              Интерактивный Default начальный (checked) ({interactiveCheckbox2 ? 'checked' : 'unchecked'})
            </span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <CheckBox 
              checked={interactiveCheckbox3} 
              type="Error" 
              onChange={setInteractiveCheckbox3}
            />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
              Интерактивный Error ({interactiveCheckbox3 ? 'checked' : 'unchecked'})
            </span>
          </div>
          <CheckBox.Text
            title="Интерактивный с текстом"
            description="Кликните для переключения"
            checked={interactiveText1}
            type="Default"
            onChange={setInteractiveText1}
          />
          <CheckBox.Text
            title="Интерактивный с текстом (начальный checked)"
            description={`Текущее состояние: ${interactiveText2 ? 'checked' : 'unchecked'}`}
            checked={interactiveText2}
            type="Default"
            onChange={setInteractiveText2}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Интерактивные примеры Switcher с состоянием
 */
const SwitcherExamples: React.FC = () => {
  const [interactiveSwitcher1, setInteractiveSwitcher1] = useState(false);
  const [interactiveSwitcher2, setInteractiveSwitcher2] = useState(true);
  const [interactiveSwitcher3, setInteractiveSwitcher3] = useState(false);
  const [interactiveText1, setInteractiveText1] = useState(false);
  const [interactiveText2, setInteractiveText2] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
      {/* Интерактивные примеры */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Интерактивные примеры (кликните для переключения)
        </h4>
        <div style={{ 
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.md,
        }}>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher 
              checked={interactiveSwitcher1} 
              type="Default" 
              onChange={setInteractiveSwitcher1}
            />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
              Интерактивный Default ({interactiveSwitcher1 ? 'on' : 'off'})
            </span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher 
              checked={interactiveSwitcher2} 
              type="Default" 
              onChange={setInteractiveSwitcher2}
            />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
              Интерактивный Default начальный (on) ({interactiveSwitcher2 ? 'on' : 'off'})
            </span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher 
              checked={interactiveSwitcher3} 
              type="Error" 
              onChange={setInteractiveSwitcher3}
            />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
              Интерактивный Error ({interactiveSwitcher3 ? 'on' : 'off'})
            </span>
          </div>
          <Switcher.Text
            label="Интерактивный с текстом"
            helper="Кликните для переключения"
            checked={interactiveText1}
            type="Default"
            onChange={setInteractiveText1}
          />
          <Switcher.Text
            label="Интерактивный с текстом (начальный on)"
            helper={`Текущее состояние: ${interactiveText2 ? 'on' : 'off'}`}
            checked={interactiveText2}
            type="Default"
            onChange={setInteractiveText2}
          />
        </div>
      </div>

      {/* Все типы */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Все типы (Default, Disable, Error)
        </h4>
        <div style={{ 
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.md,
        }}>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={false} type="Default" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Default (off)</span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={true} type="Default" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Default (on)</span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={false} type="Disable" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Disable (off)</span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={true} type="Disable" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Disable (on)</span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={false} type="Error" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Error (off)</span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={true} type="Error" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Error (on)</span>
          </div>
        </div>
      </div>

      {/* Все состояния */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Все состояния (Default, Hover, Active)
        </h4>
        <div style={{ 
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.md,
        }}>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={false} type="Default" state="Default" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Default state</span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={false} type="Default" state="Hover" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Hover state</span>
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
            <Switcher checked={false} type="Default" state="Active" />
            <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Active state</span>
          </div>
        </div>
      </div>

      {/* Switcher с текстом */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Switcher с текстом (Switcher.Text)
        </h4>
        <div style={{ 
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.md,
        }}>
          <Switcher.Text
            label="Enable notifications"
            checked={false}
            type="Default"
          />
          <Switcher.Text
            label="Enable notifications"
            checked={true}
            type="Default"
          />
          <Switcher.Text
            label="Enable notifications"
            helper="Get updates about your activity"
            checked={false}
            type="Default"
          />
          <Switcher.Text
            label="Enable notifications"
            helper="Get updates about your activity"
            checked={true}
            type="Default"
          />
        </div>
      </div>

      {/* Все типы с текстом */}
      <div>
        <h4 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Все типы с текстом
        </h4>
        <div style={{ 
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: borders.radius.base,
          border: `1px solid ${colors.border.light}`,
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.md,
        }}>
          <Switcher.Text
            label="Default Switcher"
            helper="Default type with text"
            checked={true}
            type="Default"
          />
          <Switcher.Text
            label="Disable Switcher"
            helper="Disable type with text"
            checked={true}
            type="Disable"
          />
          <Switcher.Text
            label="Error Switcher"
            helper="Error type with text"
            checked={true}
            type="Error"
          />
        </div>
      </div>
    </div>
  );
};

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
  if (componentId === 'avatar') {
    return [
      { name: 'size', description: 'Размер аватара в пикселях', type: '284 | 48 | 44 | 36 | 32 | 24 | 16', default: '48' },
      { name: 'src', description: 'URL изображения аватара', type: 'string', default: '-' },
      { name: 'alt', description: 'Альтернативный текст для изображения', type: 'string', default: "'Avatar'" },
      { name: 'initials', description: 'Инициалы (если нет изображения)', type: 'string', default: '-' },
      { name: 'fallback', description: 'Fallback элемент (если нет ни изображения, ни инициалов)', type: 'React.ReactNode', default: '-' },
      { name: 'onClick', description: 'Обработчик клика', type: '() => void', default: '-' },
      { name: 'className', description: 'Дополнительный CSS класс', type: 'string', default: '-' },
      { name: 'style', description: 'Дополнительные стили', type: 'React.CSSProperties', default: '-' },
      { name: 'aria-label', description: 'ARIA label для accessibility', type: 'string', default: '-' },
    ];
  }
  if (componentId === 'breadcrumbs') {
    return [
      { name: 'items', description: 'Массив элементов хлебных крошек', type: 'BreadcrumbItem[]', default: '-' },
      { name: 'showHome', description: 'Показать ли кнопку Home', type: 'boolean', default: 'true' },
      { name: 'onHomeClick', description: 'Обработчик клика по кнопке Home', type: '() => void', default: '-' },
      { name: 'homeHref', description: 'URL для кнопки Home', type: 'string', default: '-' },
      { name: 'className', description: 'Дополнительный CSS класс', type: 'string', default: '-' },
    ];
  }
  if (componentId === 'checkbox') {
    return [
      { name: 'checked', description: 'Выбран ли чекбокс', type: 'boolean', default: 'false' },
      { name: 'type', description: 'Тип чекбокса', type: "'Default' | 'Disable' | 'Multi Chose' | 'Error' | 'Success'", default: "'Default'" },
      { name: 'state', description: 'Состояние чекбокса (контролируемое)', type: "'Default' | 'Hover' | 'Active'", default: '-' },
      { name: 'disabled', description: 'Отключено ли взаимодействие', type: 'boolean', default: 'false' },
      { name: 'onChange', description: 'Обработчик изменения состояния', type: '(checked: boolean) => void', default: '-' },
      { name: 'onClick', description: 'Обработчик клика', type: '(event: React.MouseEvent<HTMLDivElement>) => void', default: '-' },
      { name: 'className', description: 'Дополнительный CSS класс', type: 'string', default: '-' },
    ];
  }
  if (componentId === 'radiobutton') {
    return [
      { name: 'checked', description: 'Выбрана ли радиокнопка', type: 'boolean', default: 'false' },
      { name: 'type', description: 'Тип радиокнопки', type: "'Default' | 'Error' | 'Disable'", default: "'Default'" },
      { name: 'disabled', description: 'Отключено ли взаимодействие', type: 'boolean', default: 'false' },
      { name: 'onChange', description: 'Обработчик изменения состояния', type: '(checked: boolean) => void', default: '-' },
      { name: 'onClick', description: 'Обработчик клика', type: '(event: React.MouseEvent<HTMLDivElement>) => void', default: '-' },
      { name: 'className', description: 'Дополнительный CSS класс', type: 'string', default: '-' },
      { name: 'title', description: 'Заголовок (для RadioButton.Text)', type: 'string', default: '-' },
      { name: 'description', description: 'Описание (для RadioButton.Text)', type: 'string', default: '-' },
    ];
  }
  if (componentId === 'switcher') {
    return [
      { name: 'checked', description: 'Включен ли switcher', type: 'boolean', default: 'false' },
      { name: 'type', description: 'Тип switcher', type: "'Default' | 'Disable' | 'Error'", default: "'Default'" },
      { name: 'state', description: 'Состояние switcher (контролируемое)', type: "'Default' | 'Hover' | 'Active'", default: '-' },
      { name: 'disabled', description: 'Отключено ли взаимодействие', type: 'boolean', default: 'false' },
      { name: 'onChange', description: 'Обработчик изменения состояния', type: '(checked: boolean) => void', default: '-' },
      { name: 'onClick', description: 'Обработчик клика', type: '(event: React.MouseEvent<HTMLDivElement>) => void', default: '-' },
      { name: 'className', description: 'Дополнительный CSS класс', type: 'string', default: '-' },
    ];
  }
  if (componentId === 'chips') {
    return [
      { name: 'text', description: 'Текст чипса (не используется для Type=Plus)', type: 'string', default: '-' },
      { name: 'active', description: 'Активное состояние', type: "'On' | 'Off'", default: "'Off'" },
      { name: 'type', description: 'Тип чипса', type: "'Default' | 'Plus' | 'Select'", default: "'Default'" },
      { name: 'state', description: 'Состояние чипса (контролируемое)', type: "'Default' | 'Hover' | 'Click' | 'Disable'", default: '-' },
      { name: 'stroke', description: 'Наличие обводки (работает только с Active=On)', type: "'On' | 'Off'", default: "'Off'" },
      { name: 'disabled', description: 'Отключить взаимодействие', type: 'boolean', default: 'false' },
      { name: 'onClose', description: 'Обработчик клика на иконку закрытия', type: '() => void', default: '-' },
      { name: 'onClick', description: 'Обработчик клика на чипс', type: '(event: React.MouseEvent<HTMLDivElement>) => void', default: '-' },
      { name: 'dropdownItems', description: 'Элементы выпадающего списка (для Type=Select)', type: 'ChipsDropdownItem[]', default: '-' },
      { name: 'onDropdownItemClick', description: 'Обработчик выбора элемента выпадающего списка', type: '(item: ChipsDropdownItem) => void', default: '-' },
      { name: 'className', description: 'Дополнительный CSS класс', type: 'string', default: '-' },
    ];
  }
  if (componentId === 'divider') {
    return [
      { name: 'orientation', description: 'Направление разделителя', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
      { name: 'className', description: 'Дополнительный CSS класс', type: 'string', default: '-' },
      { name: 'style', description: 'Дополнительные inline стили', type: 'React.CSSProperties', default: '-' },
    ];
  }
  return undefined;
};

/**
 * Получить пример кода компонента
 */
const getComponentCodeExample = (componentId: string): string | undefined => {
  if (componentId === 'button') {
    return `import { Button } from '@dstnt/components';

// Primary кнопка
<Button type="Primary" size="M">
  Primary Button
</Button>

// Вторичная кнопка
<Button type="Secondary" size="M">
  Secondary Button
</Button>

// Ghost кнопка
<Button type="Ghost" size="M">
  Ghost Button
</Button>

// Text кнопка
<Button type="Text" size="M">
  Text Button
</Button>

// Link кнопка (автоматически показывает иконку Chevron_Right_MD справа)
<Button type="Link" size="M">
  Ленинградская область
</Button>

// Link с состояниями
<Button type="Link" size="M">Default</Button>
<Button type="Link" size="M" state="hover">Hover</Button>
<Button type="Link" size="M" state="pressed">Pressed</Button>

// Все размеры
<Button type="Primary" size="S">Small</Button>
<Button type="Primary" size="M">Medium</Button>
<Button type="Primary" size="L">Large</Button>

// С иконками
<Button type="Primary" size="M" leftIcon={<Icon />}>
  Click me
</Button>

<Button type="Primary" size="M" rightIcon={<Icon />}>
  Submit
</Button>

// Disabled кнопка
<Button type="Primary" disabled>
  Disabled
</Button>

// С обработчиком
<Button type="Primary" onClick={() => console.log('Clicked!')}>
  Click me
</Button>

// Slider Buttons (кнопки для слайдера)
import { SliderButtons } from '@dstnt/components';

// Базовое использование
<SliderButtons 
  onPrevious={() => goToPrevious()} 
  onNext={() => goToNext()} 
/>

// С disabled состояниями
<SliderButtons 
  onPrevious={() => goToPrevious()} 
  onNext={() => goToNext()} 
  isPreviousDisabled={currentIndex === 0}
  isNextDisabled={currentIndex === slides.length - 1}
/>

// Пример использования с анимацией всплывания при hover
// Кнопки появляются при наведении на карточку (opacity: 0 → 1)
const [isHovered, setIsHovered] = useState(false);

<div 
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
  style={{ position: 'relative' }}
>
  {/* Контент карточки */}
  
  {/* Кнопки слайдера с анимацией */}
  <div style={{
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    opacity: isHovered ? 1 : 0,
    transition: 'opacity 300ms cubic-bezier(0.4, 0, 0.2, 1)', // 300ms, Easy In and Out
    pointerEvents: isHovered ? 'auto' : 'none',
  }}>
    <SliderButtons 
      onPrevious={handlePrevious} 
      onNext={handleNext} 
      isPreviousDisabled={currentIndex === 0}
      isNextDisabled={currentIndex === slides.length - 1}
    />
  </div>
</div>`;
  }
  if (componentId === 'avatar') {
    return `import { Avatar } from '@dstnt/components';

// С изображением
<Avatar 
  src="/path/to/avatar.jpg"
  alt="User avatar"
  size={48}
/>

// С инициалами
<Avatar 
  initials="JD"
  size={48}
/>

// С fallback
<Avatar 
  size={48}
  fallback={<Icon />}
/>

// Все размеры
<Avatar src="/avatar.jpg" size={284} />
<Avatar src="/avatar.jpg" size={48} />
<Avatar src="/avatar.jpg" size={44} />
<Avatar src="/avatar.jpg" size={36} />
<Avatar src="/avatar.jpg" size={32} />
<Avatar src="/avatar.jpg" size={24} />
<Avatar src="/avatar.jpg" size={16} />

// Интерактивный аватар
<Avatar 
  src="/avatar.jpg"
  size={48}
  onClick={() => console.log('Avatar clicked!')}
  aria-label="Open user profile"
/>`;
  }
  if (componentId === 'breadcrumbs') {
    return `import { Breadcrumbs } from '@dstnt/components';

// Базовое использование с кнопкой Home
<Breadcrumbs
  items={[
    { label: 'Главная', href: '/' },
    { label: 'Категория', href: '/category' },
    { label: 'Подкатегория', href: '/category/subcategory' },
    { label: 'Текущая страница', isCurrent: true },
  ]}
  showHome={true}
  homeHref="/"
/>

// Без кнопки Home
<Breadcrumbs
  items={[
    { label: 'Раздел', href: '/section' },
    { label: 'Подраздел', href: '/section/subsection' },
    { label: 'Страница', isCurrent: true },
  ]}
  showHome={false}
/>

// С обработчиками onClick
<Breadcrumbs
  items={[
    { label: 'Главная', onClick: () => navigate('/') },
    { label: 'Каталог', onClick: () => navigate('/catalog') },
    { label: 'Товар', isCurrent: true },
  ]}
  onHomeClick={() => navigate('/')}
/>`;
  }
  if (componentId === 'checkbox') {
    return `import { CheckBox } from '@dstnt/components';

// Базовый чекбокс
<CheckBox checked={false} type="Default" />

// Выбранный чекбокс
<CheckBox checked={true} type="Default" />

// Все типы
<CheckBox checked={false} type="Default" />
<CheckBox checked={false} type="Disable" />
<CheckBox checked={false} type="Multi Chose" />
<CheckBox checked={false} type="Error" />
<CheckBox checked={false} type="Success" />

// Чекбокс с текстом
<CheckBox.Text
  checked={false}
  title="Item Name"
  description="Description"
/>

// Чекбокс с текстом (только заголовок)
<CheckBox.Text
  checked={true}
  title="Agree to terms"
/>

// Error чекбокс
<CheckBox 
  checked={true}
  type="Error"
  state="Active"
/>

// Success чекбокс
<CheckBox 
  checked={true}
  type="Success"
/>

// Disabled чекбокс
<CheckBox 
  checked={false}
  type="Disable"
/>

// Multi Chose чекбокс
<CheckBox 
  checked={true}
  type="Multi Chose"
/>

// С обработчиком
const [checked, setChecked] = useState(false);

<CheckBox 
  checked={checked}
  onChange={(newChecked) => setChecked(newChecked)}
/>`;
  }
  if (componentId === 'radiobutton') {
    return `import { RadioButton } from '@dstnt/components';

// Базовая радиокнопка (Off, Default)
<RadioButton checked={false} type="Default" />

// Выбранная радиокнопка (On, Default)
<RadioButton checked={true} type="Default" />

// Все типы
<RadioButton checked={false} type="Default" />
<RadioButton checked={false} type="Error" />
<RadioButton checked={false} type="Disable" />

// Все варианты (Active On/Off × Type)
<RadioButton checked={false} type="Default" />
<RadioButton checked={true} type="Default" />
<RadioButton checked={false} type="Error" />
<RadioButton checked={true} type="Error" />
<RadioButton checked={false} type="Disable" />
<RadioButton checked={true} type="Disable" />

// Радиокнопка с текстом
<RadioButton.Text
  checked={false}
  title="Item Name"
  description="Description"
/>

// Радиокнопка с текстом (только заголовок)
<RadioButton.Text
  checked={true}
  title="Option 1"
/>

// Error радиокнопка
<RadioButton 
  checked={true}
  type="Error"
/>

// Disabled радиокнопка
<RadioButton 
  checked={false}
  type="Disable"
/>

// Группа радиокнопок
const [selected, setSelected] = useState('option1');

<RadioButton.Text
  checked={selected === 'option1'}
  onChange={() => setSelected('option1')}
  title="Option 1"
  description="First option"
/>
<RadioButton.Text
  checked={selected === 'option2'}
  onChange={() => setSelected('option2')}
  title="Option 2"
  description="Second option"
/>

// С обработчиком
const [checked, setChecked] = useState(false);

<RadioButton 
  checked={checked}
  onChange={(newChecked) => setChecked(newChecked)}
/>`;
  }
  if (componentId === 'switcher') {
    return `import { Switcher } from '@dstnt/components';

// Базовый switcher
<Switcher checked={false} type="Default" />

// Включенный switcher
<Switcher checked={true} type="Default" />

// Все типы
<Switcher checked={false} type="Default" />
<Switcher checked={false} type="Disable" />
<Switcher checked={false} type="Error" />

// Switcher с текстом (Toggle) - label слева
<Switcher.Text
  checked={false}
  label="Enable notifications"
  helper="Get updates about your activity"
/>

// Switcher с текстом - только helper
<Switcher.Text
  checked={true}
  helper="On"
/>

// Error switcher
<Switcher 
  checked={true}
  type="Error"
  state="Active"
/>

// Disabled switcher
<Switcher 
  checked={false}
  type="Disable"
/>

// Или через disabled prop
<Switcher 
  checked={false}
  disabled={true}
/>

// С обработчиком
const [checked, setChecked] = useState(false);

<Switcher 
  checked={checked}
  onChange={(newChecked) => setChecked(newChecked)}
/>`;
  }
  if (componentId === 'divider') {
    return `import { Divider } from '@dstnt/components';

// Горизонтальный разделитель
<Divider orientation="horizontal" />

// Вертикальный разделитель
<Divider orientation="vertical" style={{ height: '40px' }} />

// Пример использования в списке
<div style={{ display: 'flex', flexDirection: 'column' }}>
  <div>Элемент 1</div>
  <Divider orientation="horizontal" />
  <div>Элемент 2</div>
  <Divider orientation="horizontal" />
  <div>Элемент 3</div>
</div>

// Пример использования между кнопками
<div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
  <Button type="Primary">Primary</Button>
  <Divider orientation="vertical" style={{ height: '32px' }} />
  <Button type="Secondary">Secondary</Button>
</div>`;
  }
  return undefined;
};

/**
 * Рендерит компонент или заглушку
 */
const renderComponent = (componentId: string, componentName: string): React.ReactNode => {
  if (componentId === 'button') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Все типы */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
          <Button type="Primary" size="M">Primary Button</Button>
          <Button type="Secondary" size="M">Secondary Button</Button>
          <Button type="Ghost" size="M">Ghost Button</Button>
          <Button type="Text" size="M">Text Button</Button>
          <Button type="Link" size="M">Ленинградская область</Button>
        </div>
        
        {/* Link с состояниями */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            color: colors.text.primary,
            marginBottom: spacing.sm 
          }}>
            Link - Состояния
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
            <Button type="Link" size="M">Default</Button>
            <Button type="Link" size="M" state="hover">Hover</Button>
            <Button type="Link" size="M" state="pressed">Pressed</Button>
            <Button type="Link" size="M" disabled>Disabled</Button>
          </div>
        </div>
        
        {/* Link - Все размеры */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            color: colors.text.primary,
            marginBottom: spacing.sm 
          }}>
            Link - Размеры
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
            <Button type="Link" size="S">Size S</Button>
            <Button type="Link" size="M">Size M</Button>
            <Button type="Link" size="L">Size L</Button>
          </div>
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
        
        {/* Slider Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            color: colors.text.primary,
            marginBottom: spacing.sm 
          }}>
            Slider Buttons (Кнопки для слайдера)
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
            {/* Normal state */}
            <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
              <span style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary, minWidth: '150px' }}>
                Normal (обе активны):
              </span>
              <SliderButtons 
                onPrevious={() => console.log('Previous')} 
                onNext={() => console.log('Next')} 
              />
            </div>
            
            {/* Left disabled */}
            <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
              <span style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary, minWidth: '150px' }}>
                Left Disabled:
              </span>
              <SliderButtons 
                onPrevious={() => console.log('Previous')} 
                onNext={() => console.log('Next')} 
                isPreviousDisabled={true}
              />
            </div>
            
            {/* Right disabled */}
            <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
              <span style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary, minWidth: '150px' }}>
                Right Disabled:
              </span>
              <SliderButtons 
                onPrevious={() => console.log('Previous')} 
                onNext={() => console.log('Next')} 
                isNextDisabled={true}
              />
            </div>
          </div>
          
          {/* Пример использования с анимацией всплывания */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, marginTop: spacing.lg }}>
            <h4 style={{ 
              fontSize: typography.desktop.header.h6.fontSize, 
              fontWeight: 600, 
              color: colors.text.primary,
              marginBottom: spacing.sm 
            }}>
              Пример использования с анимацией всплывания
            </h4>
            <p style={{ 
              fontSize: typography.desktop.body.body200Short.fontSize, 
              color: colors.text.secondary,
              marginBottom: spacing.sm 
            }}>
              Белые кнопки используются только как всплывающие, когда при наведении на объект, они появляются
            </p>
            <p style={{ 
              fontSize: typography.desktop.caption.caption1.fontSize, 
              color: colors.text.tertiary,
              marginBottom: spacing.md 
            }}>
              Скорость - 300ms, Easy In and Out
            </p>
            
            {/* Интерактивный пример с hover */}
            <div style={{ marginBottom: spacing.lg }}>
              <p style={{ 
                fontSize: typography.desktop.body.body100Short.fontSize, 
                color: colors.text.secondary,
                marginBottom: spacing.sm 
              }}>
                Наведите на карточку - кнопки появятся с анимацией:
              </p>
              <div style={{ 
                backgroundColor: '#F9F9F9', // Фон под карточкой на странице
                padding: spacing.lg,
                borderRadius: borders.radius.base,
                display: 'inline-block',
              }}>
                <SliderButtonsWithHoverExample />
              </div>
            </div>
            
            {/* Примеры с разной прозрачностью */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
              <h5 style={{ 
                fontSize: typography.desktop.header.h6.fontSize, 
                fontWeight: 600, 
                color: colors.text.primary,
                marginBottom: spacing.sm 
              }}>
                Примеры прозрачности:
              </h5>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
                  <span style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary, minWidth: '180px' }}>
                    0% прозрачности (opacity: 0):
                  </span>
                  <div style={{ opacity: 0 }}>
                    <SliderButtons 
                      onPrevious={() => {}} 
                      onNext={() => {}} 
                    />
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
                  <span style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary, minWidth: '180px' }}>
                    40% прозрачности (opacity: 0.4):
                  </span>
                  <div style={{ opacity: 0.4 }}>
                    <SliderButtons 
                      onPrevious={() => {}} 
                      onNext={() => {}} 
                    />
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
                  <span style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary, minWidth: '180px' }}>
                    100% прозрачности (opacity: 1):
                  </span>
                  <div style={{ opacity: 1 }}>
                    <SliderButtons 
                      onPrevious={() => {}} 
                      onNext={() => {}} 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (componentId === 'accordion') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Все размеры */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все размеры (S, L)
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md, maxWidth: '500px' }}>
            <Accordion title="Item Name" description="Description" size="S">
              <div style={{ color: colors.text.secondary }}>Content here</div>
            </Accordion>
            <Accordion title="Item Name" description="Description" size="L">
              <div style={{ color: colors.text.secondary }}>Content here</div>
            </Accordion>
          </div>
        </div>

        {/* С тегом */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            С тегом
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md, maxWidth: '500px' }}>
            <Accordion title="Item Name" tag="8" size="S">
              <div style={{ color: colors.text.secondary }}>Content here</div>
            </Accordion>
            <Accordion title="Item Name" tag="Новое" size="L">
              <div style={{ color: colors.text.secondary }}>Content here</div>
            </Accordion>
          </div>
        </div>

        {/* С чекбоксами */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            С чекбоксами
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md, maxWidth: '500px' }}>
            <Accordion
              title="Фильтры"
              checkboxItems={[
                { id: '1', label: 'Все', checked: true },
                { id: '2', label: 'Вариант 1', checked: false },
                { id: '3', label: 'Вариант 2', checked: false },
              ]}
              isOpen={true}
            />
          </div>
        </div>

        {/* С чекбоксами (> 5 элементов) */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            С чекбоксами (&gt; 5 элементов)
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md, maxWidth: '500px' }}>
            <Accordion
              title="Категории"
              checkboxItems={[
                { id: '1', label: 'Все', checked: true },
                { id: '2', label: 'Категория 1', checked: false },
                { id: '3', label: 'Категория 2', checked: false },
                { id: '4', label: 'Категория 3', checked: false },
                { id: '5', label: 'Категория 4', checked: false },
                { id: '6', label: 'Категория 5', checked: false },
                { id: '7', label: 'Категория 6', checked: false },
              ]}
              isOpen={true}
            />
          </div>
        </div>
      </div>
    );
  }

  if (componentId === 'avatar') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Все размеры */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все размеры (284, 48, 44, 36, 32, 24, 16)
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.xs }}>
              <Avatar size={284} />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>284</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.xs }}>
              <Avatar size={48} />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>48</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.xs }}>
              <Avatar size={44} />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>44</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.xs }}>
              <Avatar size={36} />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>36</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.xs }}>
              <Avatar size={32} />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>32</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.xs }}>
              <Avatar size={24} />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>24</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.xs }}>
              <Avatar size={16} />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>16</span>
            </div>
          </div>
        </div>
        
        {/* С инициалами */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            С инициалами
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
            <Avatar size={48} initials="ИП" />
            <Avatar size={48} initials="АВ" />
            <Avatar size={48} initials="МК" />
            <Avatar size={48} initials="ПВ" />
          </div>
        </div>
        
        {/* Иконка User_02 (fallback, если изображение не загрузилось) */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Иконка User_02 (fallback, если изображение не загрузилось)
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md, alignItems: 'center' }}>
            <Avatar size={48} src="invalid-url.jpg" />
          </div>
        </div>
      </div>
    );
  }
  
  if (componentId === 'breadcrumbs') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Базовое использование с кнопкой Home */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            С кнопкой Home
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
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
          </div>
        </div>
        
        {/* Без кнопки Home */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Без кнопки Home
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
          }}>
            <Breadcrumbs
              items={[
                { label: 'Раздел' },
                { label: 'Подраздел' },
                { label: 'Страница', isCurrent: true },
              ]}
              showHome={false}
            />
          </div>
        </div>
        
        {/* Короткая цепочка */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Короткая цепочка
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
          }}>
            <Breadcrumbs
              items={[
                { label: 'Главная' },
                { label: 'Текущая страница', isCurrent: true },
              ]}
              showHome={true}
            />
          </div>
        </div>
      </div>
    );
  }

  if (componentId === 'checkbox') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Интерактивные примеры */}
        <CheckBoxExamples />

        {/* Все типы */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все типы (Default, Disable, Multi Chose, Error, Success)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={false} type="Default" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Default (unchecked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={true} type="Default" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Default (checked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={false} type="Disable" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Disable (unchecked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={true} type="Disable" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Disable (checked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={false} type="Multi Chose" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Multi Chose (unchecked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={true} type="Multi Chose" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Multi Chose (checked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={false} type="Error" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Error (unchecked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={true} type="Error" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Error (checked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={false} type="Success" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Success (unchecked)</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={true} type="Success" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Success (checked)</span>
            </div>
          </div>
        </div>

        {/* Все состояния */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все состояния (Default, Hover, Active)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={false} type="Default" state="Default" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Default state</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={false} type="Default" state="Hover" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Hover state</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <CheckBox checked={false} type="Default" state="Active" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Active state</span>
            </div>
          </div>
        </div>

        {/* CheckBox с текстом */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            CheckBox с текстом (CheckBox.Text)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <CheckBox.Text
              title="Item Name"
              checked={false}
              type="Default"
            />
            <CheckBox.Text
              title="Item Name"
              checked={true}
              type="Default"
            />
            <CheckBox.Text
              title="Item Name"
              description="Description"
              checked={false}
              type="Default"
            />
            <CheckBox.Text
              title="Item Name"
              description="Description"
              checked={true}
              type="Default"
            />
          </div>
        </div>

        {/* Все типы с текстом */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все типы с текстом
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <CheckBox.Text
              title="Default Checkbox"
              description="Default type with text"
              checked={true}
              type="Default"
            />
            <CheckBox.Text
              title="Disable Checkbox"
              description="Disable type with text"
              checked={true}
              type="Disable"
            />
            <CheckBox.Text
              title="Multi Chose Checkbox"
              description="Multi Chose type with text"
              checked={true}
              type="Multi Chose"
            />
            <CheckBox.Text
              title="Error Checkbox"
              description="Error type with text"
              checked={true}
              type="Error"
            />
            <CheckBox.Text
              title="Success Checkbox"
              description="Success type with text"
              checked={true}
              type="Success"
            />
          </div>
        </div>
      </div>
    );
  }

  if (componentId === 'radiobutton') {
    const [selected, setSelected] = useState('');
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Интерактивные примеры (простые без текста) */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Интерактивные примеры (кликните для переключения - проверка анимации)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton 
                checked={selected === 'radio1'} 
                type="Default" 
                onChange={(checked: boolean) => setSelected(checked ? 'radio1' : '')}
              />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
                Интерактивный Default ({selected === 'radio1' ? 'checked' : 'unchecked'})
              </span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton 
                checked={selected === 'radio2'} 
                type="Default" 
                onChange={(checked: boolean) => setSelected(checked ? 'radio2' : '')}
              />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
                Интерактивный Default ({selected === 'radio2' ? 'checked' : 'unchecked'})
              </span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton 
                checked={selected === 'radio3'} 
                type="Error" 
                onChange={(checked: boolean) => setSelected(checked ? 'radio3' : '')}
              />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>
                Интерактивный Error ({selected === 'radio3' ? 'checked' : 'unchecked'})
              </span>
            </div>
            <div style={{ 
              marginTop: spacing.md, 
              paddingTop: spacing.md, 
              borderTop: `1px solid ${colors.border.light}`,
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary 
            }}>
              Выбрано: {selected || 'ничего'} (кликните для переключения - должна быть видна анимация)
            </div>
          </div>
        </div>

        {/* Интерактивные примеры (с текстом) */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Интерактивные примеры с текстом (кликните для выбора)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <RadioButton.Text
              checked={selected === 'option1'}
              onChange={(checked: boolean) => setSelected(checked ? 'option1' : '')}
              title="Option 1"
              description="First option"
              type="Default"
            />
            <RadioButton.Text
              checked={selected === 'option2'}
              onChange={(checked: boolean) => setSelected(checked ? 'option2' : '')}
              title="Option 2"
              description="Second option"
              type="Default"
            />
            <RadioButton.Text
              checked={selected === 'option3'}
              onChange={(checked: boolean) => setSelected(checked ? 'option3' : '')}
              title="Option 3"
              description="Third option"
              type="Default"
            />
            <div style={{ 
              marginTop: spacing.md, 
              paddingTop: spacing.md, 
              borderTop: `1px solid ${colors.border.light}`,
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary 
            }}>
              Выбрано: {selected || 'ничего'}
            </div>
          </div>
        </div>

        {/* Все варианты (6 вариантов) */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все варианты (Active On/Off × Type Default/Error/Disable)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton checked={false} type="Default" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Active=Off, Type=Default</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton checked={true} type="Default" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Active=On, Type=Default</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton checked={false} type="Error" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Active=Off, Type=Error</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton checked={true} type="Error" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Active=On, Type=Error</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton checked={false} type="Disable" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Active=Off, Type=Disable</span>
            </div>
            <div style={{ display: 'flex', gap: spacing.md, alignItems: 'center' }}>
              <RadioButton checked={true} type="Disable" />
              <span style={{ fontSize: typography.desktop.body.body100Short.fontSize, color: colors.text.secondary }}>Active=On, Type=Disable</span>
            </div>
          </div>
        </div>

        {/* С текстом */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            RadioButton с текстом
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <RadioButton.Text
              title="Item Name"
              checked={false}
              type="Default"
            />
            <RadioButton.Text
              title="Item Name"
              checked={true}
              type="Default"
            />
            <RadioButton.Text
              title="Item Name"
              description="Description"
              checked={false}
              type="Default"
            />
            <RadioButton.Text
              title="Item Name"
              description="Description"
              checked={true}
              type="Default"
            />
          </div>
        </div>

        {/* Все типы с текстом */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все типы с текстом
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
          }}>
            <RadioButton.Text
              title="Default Radio Button"
              description="Default type with text"
              checked={true}
              type="Default"
            />
            <RadioButton.Text
              title="Error Radio Button"
              description="Error type with text"
              checked={true}
              type="Error"
            />
            <RadioButton.Text
              title="Disable Radio Button"
              description="Disable type with text"
              checked={true}
              type="Disable"
            />
          </div>
        </div>
      </div>
    );
  }

  if (componentId === 'switcher') {
    return <SwitcherExamples />;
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

      if (componentId === 'chips') {
        return (
          <div style={{ 
            display: 'flex',
            flexWrap: 'wrap',
            gap: spacing.md,
            alignItems: 'center',
          }}>
            <Chips text="Item Name" active="Off" type="Default" />
            <Chips type="Plus" active="Off" />
            <Chips text="Select" active="Off" type="Select" dropdownItems={[
              { id: '1', label: 'Вариант 1', selected: false },
              { id: '2', label: 'Вариант 2', selected: true },
            ]} onDropdownItemClick={() => {}} />
            <Chips text="Active" active="On" />
            <Chips text="With Border" active="On" stroke="On" />
            <Chips text="Disabled" disabled />
            <Chips text="With Close" onClose={() => {}} />
          </div>
        );
      }

  if (componentId === 'buttonicononly') {
    const [clickCount1, setClickCount1] = useState(0);
    const [clickCount2, setClickCount2] = useState(0);
    const [isActive1, setIsActive1] = useState(false);
    const [isActive2, setIsActive2] = useState(false);
    const [isActive3, setIsActive3] = useState(false);
    const [isActive4, setIsActive4] = useState(false);
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Интерактивные примеры с hover (автоматически обрабатывается компонентом) */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Интерактивные примеры (hover - наведите курсор, состояние меняется автоматически)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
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
                Primary (наведите курсор)
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
              <ButtonIconOnly 
                icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
                type="Secondary"
                size="M"
              />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
                Secondary (наведите курсор)
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
              <ButtonIconOnly 
                icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
                type="Ghost"
                size="M"
              />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
                Ghost (наведите курсор)
              </span>
            </div>
          </div>
        </div>

        {/* Интерактивные примеры с Active (toggle при клике) */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Интерактивные примеры (Active - кликните для переключения состояния)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            gap: spacing.lg,
            alignItems: 'center',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
              <ButtonIconOnly 
                icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
                type="Primary"
                size="M"
                state={isActive1 ? 'active' : 'default'}
                onClick={() => setIsActive1(!isActive1)}
              />
              <span style={{ 
                fontSize: typography.desktop.caption.caption1.fontSize, 
                color: colors.text.secondary,
                minWidth: '120px',
                textAlign: 'center'
              }}>
                Primary ({isActive1 ? 'Active' : 'Default'})
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
              <ButtonIconOnly 
                icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
                type="Secondary"
                size="M"
                state={isActive2 ? 'active' : 'default'}
                onClick={() => setIsActive2(!isActive2)}
              />
              <span style={{ 
                fontSize: typography.desktop.caption.caption1.fontSize, 
                color: colors.text.secondary,
                minWidth: '120px',
                textAlign: 'center'
              }}>
                Secondary ({isActive2 ? 'Active' : 'Default'})
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
              <ButtonIconOnly 
                icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
                type="Invers"
                size="M"
                state={isActive3 ? 'active' : 'default'}
                onClick={() => setIsActive3(!isActive3)}
              />
              <span style={{ 
                fontSize: typography.desktop.caption.caption1.fontSize, 
                color: colors.text.secondary,
                minWidth: '120px',
                textAlign: 'center'
              }}>
                Invers ({isActive3 ? 'Active' : 'Default'})
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
              <ButtonIconOnly 
                icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
                type="Ghost"
                size="M"
                state={isActive4 ? 'active' : 'default'}
                onClick={() => setIsActive4(!isActive4)}
              />
              <span style={{ 
                fontSize: typography.desktop.caption.caption1.fontSize, 
                color: colors.text.secondary,
                minWidth: '120px',
                textAlign: 'center'
              }}>
                Ghost ({isActive4 ? 'Active' : 'Default'})
              </span>
            </div>
          </div>
        </div>

        {/* Интерактивные примеры с click */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Интерактивные примеры (click - кликните на кнопку)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
            gap: spacing.lg,
            alignItems: 'center',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
              <ButtonIconOnly 
                icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
                type="Primary"
                size="M"
                onClick={() => setClickCount1(clickCount1 + 1)}
              />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
                Primary (кликов: {clickCount1})
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
              <ButtonIconOnly 
                icon={<Icon name="Close_SM" size="M" strokeWidth="2px" />}
                type="Ghost"
                size="M"
                onClick={() => setClickCount2(clickCount2 + 1)}
              />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
                Ghost (кликов: {clickCount2})
              </span>
            </div>
          </div>
        </div>

        {/* Все размеры */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все размеры (S: 24×24, M: 32×32, L: 48×48)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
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

        {/* Все типы */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все типы (Primary, Secondary, Invers, Ghost)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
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

        {/* Все состояния */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Все состояния (Default, Hover, Click, Active, Disable)
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
            display: 'flex',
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
                Hover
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
                Click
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
                disabled
              />
              <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.text.secondary }}>
                Disable
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (componentId === 'divider') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        {/* Горизонтальный разделитель */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Горизонтальный разделитель
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
          }}>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: spacing.md,
            }}>
              <div style={{ 
                padding: spacing.md, 
                backgroundColor: colors.light.pagePrimary,
                borderRadius: borders.radius.sm,
              }}>
                Контент выше
              </div>
              <Divider orientation="horizontal" />
              <div style={{ 
                padding: spacing.md, 
                backgroundColor: colors.light.pagePrimary,
                borderRadius: borders.radius.sm,
              }}>
                Контент ниже
              </div>
            </div>
          </div>
        </div>

        {/* Вертикальный разделитель */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Вертикальный разделитель
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
          }}>
            <div style={{ 
              display: 'flex', 
              gap: spacing.md,
              alignItems: 'center',
            }}>
              <div style={{ 
                padding: spacing.md, 
                backgroundColor: colors.light.pagePrimary,
                borderRadius: borders.radius.sm,
              }}>
                Контент слева
              </div>
              <Divider orientation="vertical" style={{ height: '40px' }} />
              <div style={{ 
                padding: spacing.md, 
                backgroundColor: colors.light.pagePrimary,
                borderRadius: borders.radius.sm,
              }}>
                Контент справа
              </div>
            </div>
          </div>
        </div>

        {/* Примеры использования */}
        <div>
          <h4 style={{ 
            fontSize: typography.desktop.header.h6.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.md, 
            color: colors.text.primary 
          }}>
            Примеры использования
          </h4>
          <div style={{ 
            padding: spacing.xl,
            backgroundColor: colors.static.white,
            borderRadius: borders.radius.base,
            border: `1px solid ${colors.border.light}`,
          }}>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: spacing.lg,
            }}>
              {/* Горизонтальные разделители между элементами списка */}
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 0,
                backgroundColor: colors.light.pagePrimary,
                borderRadius: borders.radius.sm,
                padding: spacing.sm,
              }}>
                <div style={{ padding: spacing.sm }}>Элемент 1</div>
                <Divider orientation="horizontal" />
                <div style={{ padding: spacing.sm }}>Элемент 2</div>
                <Divider orientation="horizontal" />
                <div style={{ padding: spacing.sm }}>Элемент 3</div>
              </div>

              {/* Вертикальные разделители между кнопками */}
              <div style={{ 
                display: 'flex', 
                gap: spacing.sm,
                alignItems: 'center',
                backgroundColor: colors.light.pagePrimary,
                borderRadius: borders.radius.sm,
                padding: spacing.sm,
              }}>
                <Button type="Primary" size="M">Primary</Button>
                <Divider orientation="vertical" style={{ height: '32px' }} />
                <Button type="Secondary" size="M">Secondary</Button>
                <Divider orientation="vertical" style={{ height: '32px' }} />
                <Button type="Ghost" size="M">Ghost</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return <ComponentPlaceholder name={componentName} />;
};

export const ComponentPage: React.FC<ComponentPageProps> = ({ componentId }) => {
  const component = componentsConfig.find(comp => comp.id === componentId);
  const [isCodeOpen, setIsCodeOpen] = useState(false);

  if (!component) {
    return (
      <div style={{ maxWidth: '1000px' }}>
        <h2 style={{ 
          fontSize: typography.desktop.header.h3.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Компонент не найден
        </h2>
        <p style={{ color: colors.text.secondary }}>
          Компонент с ID "{componentId}" не существует.
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px' }}>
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
          {component.name}
        </h1>
        <a 
          href={component.figmaUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: typography.desktop.body.body100Short.fontSize,
            color: colors.primary.default,
            textDecoration: 'none',
            padding: `${spacing.xs} ${spacing.sm}`,
            borderRadius: spacing.xs,
            backgroundColor: colors.info.light,
          }}
        >
          View in Figma
        </a>
      </div>

      {/* Описание */}
      {component.description && (
        <p style={{
          fontSize: typography.desktop.body.body200Long.fontSize,
          lineHeight: typography.desktop.body.body200Long.lineHeight,
          color: colors.text.secondary,
          marginBottom: spacing.xl,
        }}>
          {component.description}
        </p>
      )}

      {/* Варианты */}
      <div style={{
        padding: spacing.xl,
        backgroundColor: colors.static.white,
        borderRadius: spacing.sm,
        border: `1px solid ${colors.border.light}`,
        marginBottom: spacing.xl,
      }}>
        {renderComponent(component.id, component.name)}
      </div>

      {/* Конструктор (без сворачивания для button, buttonicononly, avatar, accordion и chips) */}
      {(componentId === 'button' || componentId === 'buttonicononly' || componentId === 'avatar' || componentId === 'accordion' || componentId === 'chips') && (
        <div style={{ marginBottom: spacing.xl }}>
          <ComponentBuilderWithoutCollapse componentId={componentId} />
        </div>
      )}

      {/* Параметры */}
      {getComponentParameters(component.id) && (
        <div style={{ marginBottom: spacing.lg }}>
          <h3 style={{
            fontSize: typography.desktop.header.h6.fontSize,
            fontWeight: 600,
            color: colors.text.primary,
            marginBottom: spacing.md,
          }}>
            Параметры
          </h3>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: typography.desktop.body.body100Short.fontSize,
          }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Параметр</th>
                <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Описание</th>
                <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Тип</th>
                <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>По умолчанию</th>
              </tr>
            </thead>
            <tbody>
              {getComponentParameters(component.id)!.map((param, index) => (
                <tr key={index} style={{ borderBottom: index < getComponentParameters(component.id)!.length - 1 ? `1px solid ${colors.border.light}` : 'none' }}>
                  <td style={{ padding: spacing.sm, color: colors.text.primary }}><code>{param.name}</code></td>
                  <td style={{ padding: spacing.sm, color: colors.text.secondary }}>{param.description}</td>
                  <td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>{param.type}</code></td>
                  <td style={{ padding: spacing.sm, color: colors.text.secondary }}>{param.default || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Показать код */}
      {/* Параметры для accordion */}
      {componentId === 'accordion' && (
        <div style={{ marginBottom: spacing.lg }}>
          <h3 style={{
            fontSize: typography.desktop.header.h6.fontSize,
            fontWeight: 600,
            color: colors.text.primary,
            marginBottom: spacing.md,
          }}>
            Параметры
          </h3>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: typography.desktop.body.body100Short.fontSize,
          }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Параметр</th>
                <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Описание</th>
                <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Тип</th>
                <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>По умолчанию</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'title', description: 'Заголовок аккордеона', type: 'string', default: '-' },
                { name: 'description', description: 'Описание под заголовком', type: 'string', default: '-' },
                { name: 'tag', description: 'Тег в заголовке', type: 'string | React.ReactNode', default: '-' },
                { name: 'size', description: 'Размер аккордеона', type: "'S' | 'L'", default: "'S'" },
                { name: 'open', description: 'Открыт ли аккордеон (неуправляемый)', type: "'On' | 'Off'", default: "'Off'" },
                { name: 'isOpen', description: 'Контролируемое состояние открытости', type: 'boolean', default: '-' },
                { name: 'onToggle', description: 'Callback при изменении состояния открытости', type: '(isOpen: boolean) => void', default: '-' },
                { name: 'state', description: 'Состояние компонента (контролируемое)', type: "'Normal' | 'Hover' | 'Click'", default: '-' },
                { name: 'checkboxItems', description: 'Список чекбоксов', type: 'AccordionCheckboxItem[]', default: '-' },
                { name: 'onCheckboxChange', description: 'Callback при изменении состояния чекбоксов', type: '(items: AccordionCheckboxItem[]) => void', default: '-' },
                { name: 'showSlider', description: 'Показывать ли слайдер (автоматически при > 5 элементов)', type: 'boolean', default: '-' },
                { name: 'children', description: 'Контент аккордеона', type: 'React.ReactNode', default: '-' },
              ].map((param, index) => (
                <tr key={index} style={{ borderBottom: index < 11 ? `1px solid ${colors.border.light}` : 'none' }}>
                  <td style={{ padding: spacing.sm, color: colors.text.primary }}><code>{param.name}</code></td>
                  <td style={{ padding: spacing.sm, color: colors.text.secondary }}>{param.description}</td>
                  <td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>{param.type}</code></td>
                  <td style={{ padding: spacing.sm, color: colors.text.secondary }}>{param.default || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Пример кода для accordion */}
      {componentId === 'accordion' && (
        <div>
          <button
            onClick={() => setIsCodeOpen(!isCodeOpen)}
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
            <span>Показать код</span>
            <span style={{
              transform: isCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
            }}>▼</span>
          </button>

          {isCodeOpen && (
            <div style={{
              marginTop: spacing.sm,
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
                <code>{`import { Accordion } from '@dstnt/components';

// Базовый аккордеон
<Accordion 
  title="Item Name" 
  description="Description"
  size="S"
>
  <div>Content here</div>
</Accordion>

// С тегом
<Accordion 
  title="Item Name"
  tag="8"
  size="L"
>
  <div>Content here</div>
</Accordion>

// Управляемый аккордеон
const [isOpen, setIsOpen] = useState(false);

<Accordion 
  title="Item Name"
  isOpen={isOpen}
  onToggle={setIsOpen}
>
  <div>Content here</div>
</Accordion>

// С чекбоксами
<Accordion
  title="Фильтры"
  checkboxItems={[
    { id: '1', label: 'Все', checked: true },
    { id: '2', label: 'Вариант 1', checked: false },
    { id: '3', label: 'Вариант 2', checked: false },
  ]}
  onCheckboxChange={(items) => console.log(items)}
/>

// С чекбоксами и слайдером (> 5 элементов)
<Accordion
  title="Категории"
  checkboxItems={[
    { id: '1', label: 'Все', checked: true },
    { id: '2', label: 'Категория 1', checked: false },
    { id: '3', label: 'Категория 2', checked: false },
    { id: '4', label: 'Категория 3', checked: false },
    { id: '5', label: 'Категория 4', checked: false },
    { id: '6', label: 'Категория 5', checked: false },
    { id: '7', label: 'Категория 6', checked: false },
  ]}
  onCheckboxChange={(items) => console.log(items)}
/>`}</code>
              </pre>
            </div>
          )}
        </div>
      )}

      {getComponentCodeExample(component.id) && (
        <div>
          <button
            onClick={() => setIsCodeOpen(!isCodeOpen)}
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
            <span>Показать код</span>
            <span style={{
              transform: isCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
            }}>▼</span>
          </button>

          {isCodeOpen && (
            <div style={{
              marginTop: spacing.sm,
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
                <code>{getComponentCodeExample(component.id)}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

