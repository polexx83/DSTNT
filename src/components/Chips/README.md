# Chips

Компонент чипса для фильтров и тегов. Можно использовать как фильтры или как дополнительный ряд чипсов на странице. Поддерживает варианты через комбинацию свойств: Active (On/Off), Type (Default/Plus/Select/Avatar), State (Default/Hover/Click/Disable), Stroke (On/Off). Для Type=Select поддерживается выпадающий список с выбором опций. Для Type=Avatar поддерживается отображение аватара пользователя. Иконка закрытия реализована через компонент ButtonIconOnly.

## Когда использовать

- ✅ **Используйте** когда нужно отобразить выбранные фильтры
- ✅ **Используйте** когда требуется показать теги или метки
- ✅ **Используйте** когда нужно добавить элемент (Type=Plus)
- ✅ **Используйте** для интерактивных фильтров с возможностью удаления
- ✅ **Используйте** когда нужен выбор из списка опций (Type=Select)
- ✅ **Используйте** когда нужно отобразить чипс с аватаром пользователя (Type=Avatar)

## Ссылка на Figma

https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3669-16985&t=aTDk8QIecfocFmp3-4

## API

### ChipsProps

| Параметр | Описание | Тип | По умолчанию | Обязательный |
|----------|----------|-----|--------------|--------------|
| `text` | Текст чипса (не используется для Type=Plus) | `string` | - | Нет |
| `active` | Активное состояние | `'On' \| 'Off'` | `'Off'` | Нет |
| `type` | Тип чипса | `'Default' \| 'Plus' \| 'Select' \| 'Avatar'` | `'Default'` | Нет |
| `state` | Состояние чипса (контролируемое) | `'Default' \| 'Hover' \| 'Click' \| 'Disable'` | - | Нет |
| `stroke` | Наличие обводки (работает только с Active=On) | `'On' \| 'Off'` | `'Off'` | Нет |
| `disabled` | Отключить взаимодействие (автоматически устанавливает state=Disable) | `boolean` | `false` | Нет |
| `onClose` | Обработчик клика на иконку закрытия | `() => void` | - | Нет |
| `onClick` | Обработчик клика на чипс | `(event: React.MouseEvent<HTMLDivElement>) => void` | - | Нет |
| `dropdownItems` | Элементы выпадающего списка (для Type=Select) | `ChipsDropdownItem[]` | - | Нет |
| `onDropdownItemClick` | Обработчик выбора элемента выпадающего списка | `(item: ChipsDropdownItem) => void` | - | Нет |
| `avatar` | Пропсы для Avatar (для Type=Avatar) | `Omit<AvatarProps, 'size'>` | - | Нет |
| `className` | CSS класс | `string` | - | Нет |

## Примеры

### Базовое использование

```tsx
import { Chips } from '@dstnt/components';

function Example() {
  return (
    <Chips text="Item Name" />
  );
}
```

### Активное состояние

```tsx
function Example() {
  return (
    <>
      <Chips text="Inactive" active="Off" />
      <Chips text="Active" active="On" />
    </>
  );
}
```

### Тип Plus

```tsx
function Example() {
  return (
    <Chips type="Plus" />
  );
}
```

### Тип Select с выпадающим списком

```tsx
function Example() {
  const [selectedItem, setSelectedItem] = useState('1');
  
  const dropdownItems = [
    { id: '1', label: 'Маленький', selected: selectedItem === '1' },
    { id: '2', label: 'Средний', selected: selectedItem === '2' },
    { id: '3', label: 'Большой', selected: selectedItem === '3' },
  ];
  
  return (
    <Chips
      text="Размер элемента"
      type="Select"
      dropdownItems={dropdownItems}
      onDropdownItemClick={(item) => setSelectedItem(item.id)}
    />
  );
}
```

### Тип Avatar с аватаром пользователя

```tsx
function Example() {
  return (
    <Chips 
      text="User Name" 
      type="Avatar"
      avatar={{ src: "/avatar.jpg", alt: "User" }}
      onClose={() => console.log('Closed')}
    />
  );
}
```

### С обводкой

