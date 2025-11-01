/**
 * Анимации и переходы DSTNT Design System
 * 
 * TODO: Заменить на значения из Figma когда будут предоставлены токены
 */

// Базовые значения для использования в transitions
const DURATION = {
  fast: '150ms',
  normal: '250ms',
  popup: '300ms', // Для анимации всплывания (кнопки слайдера)
  slow: '350ms',
  slower: '500ms',
} as const;

const EASING = {
  linear: 'linear',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

export const animations = {
  // Duration - Длительность анимаций
  duration: DURATION,

  // Easing - Кривые анимации
  easing: EASING,

  // Timing functions - Готовые функции времени
  timing: {
    fast: `${DURATION.fast} ease-out`,
    normal: `${DURATION.normal} ease-in-out`,
    slow: `${DURATION.slow} ease-in-out`,
    transition: `all ${DURATION.normal} ease-in-out`,
  },

  // Common transitions - Часто используемые переходы
  transitions: {
    // Базовые быстрые переходы (150ms)
    color: `color ${DURATION.fast} ease-out`, // Для изменения цвета текста
    background: `background-color ${DURATION.fast} ease-out`, // Для быстрой смены фона (кнопки, инпуты)
    border: `border-color ${DURATION.fast} ease-out`, // Для изменения цвета границы
    shadow: `box-shadow ${DURATION.fast} ease-out`, // Для тени
    transform: `transform 200ms ease-out`, // Для перемещения элементов (плавнее)
    opacity: `opacity ${DURATION.fast} ease-out`, // Для появления/исчезновения
    
    // Для компонентов с интерактивными hover состояниями
    // Используйте когда элемент меняет фон при наведении и нужно плавное переключение
    // Применение: Button - когда hover меняет только background-color
    // Использует: duration.normal (250ms) и easing.easeInOut
    hoverBackground: `background-color ${DURATION.normal} ${EASING.easeInOut}`,
    
    // Для комбинированной анимации фона и границы при наведении
    // Применение: CheckBox, RadioButton - когда одновременно меняются background и border
    // Использует: duration.normal (250ms) и easing.easeInOut
    hoverInteractive: `background-color ${DURATION.normal} ${EASING.easeInOut}, border-color ${DURATION.normal} ${EASING.easeInOut}`,
    
    // Для комбинированной анимации фона и тени при наведении
    // Применение: Switcher - когда hover меняет background-color и box-shadow
    // Использует: duration.normal (250ms) и easing.easeInOut
    interactiveHover: `background-color ${DURATION.normal} ${EASING.easeInOut}, box-shadow ${DURATION.normal} ${EASING.easeInOut}`,
    
    // Для анимации всплывания (появления/исчезновения при hover)
    // Применение: SliderButtons - когда кнопки появляются при наведении на карточку
    // Использует: duration.popup (300ms) и easing.easeInOut (Easy In and Out)
    popup: `opacity ${DURATION.popup} ${EASING.easeInOut}`,
  },
} as const;

/**
 * Типы анимаций для TypeScript
 */
export type AnimationTokens = typeof animations;
export type AnimationDuration = keyof typeof animations.duration;
export type AnimationEasing = keyof typeof animations.easing;

