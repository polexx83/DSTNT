# RadioButton

Компонент радиокнопки с поддержкой 6 вариантов: Active (On/Off) × Type (Default/Error/Disable). Размер: 24×24px внешний контейнер, 20×20px внутренний круг. Поддерживает вариант с текстом (RadioButton.Text) для использования с заголовком и описанием.

## Когда использовать

- ✅ Выбор одного элемента из группы вариантов (взаимоисключающий выбор)
- ✅ Выбор в формах с опциями типа "да/нет" или "один из списка"
- ✅ Валидация форм (Error тип для отображения ошибок)
- ✅ Disabled состояние для недоступных опций
- ✅ Компоненты с текстом для списков выбора с описаниями

## API

### RadioButtonProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `checked` | Выбрана ли радиокнопка | `boolean` | `false` | No |
| `type` | Тип радиокнопки | `'Default' \| 'Error' \| 'Disable'` | `'Default'` | No |
| `disabled` | Отключено ли взаимодействие | `boolean` | `false` | No |
| `onChange` | Обработчик изменения состояния | `(checked: boolean) => void` | - | No |
| `onClick` | Обработчик клика | `(event: React.MouseEvent<HTMLDivElement>) => void` | - | No |
| `className` | Дополнительный CSS класс | `string` | - | No |

### RadioButtonTextProps

Расширяет `RadioButtonProps` и добавляет:

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `title` | Заголовок рядом с радиокнопкой | `string` | - | Yes |
| `description` | Описание под заголовком | `string` | - | No |

## Примеры

### Базовый RadioButton

```tsx
import { RadioButton } from '@dstnt/components';

<RadioButton checked={false} type="Default" />
```

### Выбранный RadioButton

```tsx
<RadioButton checked={true} type="Default" />
```

### Все типы

```tsx
<RadioButton checked={false} type="Default" />
<RadioButton checked={false} type="Error" />
<RadioButton checked={false} type="Disable" />
```

### Все состояния Active

```tsx
<RadioButton checked={false} type="Default" />
<RadioButton checked={true} type="Default" />
```

### С обработчиком

```tsx
const [checked, setChecked] = useState(false);

<RadioButton 
  checked={checked}
  onChange={(newChecked) => setChecked(newChecked)}
/>
```

### RadioButton с текстом

```tsx
<RadioButton.Text
  checked={false}
  title="Item Name"
  description="Description"
/>
```

### RadioButton с текстом (только заголовок)

```tsx
<RadioButton.Text
  checked={true}
  title="Option 1"
/>
```

### Error RadioButton

```tsx
<RadioButton 
  checked={true}
  type="Error"
/>
```

### Disabled RadioButton

```tsx
<RadioButton 
  checked={false}
  type="Disable"
/>

// Или через disabled prop
<RadioButton 
  checked={false}
  disabled={true}
/>
```

### Группа радиокнопок

```tsx
const [selected, setSelected] = useState('option1');

<div>
  <RadioButton.Text
    checked={selected === 'option1'}
    onChange={() => setSelected('option1')}
    title="Option 1"
    description="First option"
  />
  <RadioButton.Text
    checked={selected === 'option2'}
    onChange={() => setSelected('option2')}
    title="Option 2"
    description="Second option"
  />
  <RadioButton.Text
    checked={selected === 'option3'}
    onChange={() => setSelected('option3')}
    title="Option 3"
    description="Third option"
  />
</div>
```

## Состояния

Компонент имеет следующие визуальные состояния:

1. **Active=Off, Type=Default** - не выбран, стандартный тип
2. **Active=On, Type=Default** - выбран, стандартный тип
3. **Active=Off, Type=Error** - не выбран, тип ошибки
4. **Active=On, Type=Error** - выбран, тип ошибки
5. **Active=Off, Type=Disable** - не выбран, отключен
6. **Active=On, Type=Disable** - выбран, отключен

## Структура токенов

Компонент использует следующие токены из дизайн-системы:

### Цвета

