/**
 * @fileoverview Тесты для компонента RadioButton
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { RadioButton } from './RadioButton';

describe('RadioButton', () => {
  describe('Базовый функционал', () => {
    it('должен рендериться без ошибок', () => {
      render(<RadioButton />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
    });

    it('должен иметь правильный aria-checked атрибут', () => {
      const { rerender } = render(<RadioButton checked={false} />);
      let radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-checked', 'false');

      rerender(<RadioButton checked={true} />);
      radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-checked', 'true');
    });

    it('должен вызывать onChange при клике', () => {
      const handleChange = jest.fn();
      render(<RadioButton checked={false} onChange={handleChange} />);
      
      const radio = screen.getByRole('radio');
      fireEvent.click(radio);
      
      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('должен вызывать onClick при клике', () => {
      const handleClick = jest.fn();
      render(<RadioButton checked={false} onClick={handleClick} />);
      
      const radio = screen.getByRole('radio');
      fireEvent.click(radio);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('не должен вызывать onChange если disabled', () => {
      const handleChange = jest.fn();
      render(<RadioButton checked={false} disabled={true} onChange={handleChange} />);
      
      const radio = screen.getByRole('radio');
      fireEvent.click(radio);
      
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('не должен вызывать onChange если type="Disable"', () => {
      const handleChange = jest.fn();
      render(<RadioButton checked={false} type="Disable" onChange={handleChange} />);
      
      const radio = screen.getByRole('radio');
      fireEvent.click(radio);
      
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe('Типы радиокнопки', () => {
    it('должен рендериться с типом Default', () => {
      render(<RadioButton type="Default" />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
    });

    it('должен рендериться с типом Error', () => {
      render(<RadioButton type="Error" />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
    });

    it('должен рендериться с типом Disable', () => {
      render(<RadioButton type="Disable" />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
      expect(radio).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('Состояния Active', () => {
    it('должен рендериться с Active=Off (checked=false)', () => {
      render(<RadioButton checked={false} type="Default" />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
      expect(radio).toHaveAttribute('aria-checked', 'false');
    });

    it('должен рендериться с Active=On (checked=true)', () => {
      render(<RadioButton checked={true} type="Default" />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
      expect(radio).toHaveAttribute('aria-checked', 'true');
    });
  });

  describe('Доступность', () => {
    it('должен иметь role="radio"', () => {
      render(<RadioButton />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
    });

    it('должен иметь aria-disabled для disabled', () => {
      const { rerender } = render(<RadioButton disabled={false} />);
      let radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-disabled', 'false');

      rerender(<RadioButton disabled={true} />);
      radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-disabled', 'true');
    });

    it('должен иметь aria-disabled для type="Disable"', () => {
      render(<RadioButton type="Disable" />);
      const radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-disabled', 'true');
    });

    it('должен иметь tabIndex=-1 для disabled', () => {
      render(<RadioButton disabled={true} />);
      const radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('tabIndex', '-1');
    });

    it('должен иметь tabIndex=0 для enabled', () => {
      render(<RadioButton disabled={false} />);
      const radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('tabIndex', '0');
    });
  });

  describe('Клавиатурная навигация', () => {
    it('должен вызывать onChange при нажатии Enter', () => {
      const handleChange = jest.fn();
      render(<RadioButton checked={false} onChange={handleChange} />);
      
      const radio = screen.getByRole('radio');
      fireEvent.keyDown(radio, { key: 'Enter', code: 'Enter' });
      
      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('должен вызывать onChange при нажатии Space', () => {
      const handleChange = jest.fn();
      render(<RadioButton checked={false} onChange={handleChange} />);
      
      const radio = screen.getByRole('radio');
      fireEvent.keyDown(radio, { key: ' ', code: 'Space' });
      
      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('не должен вызывать onChange при нажатии других клавиш', () => {
      const handleChange = jest.fn();
      render(<RadioButton checked={false} onChange={handleChange} />);
      
      const radio = screen.getByRole('radio');
      fireEvent.keyDown(radio, { key: 'ArrowDown', code: 'ArrowDown' });
      
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('не должен вызывать onChange при нажатии Enter если disabled', () => {
      const handleChange = jest.fn();
      render(<RadioButton checked={false} disabled={true} onChange={handleChange} />);
      
      const radio = screen.getByRole('radio');
      fireEvent.keyDown(radio, { key: 'Enter', code: 'Enter' });
      
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe('Все варианты', () => {
    it('должен рендериться во всех 6 вариантах', () => {
      // Active=Off, Type=Default
      const { rerender } = render(<RadioButton checked={false} type="Default" />);
      expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'false');

      // Active=On, Type=Default
      rerender(<RadioButton checked={true} type="Default" />);
      expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'true');

      // Active=Off, Type=Error
      rerender(<RadioButton checked={false} type="Error" />);
      expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'false');

      // Active=On, Type=Error
      rerender(<RadioButton checked={true} type="Error" />);
      expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'true');

      // Active=Off, Type=Disable
      rerender(<RadioButton checked={false} type="Disable" />);
      expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'false');
      expect(screen.getByRole('radio')).toHaveAttribute('aria-disabled', 'true');

      // Active=On, Type=Disable
      rerender(<RadioButton checked={true} type="Disable" />);
      expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'true');
      expect(screen.getByRole('radio')).toHaveAttribute('aria-disabled', 'true');
    });
  });
});

describe('RadioButton.Text', () => {
  describe('Базовый функционал', () => {
    it('должен рендериться без ошибок', () => {
      render(<RadioButton.Text title="Test Title" />);
      expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('должен показывать заголовок', () => {
      render(<RadioButton.Text title="Item Name" />);
      expect(screen.getByText('Item Name')).toBeInTheDocument();
    });

    it('должен показывать описание если передано', () => {
      render(<RadioButton.Text title="Item Name" description="Description" />);
      expect(screen.getByText('Item Name')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
    });

    it('не должен показывать описание если не передано', () => {
      render(<RadioButton.Text title="Item Name" />);
      expect(screen.getByText('Item Name')).toBeInTheDocument();
      expect(screen.queryByText('Description')).not.toBeInTheDocument();
    });

    it('должен вызывать onChange при клике', () => {
      const handleChange = jest.fn();
      render(
        <RadioButton.Text 
          title="Item Name" 
          checked={false} 
          onChange={handleChange} 
        />
      );
      
      const container = screen.getByRole('radio').closest('div');
      if (container) {
        fireEvent.click(container);
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(true);
      }
    });

    it('не должен вызывать onChange если disabled', () => {
      const handleChange = jest.fn();
      render(
        <RadioButton.Text 
          title="Item Name" 
          checked={false} 
          disabled={true}
          onChange={handleChange} 
        />
      );
      
      const container = screen.getByRole('radio').closest('div');
      if (container) {
        fireEvent.click(container);
        expect(handleChange).not.toHaveBeenCalled();
      }
    });
  });

  describe('Доступность', () => {
    it('должен иметь role="radio"', () => {
      render(<RadioButton.Text title="Test Title" />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
    });

    it('должен иметь правильный aria-checked', () => {
      const { rerender } = render(
        <RadioButton.Text title="Test Title" checked={false} />
      );
      let radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-checked', 'false');

      rerender(<RadioButton.Text title="Test Title" checked={true} />);
      radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-checked', 'true');
    });

    it('должен иметь aria-disabled для disabled', () => {
      const { rerender } = render(
        <RadioButton.Text title="Test Title" disabled={false} />
      );
      let radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-disabled', 'false');

      rerender(<RadioButton.Text title="Test Title" disabled={true} />);
      radio = screen.getByRole('radio');
      expect(radio).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('Клавиатурная навигация', () => {
    it('должен вызывать onChange при нажатии Enter', () => {
      const handleChange = jest.fn();
      render(
        <RadioButton.Text 
          title="Test Title" 
          checked={false} 
          onChange={handleChange} 
        />
      );
      
      const container = screen.getByRole('radio').closest('div');
      if (container) {
        fireEvent.keyDown(container, { key: 'Enter', code: 'Enter' });
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(true);
      }
    });

    it('должен вызывать onChange при нажатии Space', () => {
      const handleChange = jest.fn();
      render(
        <RadioButton.Text 
          title="Test Title" 
          checked={false} 
          onChange={handleChange} 
        />
      );
      
      const container = screen.getByRole('radio').closest('div');
      if (container) {
        fireEvent.keyDown(container, { key: ' ', code: 'Space' });
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(true);
      }
    });
  });
});

