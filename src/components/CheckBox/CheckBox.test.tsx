/**
 * @fileoverview Тесты для компонента CheckBox
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { CheckBox } from './CheckBox';

describe('CheckBox', () => {
  describe('Базовый функционал', () => {
    it('должен рендериться без ошибок', () => {
      render(<CheckBox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('должен иметь правильный aria-checked атрибут', () => {
      const { rerender } = render(<CheckBox checked={false} />);
      let checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-checked', 'false');

      rerender(<CheckBox checked={true} />);
      checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-checked', 'true');
    });

    it('должен вызывать onChange при клике', () => {
      const handleChange = jest.fn();
      render(<CheckBox checked={false} onChange={handleChange} />);
      
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);
      
      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('должен вызывать onClick при клике', () => {
      const handleClick = jest.fn();
      render(<CheckBox checked={false} onClick={handleClick} />);
      
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('не должен вызывать onChange если disabled', () => {
      const handleChange = jest.fn();
      render(<CheckBox checked={false} disabled={true} onChange={handleChange} />);
      
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);
      
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('не должен вызывать onChange если type="Disable"', () => {
      const handleChange = jest.fn();
      render(<CheckBox checked={false} type="Disable" onChange={handleChange} />);
      
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);
      
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe('Типы чекбокса', () => {
    it('должен рендериться с типом Default', () => {
      render(<CheckBox type="Default" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('должен рендериться с типом Disable', () => {
      render(<CheckBox type="Disable" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).toHaveAttribute('aria-disabled', 'true');
    });

    it('должен рендериться с типом Multi Chose', () => {
      render(<CheckBox type="Multi Chose" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('должен рендериться с типом Error', () => {
      render(<CheckBox type="Error" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('должен рендериться с типом Success', () => {
      render(<CheckBox type="Success" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });
  });

  describe('Состояния чекбокса', () => {
    it('должен рендериться с состоянием Default', () => {
      render(<CheckBox state="Default" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('должен рендериться с состоянием Hover', () => {
      render(<CheckBox state="Hover" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('должен рендериться с состоянием Active', () => {
      render(<CheckBox state="Active" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });
  });

  describe('Доступность', () => {
    it('должен иметь role="checkbox"', () => {
      render(<CheckBox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('должен иметь aria-disabled для disabled', () => {
      const { rerender } = render(<CheckBox disabled={false} />);
      let checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-disabled', 'false');

      rerender(<CheckBox disabled={true} />);
      checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-disabled', 'true');
    });

    it('должен иметь aria-disabled для type="Disable"', () => {
      render(<CheckBox type="Disable" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-disabled', 'true');
    });

    it('должен иметь tabIndex=-1 для disabled', () => {
      render(<CheckBox disabled={true} />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('tabIndex', '-1');
    });

    it('должен иметь tabIndex=0 для enabled', () => {
      render(<CheckBox disabled={false} />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('tabIndex', '0');
    });
  });

  describe('Иконка', () => {
    it('должен показывать иконку когда checked=true', () => {
      render(<CheckBox checked={true} />);
      // Иконка рендерится через компонент Icon, проверяем что она есть
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
      // Проверяем что внутри есть SVG (иконка Check)
      expect(checkbox.querySelector('svg')).toBeInTheDocument();
    });

    it('не должен показывать иконку когда checked=false', () => {
      render(<CheckBox checked={false} />);
      const checkbox = screen.getByRole('checkbox');
      // Иконка не должна быть внутри
      const svg = checkbox.querySelector('svg');
      expect(svg).not.toBeInTheDocument();
    });
  });
});

describe('CheckBox.Text', () => {
  describe('Базовый функционал', () => {
    it('должен рендериться без ошибок', () => {
      render(<CheckBox.Text title="Test Title" />);
      expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('должен показывать заголовок', () => {
      render(<CheckBox.Text title="Item Name" />);
      expect(screen.getByText('Item Name')).toBeInTheDocument();
    });

    it('должен показывать описание если передано', () => {
      render(<CheckBox.Text title="Item Name" description="Description" />);
      expect(screen.getByText('Item Name')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
    });

    it('не должен показывать описание если не передано', () => {
      render(<CheckBox.Text title="Item Name" />);
      expect(screen.getByText('Item Name')).toBeInTheDocument();
      expect(screen.queryByText('Description')).not.toBeInTheDocument();
    });

    it('должен вызывать onChange при клике', () => {
      const handleChange = jest.fn();
      render(
        <CheckBox.Text 
          title="Item Name" 
          checked={false} 
          onChange={handleChange} 
        />
      );
      
      const container = screen.getByRole('checkbox').closest('div');
      if (container) {
        fireEvent.click(container);
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(true);
      }
    });

    it('не должен вызывать onChange если disabled', () => {
      const handleChange = jest.fn();
      render(
        <CheckBox.Text 
          title="Item Name" 
          checked={false} 
          disabled={true}
          onChange={handleChange} 
        />
      );
      
      const container = screen.getByRole('checkbox').closest('div');
      if (container) {
        fireEvent.click(container);
        expect(handleChange).not.toHaveBeenCalled();
      }
    });
  });

  describe('Доступность', () => {
    it('должен иметь role="checkbox"', () => {
      render(<CheckBox.Text title="Test Title" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('должен иметь правильный aria-checked', () => {
      const { rerender } = render(
        <CheckBox.Text title="Test Title" checked={false} />
      );
      let checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-checked', 'false');

      rerender(<CheckBox.Text title="Test Title" checked={true} />);
      checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-checked', 'true');
    });
  });
});

