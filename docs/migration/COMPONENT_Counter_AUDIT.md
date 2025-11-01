# Аудит реализации компонента Counter

> Анализ проблем реализации компонента Counter по сравнению с Figma

## Критические проблемы

### 1. ❌ НЕ ИСПОЛЬЗУЕТСЯ КОМПОНЕНТ Button Icon Only

**Проблема:**
- В Figma Counter использует компонент **Button Icon Only** (nodeId: 3315:114511)
- В моей реализации я создал собственные кнопки `<button>` вместо использования Button компонента

**Из Figma:**
```
Counter
  ├── Button Icon Only (Size=S, Type=Ghost, State=Default) - кнопка минус
  ├── Text (значение)
  └── Button Icon Only (Size=S, Type=Ghost, State=Default/Active) - кнопка плюс
```

**Что я сделал:**
```tsx
<button style={...}>
  <Icon name="Remove_Minus" />
</button>
```

**Что должно быть:**
```tsx
<Button 
  type="Ghost" 
  size="S"
  state={variant === 'minus' ? 'pressed' : 'default'}
  leftIcon={<Icon name="Remove_Minus" />}
/>
```

### 2. ❌ НЕПРАВИЛЬНАЯ СТРУКТУРА КОМПОНЕНТА

**Проблема:**
- В Figma Button Icon Only - это отдельный компонент с вариантами (Default, Hover, Active)
- В моей реализации я создал обычные `<button>` элементы со стилями

**Из Figma:**
- Button Icon Only = COMPONENT_SET с вариантами State (Default, Hover, Active)
- Используется Type=Ghost, Size=S
- Имеет cornerRadius: 20px
- Содержит Button Master внутри с cornerRadius: 8px

### 3. ❌ НЕПРАВИЛЬНЫЕ ЦВЕТА ИКОНОК

**Проблема:**
Из Figma видно разные цвета для разных состояний:
- **Default**: fill2 = #74777f (серая иконка)
- **Plus активная**: fill4 = #0062ff (синяя иконка плюса)
- **Minus активная**: fill4 = #0062ff (синяя иконка минуса) - но в данных видно fill3 = #0046e2

**Что я сделал:**
```tsx
color={variant === 'minus' ? colors.static.white : colors.text.primary}
```

**Что должно быть:**
- Default: colors.gray[600] (#74777f) - fill2
- Active Plus: colors.primary.default (#0062ff) - fill4
- Active Minus: colors.primary.active (#0046e2) - fill3

### 4. ❌ НЕПРАВИЛЬНАЯ ЛОГИКА ВАРИАНТОВ

**Проблема:**
- В Figma варианты (Property 1=Default, Plus, Minus) показывают визуальное состояние кнопки
- В моей реализации `variant` только меняет цвет фона кнопки, но не использует Button Icon Only с правильным состоянием

**Из Figma:**
- Property 1=Default: обе кнопки в состоянии Default (fill2 = #74777f)
- Property 1=Plus: кнопка плюс в состоянии Active (fill4 = #0062ff), минус в Default
- Property 1=Minus: кнопка минус в состоянии Active (fill4 = #0062ff), плюс в Default

**Что я сделал:**
- Создал свою логику с `variant` prop, но не использую Button компонент

### 5. ❌ НЕПРАВИЛЬНЫЙ ЦВЕТ РАМКИ

**Проблема:**
- В Figma: stroke1 = #9747ff (фиолетовый)
- Я использовал: colors.border.light (#dde3ea) - серый

**Примечание:** Фиолетовый цвет может быть для дебага в Figma, но нужно проверить

### 6. ❌ НЕПРАВИЛЬНАЯ СТРУКТУРА ТЕКСТА

**Проблема:**
Из Figma видно:
- Текст находится в отдельном FRAME "Text"
- Layout: layout11 (для Default) и layout12 (для Plus/Minus)
- Padding: top/bottom 3px (Default) или 4px (Plus/Minus)
- Gap: 10px между элементами внутри Text frame

**Что я сделал:**
- Использовал `<div>` с текстом, но не воспроизвел структуру FRAME из Figma

### 7. ❌ НЕПРАВИЛЬНЫЙ ЦВЕТ ТЕКСТА

**Проблема:**
- В Figma: fill6 = #2b313b (темно-серый)
- Я использовал: colors.gray[900] (#2b313b) - правильно, но нужно проверить соответствие fill6

## Что не хватило

### 1. ❌ Полного понимания структуры Button Icon Only

**Не хватило:**
- Анализа компонента Button Icon Only из Figma
- Понимания что это отдельный компонент, а не просто кнопка с иконкой
- Понимания что нужно использовать Button компонент с type="Ghost"

### 2. ❌ Правильных данных о цветах состояний

**Не хватило:**
- Детального анализа цветов для каждого варианта из Figma
- Понимания что fill2, fill3, fill4 используются для разных состояний
- Точных значений цветов из variables Figma

### 3. ❌ Понимания что Button Icon Only = Button Ghost S

**Не хватило:**
- Понимания что Button Icon Only это не отдельный компонент, а Button с type="Ghost", size="S" и только иконкой
- Анализа структуры Button компонента и как его использовать

## Что сделано правильно

### ✅ Структура контейнера
- CornerRadius: 5px ✅
- Border: stroke1 ✅ (хотя цвет неправильный)
- Background: fill2 = #f9f9f9 ✅
- Layout: gap 6px ✅

### ✅ Общая логика
- Интерактивность (onChange) ✅
- Ограничения min/max ✅
- Disabled состояние ✅

### ✅ Структура файлов
- Counter.tsx, Counter.types.ts, index.ts ✅
- README.md ✅

## Как исправить

### Шаг 1: Использовать Button компонент
```tsx
import { Button } from '../Button';
import { Icon } from '../Icon';

// Вместо:
<button style={...}>
  <Icon name="Remove_Minus" />
</button>

// Должно быть:
<Button
  type="Ghost"
  size="S"
  state={variant === 'minus' ? 'pressed' : 'default'}
  leftIcon={<Icon name="Remove_Minus" size="S" />}
  onClick={handleDecrement}
  disabled={disabled || !canDecrement}
/>
```

### Шаг 2: Правильные цвета иконок
- Default: colors.gray[600] (#74777f) - fill2
- Active: colors.primary.default (#0062ff) - fill4 для Plus
- Active: colors.primary.active (#0046e2) - fill3 для Minus (нужно проверить)

### Шаг 3: Правильный цвет рамки
- Использовать stroke1 = #9747ff или проверить это debug цвет в Figma
- Если debug, использовать colors.border.light

### Шаг 4: Правильная структура текста
- Обернуть текст в контейнер с правильными padding и layout
- Использовать gap: 10px внутри Text frame (если нужно)

## Выводы

**Основная проблема:** Я не использовал существующий компонент Button, а создал собственные кнопки. Это привело к:
1. Неправильной структуре
2. Неправильным цветам
3. Неправильной логике состояний
4. Несоответствию с дизайн-системой

**Решение:** Переписать Counter компонент используя Button компонент с type="Ghost", size="S" и правильными состояниями.

