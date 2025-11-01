# Button

Компонент кнопки с поддержкой 48 вариантов: 4 состояния (Default, Hover, Pressed, Disable) × 3 размера (S, M, L) × 4 типа (Primary, Secondary, Ghost, Text). Поддерживает левые и правые иконки.

## Когда использовать

- Основные действия (Primary)
- Вторичные действия (Secondary, Ghost)
- Ссылки и минимальные действия (Text)
- Формы и интерактивные элементы

## API

### ButtonProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `children` | Текст кнопки | `React.ReactNode` | - | Yes |
| `type` | Тип кнопки | `'Primary' \| 'Secondary' \| 'Ghost' \| 'Text'` | `'Primary'` | No |
| `size` | Размер кнопки | `'S' \| 'M' \| 'L'` | `'M'` | No |
| `state` | Состояние кнопки (контролируемое) | `'default' \| 'hover' \| 'pressed' \| 'disable'` | - | No |
| `disabled` | Отключено ли взаимодействие | `boolean` | `false` | No |
| `leftIcon` | Иконка слева от текста | `React.ReactNode` | - | No |
| `rightIcon` | Иконка справа от текста | `React.ReactNode` | - | No |
| `onClick` | Обработчик клика | `(event: React.MouseEvent<HTMLButtonElement>) => void` | - | No |
| `className` | Дополнительный CSS класс | `string` | - | No |

## Примеры

### Primary кнопка

```tsx
<Button type="Primary" size="M">
  Primary Button
</Button>
```

### Вторичная кнопка

```tsx
<Button type="Secondary" size="M">
  Secondary Button
</Button>
```

### Ghost кнопка

```tsx
<Button type="Ghost" size="M">
  Ghost Button
</Button>
```

### Text кнопка

```tsx
<Button type="Text" size="M">
  Text Button
</Button>
```

### Все размеры

```tsx
<Button type="Primary" size="S">Small</Button>
<Button type="Primary" size="M">Medium</Button>
<Button type="Primary" size="L">Large</Button>
```

### С иконками

```tsx
<Button type="Primary" leftIcon={<Icon />}>
  Click me
</Button>

<Button type="Primary" rightIcon={<Icon />}>
  Submit
</Button>

<Button type="Primary" leftIcon={<Icon />} rightIcon={<Icon />}>
  Both icons
</Button>
```

### Disabled кнопка

```tsx
<Button type="Primary" disabled>
  Disabled
</Button>
```

### С обработчиком

```tsx
<Button type="Primary" onClick={() => console.log('Clicked!')}>
  Click me
</Button>
```

## Структура токенов

Компонент использует следующие токены из дизайн-системы:

- **Цвета**: `colors.primary.*`, `colors.gray.*`, `colors.static.white`, `colors.text.primary`
- **Типографика**: `typography.desktop.button.*` для разных размеров
- **Отступы**: `spacing.*` для внутренних отступов
- **Радиусы**: `borders.radius.md` (8px)
- **Анимации**: `animations.transitions.color`

## Best Practices

1. Используйте Primary для основных действий (сохранить, отправить, подтвердить)
2. Используйте Secondary для вторичных действий (отмена, назад)
3. Используйте Ghost для дополнительных действий
4. Используйте Text для ссылок и минимальных действий
5. Всегда указывайте размер кнопки явно для консистентности
6. Используйте disabled вместо создания отдельной кнопки с серым фоном

## Figma

Ссылка на компонент в Figma: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3305-112107

## Технические детали

- Компонент автоматически управляет hover и pressed состояниями
- Может принимать `state` prop для контролируемых состояний
- Поддерживает все стандартные HTML атрибуты кнопки
- Использует inline стили для изоляции компонента
- Все токены берутся из централизованного источника

