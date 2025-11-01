# Icon

Компонент для отображения иконок из локальных SVG файлов. Поддерживает 510+ уникальных иконок в двух вариантах толщины (1px, 2px), размерах 16px и 24px и с кастомными цветами через токены.

**Примечание:** Компонент Icon технически поддерживает все размеры (S=16px, M=24px, L=32px, XL=48px), но для отображения на странице Icons используются размеры 16px и 24px.

## Когда использовать

- Отображение иконок в интерфейсе
- Использование иконок в кнопках, навигации и других компонентах
- Когда нужны иконки разных размеров и цветов

## API

### IconProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `name` | Имя иконки (без расширения .svg) | `IconName` | - | Yes |
| `strokeWidth` | Толщина линии иконки | `'1px' \| '2px'` | `'1px'` | No |
| `size` | Размер иконки | `'S' \| 'M' \| 'L' \| 'XL'` | `'M'` | No |
| `color` | Цвет иконки (используйте токены) | `string` | `colors.text.primary` | No |
| `className` | Дополнительный CSS класс | `string` | - | No |

### IconSize

| Размер | Значение | Использование |
|--------|----------|---------------|
| S | 16px | Маленькие иконки (для кнопок S, compact UI) |
| M | 24px | Средние иконки (по умолчанию, стандартный размер) |
| L | 32px | Большие иконки (для кнопок L, выделенные элементы) |
| XL | 48px | Очень большие иконки (для hero секций, пустых состояний) |

## Примеры

### Базовая иконка

```tsx
import { Icon } from '@dstnt/components/Icon';

<Icon name="Add_Plus" />
```

### Иконка с размером

```tsx
<Icon name="Arrow_Up_LG" size="S" />
<Icon name="Arrow_Up_LG" size="M" />
<Icon name="Arrow_Up_LG" size="L" />
<Icon name="Arrow_Up_LG" size="XL" />
```

### Иконка с цветом (через токены)

```tsx
import { Icon } from '@dstnt/components/Icon';
import { colors } from '@dstnt/tokens';

<Icon name="Check" color={colors.primary.default} />
<Icon name="Warning" color={colors.warning.default} />
<Icon name="Error" color={colors.error.default} />
<Icon name="Info" color={colors.info.default} />
```

### Иконка 2px

```tsx
<Icon name="Check" strokeWidth="2px" size="M" />
```

### Все варианты

```tsx
// Размеры
<Icon name="Add_Plus" size="S" />
<Icon name="Add_Plus" size="M" />
<Icon name="Add_Plus" size="L" />
<Icon name="Add_Plus" size="XL" />

// Толщина линии
<Icon name="Add_Plus" strokeWidth="1px" />
<Icon name="Add_Plus" strokeWidth="2px" />

// Цвета
<Icon name="Add_Plus" color={colors.text.primary} />
<Icon name="Add_Plus" color={colors.primary.default} />
<Icon name="Add_Plus" color={colors.text.secondary} />
```

## Категории иконок

### Доступные категории

1. **Arrow** - Стрелки и навигационные указатели (72 иконки)
2. **Edit** - Иконки редактирования (94+ иконки)
3. **Interface** - Интерфейсные иконки (83 иконки)
4. **Calendar** - Иконки календаря и времени (14 иконок, 2px only)
5. **Communication** - Коммуникационные иконки (23 иконки, 2px only)
6. **File** - Иконки файлов и документов (43 иконки, 2px only)
7. **Live** - Живые иконки (30 иконок, 2px only)
8. **Media** - Медиа иконки (22 иконки, 2px only)
9. **Menu** - Иконки меню (16 иконок, 2px only)
10. **Navigation** - Навигационные иконки (20 иконок, 2px only)
11. **System** - Системные иконки (39 иконок, 2px only)
12. **Toolbar** - Иконки панели инструментов (14 иконок, 2px only)
13. **User** - Иконки пользователя и профиля (18 иконок)
14. **Warning** - Иконки предупреждений и статусов (23 иконки, 2px only)

### Примеры иконок по категориям

#### Arrow
```tsx
<Icon name="Chevron_Down" />
<Icon name="Arrow_Up_LG" />
<Icon name="Caret_Left_SM" />
```

#### Edit
```tsx
<Icon name="Add_Plus" />
<Icon name="Edit_Pencil_01" />
<Icon name="Copy" />
```

#### Interface
```tsx
<Icon name="Command" />
<Icon name="Settings" />
<Icon name="Check" />
```

#### Communication
```tsx
<Icon name="Bell" />
<Icon name="Chat" />
<Icon name="Mail" />
```

## Используемые токены

### Цвета

| Токен | Значение | Использование |
|-------|----------|---------------|
| `colors.text.primary` | #37383C | Основной цвет иконок (по умолчанию) |
| `colors.text.secondary` | #9ca0a7 | Вторичный цвет иконок |
| `colors.primary.default` | #0062ff | Цвет иконок на Primary кнопках |
| `colors.static.white` | #ffffff | Белый цвет для иконок на темном фоне |
| `colors.gray[400]` | #9ca0a7 | Disabled цвет иконок |

### Размеры

| Размер | Значение | Токен |
|--------|----------|-------|
| S | 16px | - |
| M | 24px | - |
| L | 32px | - |
| XL | 48px | - |

## Design Tokens

Все цвета для иконок берутся из `src/tokens/colors.ts`:

```tsx
import { colors } from '@dstnt/tokens';

<Icon name="Check" color={colors.primary.default} />
<Icon name="Warning" color={colors.warning.default} />
<Icon name="Error" color={colors.error.default} />
```

## Semantic DOM

Иконка рендерится как `<span>` с вложенным SVG:

```html
<span style="display: inline-flex; color: currentColor;">
  <svg width="24" height="24" viewBox="0 0 24 24">
    <path fill="currentColor" ... />
  </svg>
</span>
```

## Best Practices

### Использование цветов

✅ **ПРАВИЛЬНО:**
```tsx
import { colors } from '@dstnt/tokens';

<Icon name="Check" color={colors.primary.default} />
```

❌ **НЕПРАВИЛЬНО:**
```tsx
<Icon name="Check" color="#0062ff" />  {/* Хардкод - запрещено! */}
```

### Выбор размера

- **S (16px)** - для маленьких кнопок, inline иконок в тексте
- **M (24px)** - стандартный размер, для большинства случаев
- **L (32px)** - для больших кнопок, выделенных элементов
- **XL (48px)** - для hero секций, пустых состояний

### Выбор толщины

- **1px** - для тонких, минималистичных интерфейсов
- **2px** - для более заметных, выразительных иконок

## Использование в других компонентах

### В Button

```tsx
import { Button } from '@dstnt/components/Button';
import { Icon } from '@dstnt/components/Icon';

<Button 
  type="Primary" 
  leftIcon={<Icon name="Add_Plus" size="M" />}
>
  Add Item
</Button>
```

## Ссылки на Figma

- **Файл иконок**: https://www.figma.com/design/dXjrLWZXtCBZr9jnqJkOGq/-TNT--Icon-pack
- **File Key**: dXjrLWZXtCBZr9jnqJkOGq
- **Документация**: `ICONS_FIGMA.md`

## Примечания

- Все иконки автоматически заменяют `fill` на `currentColor` для поддержки кастомных цветов
- Размеры устанавливаются автоматически через атрибуты `width` и `height`
- Иконки загружаются динамически через Vite
- Поддерживается 510+ уникальных иконок из 14 категорий

