/**
 * @fileoverview Конфигурация всех компонентов DSTNT
 * @description Централизованная конфигурация всех 38 компонентов из плана миграции
 */

export interface ComponentConfig {
  id: string;
  name: string;
  nodeId: string;
  figmaUrl: string;
  category: string;
  categoryLabel: string;
  description?: string;
}

/**
 * Все компоненты из COMPONENT_MIGRATION_PLAN.md
 * Организованы по этапам/категориям
 */
export const componentsConfig: ComponentConfig[] = [
  // ЭТАП 1: Базовые компоненты (Фундамент)
  {
    id: 'background',
    name: 'Background',
    nodeId: '4511:3228',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4511-3228',
    category: 'foundation',
    categoryLabel: 'Базовые компоненты (Фундамент)',
  },
  {
    id: 'divider',
    name: 'Divider',
    nodeId: '3370:3617',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3370-3617&t=aTDk8QIecfocFmp3-4',
    category: 'foundation',
    categoryLabel: 'Базовые компоненты (Фундамент)',
    description: 'Компонент для визуального разделения контента. Поддерживает горизонтальное и вертикальное направления. Используется для разделения секций, элементов списка или кнопок.',
  },
  {
    id: 'title',
    name: 'Title / Typography',
    nodeId: '3346:5057',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3346-5057',
    category: 'foundation',
    categoryLabel: 'Базовые компоненты (Фундамент)',
  },

  // ЭТАП 2: Интерактивные компоненты
  {
    id: 'button',
    name: 'Button',
    nodeId: '3305:112107',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3305-112107',
    category: 'interactive',
    categoryLabel: 'Интерактивные компоненты',
    description: 'Кнопка с поддержкой 48 вариантов: 4 состояния (Default, Hover, Pressed, Disable) × 3 размера (S, M, L) × 4 типа (Primary, Secondary, Ghost, Text). Поддерживает левые и правые иконки.',
  },
  {
    id: 'buttonicononly',
    name: 'Button Icon Only',
    nodeId: '3315:114762',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3315-114762&t=aTDk8QIecfocFmp3-4',
    category: 'interactive',
    categoryLabel: 'Интерактивные компоненты',
    description: 'Кнопка только с иконкой (без текста) с поддержкой 60 вариантов: 5 состояний (Default, Hover, Click, Active, Disable) × 3 размера (S: 24×24, M: 32×32, L: 48×48) × 4 типа (Primary, Secondary, Invers, Ghost). Используется в других компонентах (Counter, Chips, Breadcrumbs, Accordion).',
  },
  {
    id: 'input',
    name: 'Input',
    nodeId: '3312:112346',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3312-112346',
    category: 'interactive',
    categoryLabel: 'Интерактивные компоненты',
  },
  {
    id: 'checkbox',
    name: 'CheckBox',
    nodeId: '3489:13594',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3489-13594&t=aTDk8QIecfocFmp3-4',
    category: 'interactive',
    categoryLabel: 'Интерактивные компоненты',
    description: 'Компонент чекбокса с поддержкой 10 вариантов: State × Type. Поддерживает состояния Default, Hover, Active и типы Default, Disable, Multi Chose, Error, Success. Поддерживает вариант с текстом (CheckBox.Text) для использования с заголовком и описанием.',
  },
  {
    id: 'radiobutton',
    name: 'RadioButton',
    nodeId: '3719:18155',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3719-18155&t=aTDk8QIecfocFmp3-4',
    category: 'interactive',
    categoryLabel: 'Интерактивные компоненты',
    description: 'Радиокнопка с поддержкой 6 вариантов: Active (On/Off) × Type (Default/Error/Disable). Поддерживает вариант с текстом (RadioButton.Text) для использования с заголовком и описанием.',
  },
  {
    id: 'switcher',
    name: 'Switcher',
    nodeId: '3628:17787',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3628-17787',
    category: 'interactive',
    categoryLabel: 'Интерактивные компоненты',
    description: 'Компонент переключателя (toggle) с поддержкой 2 состояний: On/Off. Поддерживает состояния Default, Hover, Active и типы Default, Disable, Error. Поддерживает вариант с текстом (Switcher.Text) для использования с лейблом и хелпером.',
  },
  {
    id: 'search',
    name: 'Search',
    nodeId: '4336:14569',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4336-14569',
    category: 'interactive',
    categoryLabel: 'Интерактивные компоненты',
  },

  // ЭТАП 3: Отображение данных
  {
    id: 'avatar',
    name: 'Avatar',
    nodeId: '4184:4305',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4184-4305',
    category: 'display',
    categoryLabel: 'Отображение данных',
    description: 'Компонент для отображения аватарок пользователей с поддержкой 7 размеров (284, 48, 44, 36, 32, 24, 16). Поддерживает изображения, инициалы и fallback элементы.',
  },
  {
    id: 'cards',
    name: 'Cards',
    nodeId: '3320:123134',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3320-123134',
    category: 'display',
    categoryLabel: 'Отображение данных',
  },
  {
    id: 'tables',
    name: 'Tables',
    nodeId: '3448:5912',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3448-5912',
    category: 'display',
    categoryLabel: 'Отображение данных',
  },
  {
    id: 'status',
    name: 'Status',
    nodeId: '4086:8876',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4086-8876',
    category: 'display',
    categoryLabel: 'Отображение данных',
  },
  {
    id: 'tags',
    name: 'Tags',
    nodeId: '15928:71914',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=15928-71914',
    category: 'display',
    categoryLabel: 'Отображение данных',
  },

  // ЭТАП 4: Навигация
  {
    id: 'breadcrumbs',
    name: 'Breadcrumbs',
    nodeId: '3341:3880',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3341-3880',
    category: 'navigation',
    categoryLabel: 'Навигация',
    description: 'Компонент навигационных хлебных крошек с кнопкой Home, стрелками-разделителями и элементами с состояниями Default/Hover/Click. Позволяет пользователям видеть их текущее местоположение в иерархии сайта и быстро навигироваться назад.',
  },
  {
    id: 'tabs',
    name: 'Tabs',
    nodeId: '3317:113901',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3317-113901',
    category: 'navigation',
    categoryLabel: 'Навигация',
  },
  {
    id: 'menu',
    name: 'Menu / Sidebar',
    nodeId: '3315:116368',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3315-116368',
    category: 'navigation',
    categoryLabel: 'Навигация',
  },
  {
    id: 'header',
    name: 'Header',
    nodeId: '3346:5196',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3346-5196',
    category: 'navigation',
    categoryLabel: 'Навигация',
  },
  {
    id: 'pagination',
    name: 'Pagination',
    nodeId: '4243:4209',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4243-4209',
    category: 'navigation',
    categoryLabel: 'Навигация',
  },

  // ЭТАП 5: Расширенное взаимодействие
  {
    id: 'accordion',
    name: 'Accordion',
    nodeId: '3628:19938',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3628-19938',
    category: 'advanced',
    categoryLabel: 'Расширенное взаимодействие',
    description: 'Компонент аккордеона с поддержкой разных размеров (S, L), состояний открытости (On/Off) и состояний взаимодействия (Normal, Hover, Click). Поддерживает дополнительный вариант с чекбоксами и автоматическим слайдером при количестве элементов > 5.',
  },
  {
    id: 'dropdown',
    name: 'Dropdown',
    nodeId: '3568:8614',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3568-8614',
    category: 'advanced',
    categoryLabel: 'Расширенное взаимодействие',
  },
  {
    id: 'calendar',
    name: 'Calendar',
    nodeId: '13383:32801',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=13383-32801',
    category: 'advanced',
    categoryLabel: 'Расширенное взаимодействие',
  },
  {
    id: 'chips',
    name: 'Chips',
    nodeId: '3669:16554',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3669-16554',
    category: 'advanced',
    categoryLabel: 'Расширенное взаимодействие',
    description: 'Чипс для фильтров и тегов. Можно использовать как фильтры или как дополнительный ряд чипсов на странице. Поддерживает 11 вариантов через комбинацию свойств: Active (On/Off), Type (Default/Plus), State (Default/Hover/Click/Disable), Stroke (On/Off).',
  },
  {
    id: 'counter',
    name: 'Counter',
    nodeId: '6997:8783',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=6997-8783&t=aTDk8QIecfocFmp3-4',
    category: 'advanced',
    categoryLabel: 'Расширенное взаимодействие',
    description: 'Простой счетчик для увеличения/уменьшения значений с кнопками +/-. Используется в карточках для управления количеством.',
  },
  {
    id: 'counterlikes',
    name: 'CounterLikes',
    nodeId: '7330:219',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=7330-219&t=aTDk8QIecfocFmp3-4',
    category: 'advanced',
    categoryLabel: 'Расширенное взаимодействие',
    description: 'Счетчик лайков и дизлайков с визуальной индикацией активного состояния. Используется для оценки контента.',
  },
  {
    id: 'filters',
    name: 'Filters',
    nodeId: '13453:68748',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=13453-68748',
    category: 'advanced',
    categoryLabel: 'Расширенное взаимодействие',
  },

  // ЭТАП 6: Файлы и медиа
  {
    id: 'downloads',
    name: 'Downloads',
    nodeId: '3446:4846',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3446-4846',
    category: 'media',
    categoryLabel: 'Файлы и медиа',
  },
  {
    id: 'picture',
    name: 'Picture / File',
    nodeId: '3348:3061',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3348-3061',
    category: 'media',
    categoryLabel: 'Файлы и медиа',
  },
  {
    id: 'upload',
    name: 'UpLoad',
    nodeId: '1902:39640',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=1902-39640',
    category: 'media',
    categoryLabel: 'Файлы и медиа',
  },
  {
    id: 'drag-drop',
    name: 'Drag-and-Drop',
    nodeId: '12230:22133',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12230-22133',
    category: 'media',
    categoryLabel: 'Файлы и медиа',
  },

  // ЭТАП 7: Сложные компоненты
  {
    id: 'modal',
    name: 'Modal / Drawer / Popup',
    nodeId: '3590:9948',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3590-9948',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'tree',
    name: 'Tree',
    nodeId: '6610:5542',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=6610-5542',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'stepper',
    name: 'Stepper',
    nodeId: '12876:68155',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12876-68155',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'segment-picker',
    name: 'Segment picker',
    nodeId: '7408:45263',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=7408-45263',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'slider',
    name: 'Slider / Scroll',
    nodeId: '3571:9910',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3571-9910',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'notifications',
    name: 'Notifications',
    nodeId: '12914:125843',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12914-125843',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'hints',
    name: 'Hints',
    nodeId: '3600:46093',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3600-46093',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'loader',
    name: 'Loader',
    nodeId: '3969:2628',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3969-2628',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'like',
    name: 'Like',
    nodeId: '4796:8642',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4796-8642',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'main-banner',
    name: 'Main Banner',
    nodeId: '4286:3892',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4286-3892',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
  {
    id: 'viewport',
    name: 'View Port',
    nodeId: '3373:3920',
    figmaUrl: 'https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3373-3920',
    category: 'complex',
    categoryLabel: 'Сложные компоненты',
  },
];

/**
 * Получить компоненты по категории
 */
export const getComponentsByCategory = (category: string): ComponentConfig[] => {
  return componentsConfig.filter(comp => comp.category === category);
};

/**
 * Получить все уникальные категории
 */
export const getCategories = (): Array<{ id: string; label: string }> => {
  const categories = new Map<string, string>();
  componentsConfig.forEach(comp => {
    if (!categories.has(comp.category)) {
      categories.set(comp.category, comp.categoryLabel);
    }
  });
  return Array.from(categories.entries()).map(([id, label]) => ({ id, label }));
};

