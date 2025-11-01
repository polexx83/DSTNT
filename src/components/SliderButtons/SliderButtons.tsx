/**
 * @fileoverview SliderButtons - кнопки навигации для слайдера
 * @module @dstnt/components/SliderButtons
 */

import React from 'react';
import { ButtonIconOnly } from '../ButtonIconOnly';
import { Icon } from '../Icon';

/**
 * Пропсы компонента SliderButtons
 */
export interface SliderButtonsProps {
  /** Обработчик клика на левую кнопку (предыдущий слайд) */
  onPrevious?: () => void;
  /** Обработчик клика на правую кнопку (следующий слайд) */
  onNext?: () => void;
  /** Отключена ли левая кнопка (в начале слайдера) */
  isPreviousDisabled?: boolean;
  /** Отключена ли правая кнопка (в конце слайдера) */
  isNextDisabled?: boolean;
  /** Дополнительный CSS класс для контейнера */
  className?: string;
  /** HTML атрибуты */
  [key: string]: any;
}

/**
 * SliderButtons компонент
 * 
 * @description Кнопки навигации для слайдера (карусели).
 * Белые круглые кнопки с иконками Chevron_Left_MD и Chevron_Right_MD.
 * Поддерживают disabled состояния для левой и правой кнопок отдельно.
 * 
 * @example
 * ```tsx
 * // Базовое использование
 * <SliderButtons 
 *   onPrevious={() => goToPrevious()}
 *   onNext={() => goToNext()}
 * />
 * 
 * // С disabled состояниями
 * <SliderButtons 
 *   onPrevious={() => goToPrevious()}
 *   onNext={() => goToNext()}
 *   isPreviousDisabled={currentIndex === 0}
 *   isNextDisabled={currentIndex === slides.length - 1}
 * />
 * ```
 */
export const SliderButtons: React.FC<SliderButtonsProps> = ({
  onPrevious,
  onNext,
  isPreviousDisabled = false,
  isNextDisabled = false,
  className,
  ...rest
}) => {
  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        gap: '46px', // Расстояние между кнопками согласно Figma
        alignItems: 'center',
        justifyContent: 'center',
      }}
      {...rest}
    >
      {/* Левая кнопка (Previous) */}
      <ButtonIconOnly
        icon={<Icon name="Chevron_Left_MD" size="M" strokeWidth="1px" />}
        type="Invers"
        size="L"
        disabled={isPreviousDisabled}
        onClick={onPrevious}
        aria-label="Previous slide"
      />

      {/* Правая кнопка (Next) */}
      <ButtonIconOnly
        icon={<Icon name="Chevron_Right_MD" size="M" strokeWidth="1px" />}
        type="Invers"
        size="L"
        disabled={isNextDisabled}
        onClick={onNext}
        aria-label="Next slide"
      />
    </div>
  );
};

SliderButtons.displayName = 'SliderButtons';

export default SliderButtons;

