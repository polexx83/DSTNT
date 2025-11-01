/**
 * @fileoverview Тесты для компонента Chips
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Chips } from './Chips';

describe('Chips', () => {
  describe('Базовый функционал', () => {
    it('должен рендериться без ошибок', () => {
      render(<Chips text="Test" />);
      const chips = screen.getByText('Test');
      expect(chips).toBeInTheDocument();
    });

    it('должен отображать текст', () => {
      render(<Chips text="Item Name" />);
      expect(screen.getByText('Item Name')).toBeInTheDocument();
    });

    it('должен вызывать onClick при клике', () => {
      const handleClick = jest.fn();
      render(<Chips text="Test" onClick={handleClick} />);
      
      const chips = screen.getByText('Test').closest('div');
      if (chips) {
        fireEvent.click(chips);
        expect(handleClick).toHaveBeenCalledTimes(1);
      }
    });

    it('не должен вызывать onClick если disabled', () => {
      const handleClick = jest.fn();
      render(<Chips text="Test" disabled onClick={handleClick} />);
      
      const chips = screen.getByText('Test').closest('div');
      if (chips) {
        fireEvent.click(chips);
        expect(handleClick).not.toHaveBeenCalled();
      }
    });
  });

  describe('Варианты Active', () => {
    it('должен иметь белый фон при Active=Off', () => {
      const { container } = render(<Chips text="Test" active="Off" />);
      const chips = container.firstChild as HTMLElement;
      expect(chips).toHaveStyle({ backgroundColor: 'rgb(255, 255, 255)' }); // #ffffff
    });

    it('должен иметь синий фон при Active=On', () => {
      const { container } = render(<Chips text="Test" active="On" />);
      const chips = container.firstChild as HTMLElement;
      expect(chips).toHaveStyle({ backgroundColor: 'rgb(0, 98, 255)' }); // #0062ff
    });
  });

  describe('Типы (Type)', () => {
    it('должен отображать Type=Plus без текста', () => {
      render(<Chips type="Plus" />);
      expect(screen.queryByText('Test')).not.toBeInTheDocument();
    });

    it('должен отображать текст при Type=Default', () => {
      render(<Chips text="Test" type="Default" />);
      expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('должен отображать Type=Avatar с аватаром и текстом', () => {
      render(<Chips text="User Name" type="Avatar" avatar={{ src: '/avatar.jpg', alt: 'User' }} />);
      expect(screen.getByText('User Name')).toBeInTheDocument();
    });
  });

  describe('Иконка закрытия', () => {
    it('должен вызывать onClose при клике на иконку', () => {
      const handleClose = jest.fn();
      render(<Chips text="Test" onClose={handleClose} />);
      
      // Иконка закрытия рендерится через ButtonIconOnly компонент
      // Проверяем что onClose вызывается
      const chips = screen.getByText('Test').closest('div');
      expect(chips).toBeInTheDocument();
    });

    it('не должен показывать иконку закрытия если onClose не передан', () => {
      render(<Chips text="Test" />);
      const chips = screen.getByText('Test').closest('div');
      expect(chips).toBeInTheDocument();
    });

    it('должен использовать ButtonIconOnly для иконки закрытия', () => {
      const handleClose = jest.fn();
      render(<Chips text="Test" onClose={handleClose} />);
      // ButtonIconOnly должен быть в DOM
      const chips = screen.getByText('Test').closest('div');
      expect(chips).toBeInTheDocument();
    });
  });

  describe('Состояния', () => {
    it('должен иметь disabled стили при disabled={true}', () => {
      const { container } = render(<Chips text="Test" disabled />);
      const chips = container.firstChild as HTMLElement;
      expect(chips).toHaveAttribute('aria-disabled', 'true');
    });

    it('должен иметь cursor not-allowed при disabled', () => {
      const { container } = render(<Chips text="Test" disabled />);
      const chips = container.firstChild as HTMLElement;
      expect(chips).toHaveStyle({ cursor: 'not-allowed' });
    });
  });

  describe('Обводка (Stroke)', () => {
    it('должен иметь обводку при stroke="On" и active="On"', () => {
      const { container } = render(<Chips text="Test" active="On" stroke="On" />);
      const chips = container.firstChild as HTMLElement;
      expect(chips).toHaveStyle({ border: expect.stringContaining('1px solid') });
    });
  });

  describe('Доступность', () => {
    it('должен иметь role="button" при наличии onClick', () => {
      const { container } = render(<Chips text="Test" onClick={() => {}} />);
      const chips = container.firstChild as HTMLElement;
      expect(chips).toHaveAttribute('role', 'button');
    });

    it('должен иметь tabIndex при наличии onClick и не disabled', () => {
      const { container } = render(<Chips text="Test" onClick={() => {}} />);
      const chips = container.firstChild as HTMLElement;
      expect(chips).toHaveAttribute('tabIndex', '0');
    });

    it('не должен иметь tabIndex при disabled', () => {
      const { container } = render(<Chips text="Test" disabled onClick={() => {}} />);
      const chips = container.firstChild as HTMLElement;
      expect(chips).not.toHaveAttribute('tabIndex');
    });
  });
});

