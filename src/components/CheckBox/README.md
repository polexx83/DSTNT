# CheckBox

Компонент чекбокса с поддержкой 10 вариантов: 3 состояния (Default, Hover, Active) × 5 типов (Default, Disable, Multi Chose, Error, Success). Поддерживает вариант с текстом (CheckBox.Text) для использования с заголовком и описанием.

## Когда использовать

- Выбор одного или нескольких элементов из списка
- Согласие с условиями и политиками
- Фильтры и настройки с множественным выбором
- Валидация форм (Error тип)
- Подтверждение успешных действий (Success тип)

## API

### CheckBoxProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `checked` | Выбран ли чекбокс | `boolean` | `false` | No |
| `type` | Тип чекбокса | `'Default' \| 'Disable' \| 'Multi Chose' \| 'Error' \| 'Success'` | `'Default'` | No |
| `state` | Состояние чекбокса (контролируемое) | `'Default' \| 'Hover' \| 'Active'` | - | No |
| `disabled` | Отключено ли взаимодействие | `boolean` | `false` | No |
| `onChange` | Обработчик изменения состояния | `(checked: boolean) => void` | - | No |
| `onClick` | Обработчик клика | `(event: React.MouseEvent<HTMLDivElement>) => void` | - | No |
| `className` | Дополнительный CSS класс | `string` | - | No |

### CheckBoxTextProps

Расширяет `CheckBoxProps` и добавляет:

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `title` | Заголовок рядом с чекбоксом | `string` | - | Yes |
| `description` | Описание под заголовком | `string` | - | No |

## Примеры

### Базовый чекбокс

```tsx
<CheckBox checked={false} type="Default" />
```

### Выбранный чекбокс

```tsx
<CheckBox checked={true} type="Default" />
```

### Все типы

```tsx
<CheckBox checked={false} type="Default" />
<CheckBox checked={false} type="Disable" />
<CheckBox checked={false} type="Multi Chose" />
<CheckBox checked={false} type="Error" />
<CheckBox checked={false} type="Success" />
```

### Все состояния

```tsx
<CheckBox checked={false} type="Default" state="Default" />
<CheckBox checked={false} type="Default" state="Hover" />
<CheckBox checked={false} type="Default" state="Active" />
```

### С обработчиком

```tsx
const [checked, setChecked] = useState(false);

<CheckBox 
  checked={checked}
  onChange={(newChecked) => setChecked(newChecked)}
/>
```

### Чекбокс с текстом

```tsx
<CheckBox.Text
  checked={false}
  title="Item Name"
  description="Description"
/>
```

### Чекбокс с текстом (только заголовок)

```tsx
<CheckBox.Text
  checked={true}
  title="Agree to terms"
/>
```

### Error чекбокс

```tsx
<CheckBox 
  checked={true}
  type="Error"
  state="Active"
/>
```

### Success чекбокс

```tsx
<CheckBox 
  checked={true}
  type="Success"
/>
```

### Disabled чекбокс

```tsx
<CheckBox 
  checked={false}
  type="Disable"
/>

// Или через disabled prop
<CheckBox 
  checked={false}
  disabled={true}
/>
```

### Multi Chose чекбокс

```tsx
<CheckBox 
  checked={true}
  type="Multi Chose"
/>
```

## Структура токенов

Компонент использует следующие токены из дизайн-системы:

- **Цвета**: 
  - `colors.static.white` (#ffffff) - фон чекбокса
  - `colors.primary.default` (#0062ff) - фон выбранного чекбокса
  - `colors.gray[600]` (#74777f) - обводка Default состояния
  - `colors.text.primary` (#161617) - текст заголовка
  - `colors.text.secondary` (#8d939d) - текст описания и disable состояние
  - `colors.error.default` (#f64e4e) - Error тип
  - `colors.error.light` (#f9e5e7) - фон Error состояния (близко)
  - `colors.success.light` (#e1fbe6) - фон Success состояния (близко)
  - `#a6c7ff` - hover фон (требуется токен)
  - `#6fa3ff` - hover border (требуется токен)
  - `#2abb5a` - Success border (требуется токен)
  - `#9ca0a7` - Multi Chose border (требуется токен)
- **Типографика**: 
  - `typography.desktop.body.body100Short.*` для заголовка (14px)
  - `typography.desktop.caption.caption1.*` для описания (12px)
- **Отступы**: `spacing.*` для отступов между элементами
- **Радиусы**: `5px` - радиус чекбокса (TODO: добавить токен, сейчас хардкод)
- **Границы**: `borders.width.base` (2px) - толщина обводки
- **Анимации**: `animations.transitions.color` для плавных переходов

## Иконки

Компонент использует иконку `Interface / Check` для отображения галочки в выбранном состоянии:
- Размер: S (16px)
- Толщина линии: 2px
- Цвет: белый для Default типа, серый для Disable типа

## Best Practices

1. Используйте `type="Default"` для обычных чекбоксов в формах
2. Используйте `type="Disable"` или `disabled={true}` для неактивных элементов
3. Используйте `type="Multi Chose"` для множественного выбора элементов
4. Используйте `type="Error"` для валидации форм (когда выбор обязателен, но не сделан)
5. Используйте `type="Success"` для подтверждения успешных действий
6. Используйте `CheckBox.Text` когда нужен заголовок или описание рядом с чекбоксом
7. Всегда используйте `onChange` для отслеживания изменений состояния
8. Для контролируемых компонентов используйте `checked` prop вместе с `onChange`
9. Компонент автоматически управляет hover и active состояниями, но можно передать `state` для контролируемых состояний

## Доступность

Компонент реализует следующие функции доступности:
- `role="checkbox"` - семантическая роль
- `aria-checked` - состояние выбора
- `aria-disabled` - состояние отключения
- `tabIndex` - управление фокусом (отключен для disabled элементов)
- Поддержка навигации с клавиатуры (пробел для переключения)

## Figma

- **Основной компонент (CheckBox)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3489-13594&t=aTDk8QIecfocFmp3-4
- **Компонент с текстом (Checkbox_Text)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3488-10845&t=aTDk8QIecfocFmp3-4
- **Страница компонентов**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3488-10821&t=aTDk8QIecfocFmp3-4

## Технические детали

- Компонент автоматически управляет hover и active состояниями
- Может принимать `state` prop для контролируемых состояний
- Размер чекбокса фиксированный: 20×20px
- Радиус скругления: 5px (TODO: добавить токен)
- Использует inline стили для изоляции компонента
- Все токены берутся из централизованного источника
- Иконка Check загружается динамически через компонент Icon
- CheckBox.Text - это статический метод компонента CheckBox для удобного использования

## Известные ограничения

1. **Радиус чекбокса**: Используется хардкод `5px` вместо токена (в Figma 5px, а `borders.radius.sm = 8px`)
2. **Hover цвета**: Некоторые цвета (hover фон #a6c7ff, hover border #6fa3ff) используют хардкод вместо токенов
3. **Multi Chose и Success border**: Цвета (#9ca0a7, #2abb5a) используют хардкод вместо токенов

Рекомендуется добавить эти значения в систему токенов для консистентности.

