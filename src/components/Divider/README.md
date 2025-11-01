# Divider

Компонент для визуального разделения контента. Поддерживает горизонтальное и вертикальное направления.

## Когда использовать

- Разделение секций контента
- Разделение элементов в списках
- Разделение кнопок в группах
- Разделение колонок или строк

## API

### DividerProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `orientation` | Направление разделителя | `'horizontal' \| 'vertical'` | `'horizontal'` | No |
| `className` | Дополнительный CSS класс | `string` | - | No |
| `style` | Дополнительные inline стили | `React.CSSProperties` | - | No |

## Примеры

### Горизонтальный разделитель

```tsx
<Divider orientation="horizontal" />
```

### Вертикальный разделитель

```tsx
<Divider orientation="vertical" style={{ height: '40px' }} />
```

### Использование в списке

```tsx
<div style={{ display: 'flex', flexDirection: 'column' }}>
  <div>Элемент 1</div>
  <Divider orientation="horizontal" />
  <div>Элемент 2</div>
  <Divider orientation="horizontal" />
  <div>Элемент 3</div>
</div>
```

### Использование между кнопками

```tsx
<div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
  <Button type="Primary">Primary</Button>
  <Divider orientation="vertical" style={{ height: '32px' }} />
  <Button type="Secondary">Secondary</Button>
</div>
```

### С дополнительными стилями

```tsx
<Divider 
  orientation="horizontal" 
  style={{ margin: '16px 0' }} 
/>
```

## Структура токенов

Компонент использует следующие токены из дизайн-системы:

- **Цвета**: `colors.border.light` для цвета линии разделителя (`#dde3ea`)
- **Границы**: `borders.width.thin` для толщины линии (`1px`)

## Доступность (a11y)

Компонент имеет следующие атрибуты доступности:

- `role="separator"` - указывает, что элемент является разделителем
- `aria-orientation` - указывает направление разделителя (`horizontal` или `vertical`)

## Ссылки

- **Figma**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3370-3617&t=aTDk8QIecfocFmp3-4
- **Node ID**: `3370:3617`

## Варианты

### Horizontal (Горизонтальный)

- Ширина: `100%`
- Высота: `1px`
- Используется для разделения контента по вертикали

### Vertical (Вертикальный)

- Ширина: `1px`
- Высота: `100%` (можно задать через `style.height`)
- Используется для разделения контента по горизонтали