```tsx
function Example() {
  return (
    <>
      <Chips text="No Border" active="On" stroke="Off" />
      <Chips text="With Border" active="On" stroke="On" />
    </>
  );
}
```

### С иконкой закрытия

```tsx
function Example() {
  return (
    <Chips 
      text="Removable" 
      onClose={() => console.log('Closed')}
    />
  );
}
```

### Состояния

```tsx
function Example() {
  return (
    <>
      <Chips text="Default" state="Default" />
      <Chips text="Hover" state="Hover" />
      <Chips text="Click" state="Click" />
      <Chips text="Disabled" disabled />
    </>
  );
}
```

### Все варианты Active=Off

```tsx
function Example() {
  return (
    <>
      <Chips text="Default" active="Off" type="Default" />
      <Chips type="Plus" active="Off" />
      <Chips text="Select" active="Off" type="Select" />
      <Chips text="Avatar" active="Off" type="Avatar" avatar={{ src: "/avatar.jpg", alt: "User" }} />
      <Chips text="Hover" active="Off" state="Hover" />
      <Chips text="Click" active="Off" state="Click" />
      <Chips text="Disabled" active="Off" disabled />
    </>
  );
}
```

### Все варианты Active=On

```tsx
function Example() {
  return (
    <>
      <Chips text="Default" active="On" stroke="Off" />
      <Chips text="With Border" active="On" stroke="On" />
      <Chips text="Hover" active="On" state="Hover" stroke="Off" />
      <Chips text="Hover Border" active="On" state="Hover" stroke="On" />
      <Chips text="Click" active="On" state="Click" stroke="Off" />
      <Chips text="Click Border" active="On" state="Click" stroke="On" />
    </>
  );
}
```

## Состояния

Компонент имеет следующие визуальные состояния:

1. **Default** - стандартное состояние
2. **Hover** - при наведении курсора (автоматически определяется)
3. **Click** - при нажатии (автоматически определяется)
4. **Disable** - отключенное состояние (через `disabled={true}`)

## Design Tokens

Компонент использует следующие токены дизайна:

- `colors.primary.*` - цвета для активного состояния (#0062ff, #0046e2, #0132b0)
- `colors.text.*` - цвета текста (#2b313b, #8d939d)
- `colors.gray.*` - серые цвета (#e2e5e9, #2b313b)
- `colors.static.white` - белый фон (#ffffff)
- `colors.info.light` - светлый фон для Type=Plus (#edf5ff)
- `colors.border.light` - светлая обводка (#dde3ea)
- `spacing.md` - горизонтальный padding (16px)
- `spacing.sm` - padding для Type=Plus (8px)
- `typography.desktop.body.body100Short` - типографика (14px, fontWeight: 500, lineHeight: 1.15)
- `borders.radius.xxl` - радиус скругления (20px)

## Accessibility

- Компонент поддерживает навигацию с клавиатуры (tabIndex)
- ARIA атрибуты настроены автоматически (role="button", aria-disabled)
- Поддерживается работа со screen readers

## Design Notes

> **Из Figma**: Компонент можно использовать как фильтры или как дополнительный ряд чипсов на странице. Поддерживает комбинацию свойств: Active (On/Off), Type (Default/Plus/Select), State (Default/Hover/Click/Disable), Stroke (On/Off). Для Type=Select поддерживается выпадающий список с выбором опций.

**Текстовые стили из Figma:**
- fontSize: 14px
- fontWeight: 500 (Medium)
- lineHeight: 16px (1.14)
- fontFamily: Noto Sans

## Changelog

### v0.2.0
- Добавлен Type=Avatar для отображения чипса с аватаром пользователя
- Иконка закрытия заменена на ButtonIconOnly компонент (Type=Ghost, Size=S) согласно Figma
- Обновлены иконки: используется Close_MD вместо Close_Circle для соответствия Figma
- Добавлен prop `avatar` для Type=Avatar

### v0.1.0
- Начальная версия компонента
- Поддержка всех вариантов из Figma: Active (On/Off), Type (Default/Plus/Select), State (Default/Hover/Click/Disable), Stroke (On/Off)
- Интеграция с Icon компонентом для иконок плюса и стрелки вниз (Caret_Down_MD)
- Поддержка выпадающего списка для Type=Select

