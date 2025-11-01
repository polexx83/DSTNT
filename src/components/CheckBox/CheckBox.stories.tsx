/**
 * @fileoverview Storybook stories для компонента CheckBox
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { CheckBox } from './CheckBox';

const meta: Meta<typeof CheckBox> = {
  title: 'Components/CheckBox',
  component: CheckBox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Чекбокс с поддержкой разных типов и состояний. Поддерживает 10 вариантов: State × Type.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Выбран ли чекбокс',
    },
    type: {
      control: 'select',
      options: ['Default', 'Disable', 'Multi Chose', 'Error', 'Success'],
      description: 'Тип чекбокса',
    },
    state: {
      control: 'select',
      options: ['Default', 'Hover', 'Active'],
      description: 'Состояние чекбокса (контролируемое)',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключено ли взаимодействие',
    },
    onChange: {
      action: 'changed',
      description: 'Обработчик изменения состояния',
    },
    onClick: {
      action: 'clicked',
      description: 'Обработчик клика',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CheckBox>;

// Базовые примеры
export const Default: Story = {
  args: {
    checked: false,
    type: 'Default',
  },
};

export const Checked: Story = {
  args: {
    checked: true,
    type: 'Default',
  },
};

// Все типы
export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Default" />
        <span>Default (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={true} type="Default" />
        <span>Default (checked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Disable" />
        <span>Disable (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={true} type="Disable" />
        <span>Disable (checked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Multi Chose" />
        <span>Multi Chose (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={true} type="Multi Chose" />
        <span>Multi Chose (checked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Error" />
        <span>Error (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={true} type="Error" />
        <span>Error (checked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Success" />
        <span>Success (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={true} type="Success" />
        <span>Success (checked)</span>
      </div>
    </div>
  ),
};

// Все состояния
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Default" state="Default" />
        <span>Default state</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Default" state="Hover" />
        <span>Hover state</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Default" state="Active" />
        <span>Active state</span>
      </div>
    </div>
  ),
};

// Disabled
export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} disabled={true} />
        <span>Disabled (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={true} disabled={true} />
        <span>Disabled (checked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={false} type="Disable" />
        <span>Disable type (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <CheckBox checked={true} type="Disable" />
        <span>Disable type (checked)</span>
      </div>
    </div>
  ),
};

// С текстом (CheckBox.Text)
export const WithText: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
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
  ),
};

// Все типы с текстом
export const AllTypesWithText: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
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
  ),
};

// Интерактивный пример
export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(false);
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <CheckBox
          checked={checked}
          onChange={setChecked}
          type="Default"
        />
        <span>Checked: {checked ? 'Yes' : 'No'}</span>
      </div>
    );
  },
};

// Интерактивный с текстом
export const InteractiveWithText: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(false);
    
    return (
      <CheckBox.Text
        title="Agree to terms and conditions"
        description="I accept the terms and conditions"
        checked={checked}
        onChange={setChecked}
        type="Default"
      />
    );
  },
};

