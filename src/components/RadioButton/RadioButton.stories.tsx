/**
 * @fileoverview Storybook stories для компонента RadioButton
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RadioButton } from './RadioButton';

const meta: Meta<typeof RadioButton> = {
  title: 'Components/RadioButton',
  component: RadioButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Радиокнопка с поддержкой разных типов и состояний. Поддерживает 6 вариантов: Active (On/Off) × Type (Default/Error/Disable).',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Выбрана ли радиокнопка',
    },
    type: {
      control: 'select',
      options: ['Default', 'Error', 'Disable'],
      description: 'Тип радиокнопки',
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
type Story = StoryObj<typeof RadioButton>;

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

// Все варианты (6 вариантов)
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} type="Default" />
        <span>Active=Off, Type=Default</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} type="Default" />
        <span>Active=On, Type=Default</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} type="Error" />
        <span>Active=Off, Type=Error</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} type="Error" />
        <span>Active=On, Type=Error</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} type="Disable" />
        <span>Active=Off, Type=Disable</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} type="Disable" />
        <span>Active=On, Type=Disable</span>
      </div>
    </div>
  ),
};

// Все типы
export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} type="Default" />
        <span>Default (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} type="Default" />
        <span>Default (checked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} type="Error" />
        <span>Error (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} type="Error" />
        <span>Error (checked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} type="Disable" />
        <span>Disable (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} type="Disable" />
        <span>Disable (checked)</span>
      </div>
    </div>
  ),
};

// Все состояния Active
export const AllActiveStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} type="Default" />
        <span>Active=Off (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} type="Default" />
        <span>Active=On (checked)</span>
      </div>
    </div>
  ),
};

// Disabled
export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} disabled={true} />
        <span>Disabled (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} disabled={true} />
        <span>Disabled (checked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={false} type="Disable" />
        <span>Disable type (unchecked)</span>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <RadioButton checked={true} type="Disable" />
        <span>Disable type (checked)</span>
      </div>
    </div>
  ),
};

// С текстом (RadioButton.Text)
export const WithText: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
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
  ),
};

// Все типы с текстом
export const AllTypesWithText: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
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
  ),
};

// Все варианты с текстом
export const AllVariantsWithText: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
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
      <RadioButton.Text
        title="Item Name"
        description="Description"
        checked={false}
        type="Error"
      />
      <RadioButton.Text
        title="Item Name"
        description="Description"
        checked={true}
        type="Error"
      />
      <RadioButton.Text
        title="Item Name"
        description="Description"
        checked={false}
        type="Disable"
      />
      <RadioButton.Text
        title="Item Name"
        description="Description"
        checked={true}
        type="Disable"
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
        <RadioButton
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
      <RadioButton.Text
        title="Agree to terms and conditions"
        description="I accept the terms and conditions"
        checked={checked}
        onChange={setChecked}
        type="Default"
      />
    );
  },
};

// Группа радиокнопок
export const RadioGroup: Story = {
  render: () => {
    const [selected, setSelected] = React.useState('option1');
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <RadioButton.Text
          checked={selected === 'option1'}
          onChange={() => setSelected('option1')}
          title="Option 1"
          description="First option"
          type="Default"
        />
        <RadioButton.Text
          checked={selected === 'option2'}
          onChange={() => setSelected('option2')}
          title="Option 2"
          description="Second option"
          type="Default"
        />
        <RadioButton.Text
          checked={selected === 'option3'}
          onChange={() => setSelected('option3')}
          title="Option 3"
          description="Third option"
          type="Default"
        />
      </div>
    );
  },
};

// Группа радиокнопок с Error
export const RadioGroupWithError: Story = {
  render: () => {
    const [selected, setSelected] = React.useState('option1');
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <RadioButton.Text
          checked={selected === 'option1'}
          onChange={() => setSelected('option1')}
          title="Option 1"
          description="First option"
          type="Default"
        />
        <RadioButton.Text
          checked={selected === 'option2'}
          onChange={() => setSelected('option2')}
          title="Option 2"
          description="Second option with error"
          type="Error"
        />
        <RadioButton.Text
          checked={selected === 'option3'}
          onChange={() => setSelected('option3')}
          title="Option 3"
          description="Third option"
          type="Default"
        />
      </div>
    );
  },
};