- `colors.static.white` (#ffffff) - фон внутреннего круга для Active=On
- `colors.primary.default` (#0062ff) - граница для Active=On, Type=Default
- `colors.error.default` (#f64e4e) - граница для Type=Error
- `colors.error.light` (#fae6e7) - фон для Active=Off, Type=Error (проверить точное значение)
- `colors.text.secondary` (#8d939d) - граница для Type=Disable
- `colors.gray[900]` (#2b313b) - цвет текста Title
- `#9ca0a7` - граница для Active=Off, Type=Default (TODO: добавить в токены)
- `#e7e8ec` - фон для Active=Off, Type=Disable (TODO: добавить в токены)
- `#626f84` - цвет текста Description (TODO: добавить в токены)

### Типографика

- **Title Text**:
  - `fontSize: '14px'` (из Figma)
  - `fontWeight: 500` (Medium)
  - `lineHeight: '16px'` (из Figma: lineHeightPx 16)
  - `color: colors.gray[900]` (#2b313b)
  - `fontFamily: typography.fontFamily.base` (Noto Sans)
  - `letterSpacing: 0`

- **Description**:
  - `fontSize: '12px'` (из Figma)
  - `fontWeight: 500` (Medium)
  - `lineHeight: '12px'` (из Figma: lineHeightPx 12)
  - `color: '#626f84'` (TODO: добавить в токены)
  - `fontFamily: typography.fontFamily.base` (Noto Sans)
  - `letterSpacing: 0`

### Отступы

- `spacing.sm` (8px) - gap между radio и текстом в RadioButton.Text
- `spacing.xs` (4px) - gap между Title и Description в RadioButton.Text
- `6px` - padding top/bottom в Text блоке (из Figma, TODO: добавить в токены)

### Границы

- `borders.radius.full` (20px) - cornerRadius для внутреннего круга (полный круг)
- `borders.width.base` (2px) - ширина границы для Active=Off
- `6px` - ширина границы для Active=On (из Figma)

### Размеры

- Внешний контейнер: 24×24px
- Внутренний круг: 20×20px

## Semantic DOM

### RadioButton

```html
<div role="radio" aria-checked="true/false" aria-disabled="true/false" tabIndex="0">
  <div style="...circle styles..."></div>
</div>
```

### RadioButton.Text

```html
<div role="radio" aria-checked="true/false" aria-disabled="true/false" tabIndex="0">
  <RadioButton ... />
  <div>
    <span>Title Text</span>
    <span>Description</span>
  </div>
</div>
```

## Accessibility

- ✅ Компонент поддерживает навигацию с клавиатуры (Enter/Space для выбора)
- ✅ ARIA атрибуты настроены автоматически (`role="radio"`, `aria-checked`, `aria-disabled`)
- ✅ Поддерживается работа со screen readers
- ✅ Правильный `tabIndex` для навигации (0 для активных, -1 для disabled)

## Best Practices

### Когда использовать RadioButton

- ✅ Для выбора одного варианта из группы (взаимоисключающий выбор)
- ✅ Когда нужно показать несколько опций, из которых можно выбрать только одну
- ✅ В формах для выбора опций с описанием

### Когда НЕ использовать RadioButton

- ❌ Для множественного выбора (используйте CheckBox)
- ❌ Для переключения состояния (on/off) (используйте Switcher)
- ❌ Для простых бинарных выборов без группы (может быть лучше использовать Button или CheckBox)

### Рекомендации

1. **Группировка**: Всегда группируйте связанные RadioButton в один контейнер
2. **Навигация**: Используйте стрелки вверх/вниз для навигации между радиокнопками в группе
3. **Валидация**: Используйте `type="Error"` для отображения ошибок валидации
4. **Описание**: Используйте `RadioButton.Text` с description для лучшего UX когда нужно объяснить опцию

### Чеклист проверки

- [ ] Все радиокнопки в группе связаны логически
- [ ] Одна радиокнопка всегда выбрана (или явно указано что выбор необязателен)
- [ ] Error тип используется только для ошибок валидации
- [ ] Disabled состояние применяется для недоступных опций
- [ ] Описания в RadioButton.Text помогают пользователю принять решение

## Design Notes

> **Из Figma**: RadioButton используется для выбора одного элемента из группы взаимоисключающих опций. Всего 6 визуальных вариантов (Active On/Off × Type Default/Error/Disable). Вариант с текстом (RadioButton_Text) включает заголовок и опциональное описание с точными стилями из дизайн-системы.

**Ссылки на Figma:**
- RadioButton: [https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3719-18155](https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3719-18155)
- RadioButton_Text: [https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3719-18274](https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3719-18274)

## Changelog

### v0.1.0
- Начальная версия компонента
- Реализованы все 6 вариантов RadioButton (Active × Type)
- Реализован RadioButton.Text с текстом
- Применены точные текстовые стили из Figma
- Добавлена поддержка доступности (ARIA, клавиатура)

