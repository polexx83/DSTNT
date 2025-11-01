# Switcher

Компонент переключателя (toggle) с поддержкой 2 состояний: On/Off. Поддерживает состояния Default, Hover, Active и типы Default, Disable, Error. Есть вариант с текстом (Switcher.Text) для использования с лейблом и хелпером.

## Когда использовать

- Включение/выключение функций и настроек
- Переключение режимов отображения
- Вкл/выкл уведомлений
- Фильтры с двумя состояниями
- Быстрые настройки в интерфейсе

## API

### SwitcherProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `checked` | Включен ли switcher | `boolean` | `false` | No |
| `type` | Тип switcher | `'Default' \| 'Disable' \| 'Error'` | `'Default'` | No |
| `state` | Состояние switcher (контролируемое) | `'Default' \| 'Hover' \| 'Active'` | - | No |
| `disabled` | Отключено ли взаимодействие | `boolean` | `false` | No |
| `onChange` | Обработчик изменения состояния | `(checked: boolean) => void` | - | No |
| `onClick` | Обработчик клика | `(event: React.MouseEvent<HTMLDivElement>) => void` | - | No |
| `className` | Дополнительный CSS класс | `string` | - | No |

### SwitcherTextProps

Расширяет `SwitcherProps` и добавляет:

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `label` | Заголовок слева от switcher | `string` | - | No |
| `helper` | Текст справа от switcher | `string` | - | No |

## Примеры

### Базовый switcher

```tsx
<Switcher checked={false} type="Default" />
```

### Включенный switcher

```tsx
<Switcher checked={true} type="Default" />
```

### Все типы

```tsx
<Switcher checked={false} type="Default" />
<Switcher checked={false} type="Disable" />
<Switcher checked={false} type="Error" />
```

### Все состояния

```tsx
<Switcher checked={false} type="Default" state="Default" />
<Switcher checked={false} type="Default" state="Hover" />
<Switcher checked={false} type="Default" state="Active" />
```

### С обработчиком

```tsx
const [checked, setChecked] = useState(false);

<Switcher 
  checked={checked}
  onChange={(newChecked) => setChecked(newChecked)}
/>
```

### Switcher с текстом (Toggle) - label слева

```tsx
<Switcher.Text
  checked={false}
  label="Enable notifications"
  helper="Get updates about your activity"
/>
```

### Switcher с текстом - только helper

```tsx
<Switcher.Text
  checked={true}
  helper="On"
/>
```

### Error switcher

```tsx
<Switcher 
  checked={true}
  type="Error"
  state="Active"
/>
```

### Disabled switcher

```tsx
<Switcher 
  checked={false}
  type="Disable"
/>

// Или через disabled prop
<Switcher 
  checked={false}
  disabled={true}
/>
```

## Структура токенов

Компонент использует следующие токены из дизайн-системы:

- **Цвета**: 
  - `colors.static.white` (#ffffff) - фон кнопки переключателя
  - `colors.primary.default` (#0062ff) - фон включенного состояния
  - `colors.error.default` (#f64e4e) - Error тип
  - `colors.text.primary` (#161617) - текст label
  - `colors.text.secondary` (#8d939d) - текст helper и disable состояние
  - `#ddd5e4` - фон выключенного состояния (альтернативный серый)
  - `#a6c7ff` - hover фон (требуется токен)
  - `#e7e8ec` - disable фон (требуется токен)
  - `#fae6e7` - error hover фон (требуется токен)
- **Типографика**: 
  - `typography.desktop.body.body100Short.*` для label (14px)
  - `typography.desktop.caption.caption1.*` для helper (12px)
- **Отступы**: `spacing.*` для отступов между элементами
- **Радиусы**: `borders.radius.xl` (10px) - радиус switcher
- **Границы**: Не используются (switcher без обводки)
- **Анимации**: `animations.transitions.color` для плавных переходов
- **Тени**: `boxShadow: '0 0 16px rgba(0, 0, 0, 0.04)'` - тень кнопки

## Best Practices

1. Используйте `type="Default"` для обычных переключателей
2. Используйте `type="Disable"` или `disabled={true}` для неактивных элементов
3. Используйте `type="Error"` для валидации форм
4. Используйте `Switcher.Text` когда нужен label или helper рядом с переключателем
5. Всегда используйте `onChange` для отслеживания изменений состояния
6. Для контролируемых компонентов используйте `checked` prop вместе с `onChange`
7. Компонент автоматически управляет hover и active состояниями, но можно передать `state` для контролируемых состояний

## Доступность

Компонент реализует следующие функции доступности:
- `role="switch"` - семантическая роль
- `aria-checked` - состояние включения
- `aria-disabled` - состояние отключения
- `tabIndex` - управление фокусом (отключен для disabled элементов)
- Поддержка навигации с клавиатуры (пробел для переключения)

## Figma

- **Основной компонент (Switcher_Master)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3628-17787
- **Страница компонентов**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3488-10821

## Технические детали

- Компонент автоматически управляет hover и active состояниями
- Может принимать `state` prop для контролируемых состояний
- Размер switcher фиксированный: 38×20px
- Размер кнопки внутри: 16×16px
- Радиус скругления: 10px (используется borders.radius.xl)
- Анимация перехода кнопки: 0.2s ease
- Использует inline стили для изоляции компонента
- Все токены берутся из централизованного источника
- Switcher.Text - это статический метод компонента Switcher для удобного использования

## Известные ограничения

1. **Hover цвета**: Некоторые цвета (hover фон #a6c7ff, error hover фон #fae6e7) используют хардкод вместо токенов
2. **Disable фон**: Цвет #e7e8ec использует хардкод вместо токена
3. **Фон выключенного состояния**: Цвет #ddd5e4 (близок к #dde3ea) использует хардкод вместо токена

Рекомендуется добавить эти значения в систему токенов для консистентности.

