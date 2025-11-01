# Accordion

Компонент аккордеона с поддержкой разных размеров (S, L), состояний открытости (On/Off) и состояний взаимодействия (Normal, Hover, Click). Поддерживает дополнительный вариант с чекбоксами и автоматическим слайдером при количестве элементов > 5.

## Когда использовать

- Списки с раскрывающимися секциями
- Фильтры и настройки с множественным выбором
- FAQ секции
- Деревья категорий
- Группировка контента по темам

## API

### AccordionProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `title` | Заголовок аккордеона | `string` | - | Yes |
| `description` | Описание под заголовком | `string` | - | No |
| `tag` | Тег в заголовке | `string \| React.ReactNode` | - | No |
| `size` | Размер аккордеона | `'S' \| 'L'` | `'S'` | No |
| `open` | Открыт ли аккордеон (неуправляемый) | `'On' \| 'Off'` | `'Off'` | No |
| `isOpen` | Контролируемое состояние открытости | `boolean` | - | No |
| `onToggle` | Callback при изменении состояния открытости | `(isOpen: boolean) => void` | - | No |
| `state` | Состояние компонента (контролируемое) | `'Normal' \| 'Hover' \| 'Click'` | - | No |
| `checkboxItems` | Дополнительный вариант: список чекбоксов | `AccordionCheckboxItem[]` | - | No |
| `onCheckboxChange` | Callback при изменении состояния чекбоксов | `(items: AccordionCheckboxItem[]) => void` | - | No |
| `showSlider` | Показывать ли слайдер (автоматически при > 5 элементов) | `boolean` | - | No |
| `children` | Контент аккордеона (отображается когда открыт) | `React.ReactNode` | - | No |
| `onClick` | Обработчик клика | `(event: React.MouseEvent<HTMLDivElement>) => void` | - | No |
| `className` | Дополнительный CSS класс | `string` | - | No |

### AccordionCheckboxItem

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `id` | Идентификатор элемента | `string` | - | Yes |
| `label` | Текст элемента | `string` | - | Yes |
| `checked` | Выбран ли элемент | `boolean` | `false` | No |

## Примеры

### Базовый аккордеон

```tsx
<Accordion 
  title="Item Name" 
  description="Description"
  size="S"
>
  <div>Content here</div>
</Accordion>
```

### С тегом

```tsx
<Accordion 
  title="Item Name"
  tag="8"
  size="L"
>
  <div>Content here</div>
</Accordion>
```

### Управляемый аккордеон

```tsx
const [isOpen, setIsOpen] = useState(false);

<Accordion 
  title="Item Name"
  isOpen={isOpen}
  onToggle={setIsOpen}
>
  <div>Content here</div>
</Accordion>
```

### Все размеры

```tsx
<Accordion title="Small" size="S">
  <div>Content</div>
</Accordion>

<Accordion title="Large" size="L">
  <div>Content</div>
</Accordion>
```

### С чекбоксами

```tsx
<Accordion
  title="Фильтры"
  checkboxItems={[
    { id: '1', label: 'Все', checked: true },
    { id: '2', label: 'Вариант 1', checked: false },
    { id: '3', label: 'Вариант 2', checked: false },
  ]}
  onCheckboxChange={(items) => console.log(items)}
/>
```

### С чекбоксами и слайдером (> 5 элементов)

```tsx
<Accordion
  title="Категории"
  checkboxItems={[
    { id: '1', label: 'Все', checked: true },
    { id: '2', label: 'Категория 1', checked: false },
    { id: '3', label: 'Категория 2', checked: false },
    { id: '4', label: 'Категория 3', checked: false },
    { id: '5', label: 'Категория 4', checked: false },
    { id: '6', label: 'Категория 5', checked: false },
    { id: '7', label: 'Категория 6', checked: false },
  ]}
  onCheckboxChange={(items) => console.log(items)}
/>
```

### С управляемым состоянием

```tsx
<Accordion 
  title="Item Name"
  state="Hover"
>
  <div>Content</div>
</Accordion>
```

## Структура токенов

Компонент использует следующие токены из дизайн-системы:

- **Цвета**: 
  - `colors.static.white` (#ffffff) - фон аккордеона
  - `colors.primary.default` (#0062ff) - border и иконка Click
  - `colors.primary.hover` (#1760cf) - border Hover
  - `colors.primary.active` (#0046e2) - border Click
  - `colors.primary.darker` (#0132b0) - иконка Click
  - `colors.gray[900]` (#2b313b) - заголовок и иконка Normal
  - `colors.gray[700]` (#626f84) - описание
  - `colors.gray[600]` (#74777f) - иконка Hover
  - `colors.gray[500]` (#a7b0be) - текст в теге
  - `colors.light.cardPrimary` (#f6f6f6) - фон тега
- **Типографика**: 
  - `typography.desktop.button.buttonM.*` для Size=S (заголовок)
  - `typography.desktop.subtitle.subtitle1.*` для Size=L (заголовок)
  - `typography.desktop.caption.caption1.*` для описания
  - `typography.desktop.body.body100Short.*` для текста чекбоксов
- **Отступы**: `spacing.*` для внутренних отступов
- **Радиусы**: `borders.radius.base` (12px) для контейнера, `borders.radius.sm` (8px) для тега
- **Анимации**: `transition: 'all 0.2s ease'` для плавных переходов

## Иконки

Компонент использует разные иконки в зависимости от размера:

- **Size=S**: `Arrow / Caret_Down_MD` / `Arrow / Caret_Up_MD` (треугольник)
- **Size=L**: `Arrow / Chevron_Down` / `Arrow / Chevron_Up` (две линии)

Иконки автоматически поворачиваются при открытии/закрытии аккордеона.

## Чекбоксы и слайдер

При использовании `checkboxItems`:

- Автоматически отображается список чекбоксов с текстом
- При количестве элементов > 5 автоматически появляется вертикальный слайдер (scrollbar)
- Максимальная высота списка: 148px
- Слайдер реализован через стилизацию нативного scrollbar (ширина: 4px)

## Best Practices

1. Используйте Size=S для компактных списков и форм
2. Используйте Size=L для крупных заголовков и важных секций
3. Используйте тег для отображения количества элементов или меток
4. Используйте управляемый режим (`isOpen` + `onToggle`) для синхронизации состояния с родительским компонентом
5. Для множественного выбора используйте `checkboxItems` вместо обычного `children`
6. Чекбоксы не переключают аккордеон - клик обрабатывается отдельно

## Figma

- **Основной компонент (Accordion_Master)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3628-19938
- **Состояния (State)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12274-29961
- **Дополнительный вариант (Accordion_with_point)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3821-19593

## Технические детали

- Компонент автоматически управляет hover и pressed состояниями
- Может принимать `state` prop для контролируемых состояний
- Поддерживает управляемый и неуправляемый режимы работы
- Использует inline стили для изоляции компонента
- Все токены берутся из централизованного источника
- Чекбоксы имеют локальное состояние с синхронизацией через callback
- Слайдер автоматически показывается при количестве элементов > 5


