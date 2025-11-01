/**
 * @fileoverview Counter - типы компонента
 * @module @dstnt/components/Counter
 */

/**
 * Пропсы компонента Counter
 */
export interface CounterProps {
  /** Текущее значение счетчика */
  value: number;
  /** Минимальное значение (по умолчанию нет ограничения) */
  min?: number;
  /** Максимальное значение (по умолчанию нет ограничения) */
  max?: number;
  /** Обработчик изменения значения */
  onChange?: (value: number) => void;
  /** Отключено ли взаимодействие */
  disabled?: boolean;
  /** Визуальное состояние (опционально, для отображения выделенной кнопки) */
  variant?: 'default' | 'plus' | 'minus';
  /** Дополнительный CSS класс */
  className?: string;
}

