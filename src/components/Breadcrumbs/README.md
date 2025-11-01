# Breadcrumbs

Компонент навигационных хлебных крошек с кнопкой Home, стрелками-разделителями и элементами с состояниями Default/Hover/Click. Позволяет пользователям видеть их текущее местоположение в иерархии сайта и быстро навигироваться назад.

## Когда использовать

- Используйте для отображения пути навигации на многоуровневых страницах
- Используйте для улучшения SEO и UX навигации
- Используйте когда пользователь может углубиться в иерархию контента (каталоги, статьи, профили)
- Не используйте на одноуровневых страницах без иерархии
- Не используйте для основной навигации (используйте Menu/Header)

## API

### BreadcrumbsProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `items` | Массив элементов хлебных крошек | `BreadcrumbItem[]` | - | Yes |
| `showHome` | Показать ли кнопку Home | `boolean` | `true` | No |
| `onHomeClick` | Обработчик клика по кнопке Home | `() => void` | - | No |
| `homeHref` | URL для кнопки Home | `string` | - | No |
| `className` | Дополнительный CSS класс | `string` | - | No |

### BreadcrumbItem

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `label` | Текст элемента | `string` | - | Yes |
| `href` | URL или путь для навигации | `string` | - | No |
| `onClick` | Обработчик клика (если href не указан) | `() => void` | - | No |
| `isCurrent` | Является ли элемент текущей страницей (не кликабелен) | `boolean` | `false` | No |

## Примеры

### Базовое использование

```tsx
import { Breadcrumbs } from '@dstnt/components';

function Example() {
  return (
    <Breadcrumbs
      items={[
        { label: 'Главная', href: '/' },
        { label: 'Категория', href: '/category' },
        { label: 'Текущая страница', isCurrent: true },
      ]}
      showHome={true}
      homeHref="/"
    />
  );
}
```

### Без кнопки Home

```tsx
<Breadcrumbs
  items={[
    { label: 'Раздел', href: '/section' },
    { label: 'Подраздел', href: '/section/subsection' },
    { label: 'Страница', isCurrent: true },
  ]}
  showHome={false}
/>
```

### С обработчиками onClick

```tsx
<Breadcrumbs
  items={[
    { label: 'Главная', onClick: () => navigate('/') },
    { label: 'Каталог', onClick: () => navigate('/catalog') },
    { label: 'Товар', isCurrent: true },
  ]}
  onHomeClick={() => navigate('/')}
/>
```

### Состояния элементов

Элементы крошек автоматически меняют цвет в зависимости от состояния:

- **Default** - серый цвет (`#a7b0be`) для неактивных элементов
- **Hover** - синий цвет (`colors.primary.default`) при наведении курсора
- **Click** - темно-синий цвет (`colors.primary.darker`) при нажатии
- **Current** - серый цвет для текущей страницы (не кликабелен)

Последний элемент всегда отображается как текущая страница и не кликабелен.

## Состояния

Компонент имеет следующие визуальные состояния:

1. **Default** - стандартное состояние элементов (серый цвет)
2. **Hover** - при наведении курсора на элемент (синий цвет)
3. **Click** - при нажатии на элемент (темно-синий цвет)
4. **Current** - текущая страница (серый цвет, не кликабельна)

### Кнопка Home

Кнопка Home имеет собственное состояние hover с изменением фона.

## Design Tokens

Компонент использует следующие токены дизайна:

### Цвета
- `colors.gray[500]` (`#8995a8`) - для разделителей и неактивных элементов
- `#a7b0be` - точный цвет Default состояния из Figma (пока нет точного токена)
- `colors.primary.default` (`#0062ff`) - для Hover состояния (близко к `#0046e2` из Figma)
- `colors.primary.darker` (`#0132b0`) - для Click состояния (совпадает с Figma)

### Типографика
- `typography.desktop.body.body100Short` - шрифт элементов (14px)

### Отступы
- `spacing.xs` (`4px`) - отступы между элементами

### Границы
- `borders.radius.lg` (`24px`) - радиус кнопки Home
- `borders.radius.sm` (`8px`) - радиус внутреннего элемента кнопки Home

### Анимации
- `animations.transitions.color` - плавное изменение цвета при смене состояния

## Accessibility

- Компонент использует семантический HTML элемент `<nav>` с `aria-label="Breadcrumb navigation"`
- Кнопка Home имеет `aria-label="Home"`
- Разделители имеют `aria-hidden="true"` для скрытия от screen readers
- Элементы с `href` используют `<a>` теги для правильной навигации
- Текущая страница не является ссылкой, что правильно для семантики

## Design Notes

> **Из Figma**: Компонент breadcrumbs состоит из:
> - Кнопки Home слева (иконка дома, 24x24px)
> - Стрелок-разделителей между элементами (5x8px)
> - Элементов Name с тремя состояниями (Default/Hover/Click)
> - Высота компонента: 24px
> - Высота текста элементов: 16px

**Ссылки:**
- Основной компонент: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3341-3880
- Элемент Name: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3341-3852
- Страница компонента: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3341-3157

## Changelog

### v0.1.0
- Начальная версия компонента
- Поддержка кнопки Home
- Поддержка состояний Default/Hover/Click для элементов
- Использование токенов из дизайн-системы

