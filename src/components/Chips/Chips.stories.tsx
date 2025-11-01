/**
 * @fileoverview Storybook stories для компонента Chips
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Chips } from './Chips';

const meta: Meta<typeof Chips> = {
  title: 'Components/Chips',
  component: Chips,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Чипс для фильтров и тегов. Можно использовать как фильтры или как дополнительный ряд чипсов на странице. Поддерживает варианты через комбинацию свойств: Active (On/Off), Type (Default/Plus/Select/Avatar), State (Default/Hover/Click/Disable), Stroke (On/Off). Для Type=Select поддерживается выпадающий список. Для Type=Avatar поддерживается отображение аватара пользователя.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Текст чипса (не используется для Type=Plus)',
    },
    active: {
      control: 'select',
      options: ['On', 'Off'],
      description: 'Активное состояние',
    },
    type: {
      control: 'select',
      options: ['Default', 'Plus', 'Select', 'Avatar'],
      description: 'Тип чипса',
    },
    state: {
      control: 'select',
      options: ['Default', 'Hover', 'Click', 'Disable'],
      description: 'Состояние чипса (контролируемое)',
    },
    stroke: {
      control: 'select',
      options: ['On', 'Off'],
      description: 'Наличие обводки (работает только с Active=On)',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключить взаимодействие',
    },
    onClose: {
      action: 'closed',
      description: 'Обработчик клика на иконку закрытия',
    },
    onClick: {
      action: 'clicked',
      description: 'Обработчик клика на чипс',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Chips>;

// Базовые примеры
export const Default: Story = {
  args: {
    text: 'Item Name',
    active: 'Off',
    type: 'Default',
  },
};

export const Active: Story = {
  args: {
    text: 'Active Item',
    active: 'On',
    type: 'Default',
  },
};

export const WithClose: Story = {
  args: {
    text: 'Removable',
    active: 'Off',
    type: 'Default',
    onClose: () => {},
  },
};

export const PlusType: Story = {
  args: {
    type: 'Plus',
    active: 'Off',
  },
};

export const AvatarType: Story = {
  args: {
    text: 'User Name',
    type: 'Avatar',
    active: 'Off',
    avatar: { src: '/avatar.jpg', alt: 'User' },
    onClose: () => {},
  },
};

// Все варианты Active=Off
export const ActiveOffVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Default" active="Off" type="Default" />
        <span>Active=Off, Type=Default, State=Default</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Plus" type="Plus" active="Off" />
        <span>Active=Off, Type=Plus, Stroke=Off</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Avatar" type="Avatar" active="Off" avatar={{ src: '/avatar.jpg', alt: 'User' }} />
        <span>Active=Off, Type=Avatar</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Hover" active="Off" state="Hover" />
        <span>Active=Off, Type=Default, State=Hover</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Click" active="Off" state="Click" />
        <span>Active=Off, Type=Default, State=Click</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Disabled" active="Off" disabled />
        <span>Active=Off, Type=Default, State=Disable</span>
      </div>
    </div>
  ),
};

// Все варианты Active=On
export const ActiveOnVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Default" active="On" stroke="Off" />
        <span>Active=On, Type=Default, Stroke=Off</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="With Border" active="On" stroke="On" />
        <span>Active=On, Type=Default, Stroke=On</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Hover" active="On" state="Hover" stroke="Off" />
        <span>Active=On, Type=Default, State=Hover, Stroke=Off</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Hover Border" active="On" state="Hover" stroke="On" />
        <span>Active=On, Type=Default, State=Hover, Stroke=On</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Click" active="On" state="Click" stroke="Off" />
        <span>Active=On, Type=Default, State=Click, Stroke=Off</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Chips text="Click Border" active="On" state="Click" stroke="On" />
        <span>Active=On, Type=Default, State=Click, Stroke=On</span>
      </div>
    </div>
  ),
};

// Примеры использования
export const Filters: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      <Chips text="Category 1" active="On" onClose={() => {}} />
      <Chips text="Category 2" active="Off" onClose={() => {}} />
      <Chips text="Category 3" active="On" stroke="On" onClose={() => {}} />
      <Chips type="Plus" />
    </div>
  ),
};

export const Tags: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      <Chips text="React" active="Off" />
      <Chips text="TypeScript" active="Off" />
      <Chips text="Design System" active="On" />
      <Chips text="Figma" active="Off" />
    </div>
  ),
};

