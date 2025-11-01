# Миграция компонента Counter из Figma

> Документ миграции компонента Counter из Figma в код. Содержит два типа счетчиков: простой Counter для увеличения/уменьшения значений и Counter_2 для лайков/дизлайков.

## 1. Базовая информация

### Ссылки на Figma

#### Counter (простой счетчик)
- **URL**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=6997-8783&t=aTDk8QIecfocFmp3-4
- **File Key**: a9nmr5CbQqNOoCchflDJxV
- **Node ID**: 6997:8783
- **Тип**: COMPONENT_SET

#### Counter_2 (счетчик лайков/дизлайков)
- **URL**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=7330-219&t=aTDk8QIecfocFmp3-4
- **File Key**: a9nmr5CbQqNOoCchflDJxV
- **Node ID**: 7330:219
- **Тип**: COMPONENT_SET

### Название компонента
- **Имя в Figma**: Counter, Counter_2
- **Предлагаемое имя в коде**: Counter (с вариантами: Counter.Standard, Counter.Likes)

### Расположение
- **Файл**: 01.MKVP--Main-DS
- **Страница**: ✅ - Counter •
- **Путь**: Document/✅ - Counter •/Counter

### Назначение компонента
- **Counter (простой)**: Используется в карточке для увеличения/уменьшения значений (например, количество товара)
- **Counter_2 (лайки/дизлайки)**: Используется как счетчик лайков и дизлайков с визуальной индикацией активного состояния

## 2. Структура вариантов

### Counter (6997:8783) - Простой счетчик

#### Свойства компонента (Properties)

| Свойство | Тип | Значения | Описание |
|----------|-----|----------|----------|
| Property 1 | Variant | Default, Plus, Minus | Состояние кнопок (какая выделена) |

#### Список вариантов

| № | Название варианта | Property 1 | Node ID | Описание |
|---|------------------|------------|---------|----------|
| 1 | Property 1=Default | Default | 6997:8782 | Кнопки минус и плюс без выделения |
| 2 | Property 1=Plus | Plus | 6997:8781 | Выделена кнопка плюс |
| 3 | Property 1=Minus | Minus | 6997:8780 | Выделена кнопка минус |

**Всего вариантов:** 3

#### Структура компонента Counter
- Кнопка минус слева (Button Icon Only с иконкой Remove_Minus)
- Текст в центре (значение счетчика, например "123")
- Кнопка плюс справа (Button Icon Only с иконкой Add_Plus)

### Counter_2 (7330:219) - Счетчик лайков/дизлайков

#### Свойства компонента (Properties)

| Свойство | Тип | Значения | Описание |
|----------|-----|----------|----------|
| Property 1 | Variant | Default, like, dislike | Какая сторона выделена (лайк или дизлайк) |

#### Список вариантов

| № | Название варианта | Property 1 | Node ID | Описание |
|---|------------------|------------|---------|----------|
| 1 | Property 1=Default | Default | 7330:202 | Обе стороны без выделения |
| 2 | Property 1=like | like | 7330:236 | Выделен лайк (левая сторона) |
| 3 | Property 1=dislike | dislike | 7330:220 | Выделен дизлайк (правая сторона) |

**Всего вариантов:** 3

#### Структура компонента Counter_2
- Левая сторона (лайк): иконка лайка + число
- Разделитель (Divider) по центру
- Правая сторона (дизлайк): число + иконка дизлайка

## 3. Вложенные компоненты и зависимости

### Counter (6997:8783)

#### Вложенные компоненты

| № | Название | Node ID | Тип | Используется в |
|---|----------|---------|-----|----------------|
| 1 | Button Icon Only | 3315:114511 | COMPONENT_SET | Кнопка минус и плюс |
| 2 | Button Master | 3313:112634 | COMPONENT | Основа кнопки |
| 3 | Remove_Minus (иконка) | 6997:8740 | INSTANCE | Иконка минуса |
| 4 | Add_Plus (иконка) | 3603:15594 | INSTANCE | Иконка плюса |

### Counter_2 (7330:219)

#### Вложенные компоненты

| № | Название | Node ID | Тип | Используется в |
|---|----------|---------|-----|----------------|
| 1 | Like icon (left) | 7330:142 | INSTANCE | Иконка лайка слева |
| 2 | Dislike icon (right) | 7330:164 | INSTANCE | Иконка дизлайка справа |
| 3 | Divider | 3370:3616 | COMPONENT | Разделитель между лайком и дизлайком |
| 4 | Like icon (active) | 7332:2385 | INSTANCE | Иконка активного лайка |
| 5 | Dislike icon (active) | 7331:258 | INSTANCE | Иконка активного дизлайка |

### Зависимости от других компонентов библиотеки

- **Button Icon Only** - для кнопок в Counter
- **Divider** - для разделителя в Counter_2
- **Иконки** - Remove_Minus, Add_Plus для Counter; Like, Dislike для Counter_2

## 4. Используемые токены дизайна

### Цвета

#### Counter (6997:8783)
| Токен в Figma | Значение в Figma | Токен в проекте | Использование |
|---------------|------------------|-----------------|---------------|
| $fill1 | #ffffff | `colors.static.white` | Иконки кнопок (default) |
| $fill2 | #f9f9f9 | `colors.light.tertiary` | Фон контейнера |
| $fill3 | #2b313b | `colors.gray[900]` или `colors.text.primary` | Текст значения счетчика |
| $stroke1 | #9747ff | TBD (фиолетовый - возможно уникальный для Counter) | Рамка контейнера |

**Примечание:** Цвет $stroke1 (#9747ff) фиолетовый - не найден в существующих токенах. Нужно проверить или использовать `colors.border.light`.

#### Counter_2 (7330:219)
| Токен в Figma | Значение в Figma | Токен в проекте | Использование |
|---------------|------------------|-----------------|---------------|
| $fill1 | #ffffff | `colors.static.white` | Иконки (default, неактивные) |
| $fill2 | #f9f9f9 | `colors.light.tertiary` | Фон контейнера |
| $fill3 | #2b313b | `colors.gray[900]` или `colors.text.primary` | Текст чисел (default) |
| $fill4 | #fc4135 | `colors.error.default` | Активный дизлайк (текст и иконка) |
| $fill5 | #0062ff | `colors.primary.default` | Активный лайк (текст и иконка) |
| $fill6 | #0062ff | `colors.primary.default` | Активный дизлайк (текст и иконка) - похоже на fill5 |
| $stroke2 | #d6d8dd | `colors.border.light` | Рамка контейнера |

**Примечание:** 
- fill4 (#fc4135) - красный цвет для активного дизлайка, но в tokens это `colors.error.default` (#f64e4e). Нужно проверить точное соответствие или использовать `colors.error.default`.
- fill6 похож на fill5 - возможно опечатка в данных Figma или разное использование в разных состояниях.

### Типографика

#### Counter (6997:8783)
| Токен | Значение | Использование |
|-------|----------|---------------|
| `typography.desktop.text.textM` | fontSize: 16px, fontWeight: 400, lineHeight: 1.45 | Текст значения счетчика (предположительно, нужно подтверждение) |
| Или `typography.desktop.body.body100Short` | fontSize: 14px, fontWeight: 500, lineHeight: 1.15 | Альтернативный вариант |

**Примечание:** Из bounds в Figma видно, что высота текста 18px. Возможно использование `typography.desktop.text.textL` (18px) или другого стиля. Нужно получить точные значения из Figma.

#### Counter_2 (7330:219)
| Токен | Значение | Использование |
|-------|----------|---------------|
| `typography.desktop.text.textM` | fontSize: 16px, fontWeight: 400, lineHeight: 1.45 | Числа лайков/дизлайков (предположительно) |
| Или `typography.desktop.body.body100Short` | fontSize: 14px, fontWeight: 500, lineHeight: 1.15 | Альтернативный вариант |

**Примечание:** Из bounds в Figma видно, что высота текста 18px. Возможно использование `typography.desktop.text.textL` (18px) или другого стиля. Нужно получить точные значения из Figma.

### Отступы (Spacing)

#### Counter (6997:8783)
- Контейнер: cornerRadius 5px (`borders.radius.sm` или использовать 5px если нет точного токена)
- Кнопки: cornerRadius 20px (`borders.radius.lg` или создать токен для 20px)
- Gap между кнопками и текстом: 6px (`spacing.xs` или создать токен)
- Padding текста: top/bottom 3px (для Default), top/bottom 4px (для Plus/Minus)
- Gap в layout: 6px между кнопкой и текстом

#### Counter_2 (7330:219)
- Контейнер: cornerRadius 20px (`borders.radius.lg`)
- Внешний контейнер: cornerRadius 5px (`borders.radius.sm`)
- Padding контейнера: 8px 12px (`spacing.sm` padding)
- Gap между элементами: 4px (`spacing.xs`) - внутри left/right фреймов, 12px - между left/right и divider
- Padding активных состояний: 8px 10px (`spacing.sm`)

### Тени (Shadows)

| Токен | Значение | Использование |
|-------|----------|---------------|
| TBD | TBD | TBD |

### Границы (Borders)

| Токен | Значение | Использование |
|-------|----------|---------------|
| TBD | TBD | Рамка контейнера |

### Отсутствующие токены

Список токенов, которые используются в компоненте, но отсутствуют в `src/tokens/`:

1. **Цвет рамки Counter ($stroke1: #9747ff)** - фиолетовый цвет для рамки Counter не найден в существующих токенах
   - Рекомендация: использовать `colors.border.light` или проверить в Figma, возможно это ошибка в данных

2. **CornerRadius 20px** - для кнопок Counter и контейнера Counter_2
   - В `borders.radius` есть `lg: '24px'`, но нет 20px
   - Рекомендация: использовать `borders.radius.lg` (24px) или создать токен для 20px

3. **CornerRadius 5px** - для внешнего контейнера Counter и Counter_2
   - В `borders.radius` есть `sm: '8px'`, но нет 5px
   - Рекомендация: использовать `borders.radius.sm` (8px) или создать токен для 5px

4. **Spacing 6px** - для gap между кнопкой и текстом в Counter
   - В `spacing` нет 6px (есть `xs: '4px'`, `sm: '8px'`)
   - Рекомендация: использовать `spacing.xs` (4px) или создать токен для 6px

5. **Spacing 3px, 4px** - для padding текста в Counter
   - В `spacing` нет таких значений
   - Рекомендация: использовать минимальные значения или создать токены

## 5. Текстовые стили из Figma

**КРИТИЧЕСКИ ВАЖНО:** Этот раздел обязателен для всех компонентов с текстом!

### Counter

| Вариант | Элемент | fontSize | fontWeight | lineHeight | fontFamily |
|---------|---------|----------|------------|-------------|------------|
| Default | Text (значение) | TBD | TBD | TBD | Noto Sans |

**Примечание:** Точные значения будут получены на этапе детального анализа через GetFileJson для конкретных текстовых элементов.

### Counter_2

| Вариант | Элемент | fontSize | fontWeight | lineHeight | fontFamily |
|---------|---------|----------|------------|-------------|------------|
| Default | Text (лайк) | TBD | TBD | TBD | Noto Sans |
| Default | Text (дизлайк) | TBD | TBD | TBD | Noto Sans |
| like | Text (лайк) | TBD | TBD | TBD | Noto Sans |
| like | Text (дизлайк) | TBD | TBD | TBD | Noto Sans |
| dislike | Text (лайк) | TBD | TBD | TBD | Noto Sans |
| dislike | Text (дизлайк) | TBD | TBD | TBD | Noto Sans |

**Примечание:** Точные значения будут получены на этапе детального анализа через GetFileJson для конкретных текстовых элементов.

## 6. План реализации

### Стратегия

✅ **Решение:** Два отдельных компонента - `Counter` и `CounterLikes`

1. **Counter** - простой счетчик для увеличения/уменьшения значений
2. **CounterLikes** - счетчик лайков/дизлайков с визуальной индикацией

### Последовательность реализации

1. Создать типы для Counter (Counter.types.ts)
2. Реализовать Counter (Counter.tsx)
3. Создать типы для CounterLikes (CounterLikes.types.ts)
4. Реализовать CounterLikes (CounterLikes.tsx)
5. Добавить интерактивность (onChange, onClick handlers)
6. Стилизация с токенами
7. Документация (README.md)
8. Playground

### Пропсы компонента

#### Counter
```typescript
interface CounterProps {
  value: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  variant?: 'default' | 'plus' | 'minus'; // для визуального состояния (опционально)
  className?: string;
}
```

#### CounterLikes
```typescript
interface CounterLikesProps {
  likes: number;
  dislikes: number;
  active?: 'like' | 'dislike' | null;
  onLike?: () => void;
  onDislike?: () => void;
  disabled?: boolean;
  className?: string;
}
```

## 7. Журнал выполнения

### Этап 1: Анализ в Figma
**Статус:** 🟡 В процессе
**Дата:** 2025-10-31

- ✅ Шаг 1.1: Получение базовой информации
  - ✅ Counter (6997:8783) - получен
  - ✅ Counter_2 (7330:219) - получен
- ✅ Шаг 1.2: Анализ вариантов
  - ✅ Counter: 3 варианта определены
  - ✅ Counter_2: 3 варианта определены
- ✅ Шаг 1.3: Анализ зависимостей
  - ✅ Вложенные компоненты определены
- ✅ Шаг 1.4: Анализ токенов (завершен)
  - ✅ Получены значения цветов из Figma variables
  - ✅ Сопоставлены с существующими токенами (большинство найдено)
  - ✅ Определены отсутствующие токены (cornerRadius 20px, 5px, spacing 6px, 3px, 4px)
- ⏳ Шаг 1.5: Извлечение текстовых стилей (в процессе)
  - ⏳ Получение текстовых элементов через GetFileJson
  - ⏳ Запись fontSize, fontWeight, lineHeight для каждого варианта

### Этап 2: Документ миграции
**Статус:** 🟡 В процессе
**Дата:** 2025-10-31

- ✅ Шаг 2.1: Создание документа
- ✅ Шаг 2.2: Заполнение структуры
- ⏳ Шаг 2.3: План переноса (в процессе)
- ⏳ Шаг 2.4: Пользовательское описание (ожидается подтверждение от пользователя)

### Этап 3: Реализация компонента
**Статус:** 🟡 В процессе
**Дата начала:** 2025-10-31

- ✅ Шаг 3.1: Создание структуры файлов
  - ✅ Counter: Counter.tsx, Counter.types.ts, index.ts
  - ✅ CounterLikes: CounterLikes.tsx, CounterLikes.types.ts, index.ts
- ✅ Шаг 3.2: Определение типов
  - ✅ Counter.types.ts создан
  - ✅ CounterLikes.types.ts создан
- ✅ Шаг 3.3: Базовая реализация
  - ✅ Counter.tsx реализован
  - ✅ CounterLikes.tsx реализован
- 🟡 Шаг 3.4: Варианты и состояния (в процессе)
  - ✅ Counter: варианты default, plus, minus реализованы
  - ✅ CounterLikes: активные состояния like, dislike реализованы
  - ⏳ Disabled состояние проверено
- 🟡 Шаг 3.5: Стилизация (в процессе)
  - ✅ Использование токенов из src/tokens/
  - ✅ Цвета, отступы, типографика применены
  - ⏳ Проверка соответствия Figma
- ⏳ Шаг 3.6: Доступность (не начато)

### Этап 4: Документация
**Статус:** ✅ Завершено
**Дата:** 2025-10-31

- ✅ Шаг 4.1: README.md для Counter
- ✅ Шаг 4.2: README.md для CounterLikes

### Этап 5: Тесты и Storybook
**Статус:** ⏳ Не начато

### Этап 6: Playground
**Статус:** ✅ Завершено
**Дата:** 2025-10-31

- ✅ Шаг 6.1: Добавлен Counter в componentsConfig.ts
- ✅ Шаг 6.2: Добавлен CounterLikes в componentsConfig.ts
- ✅ Шаг 6.3: Добавлен рендеринг Counter в Components.tsx
- ✅ Шаг 6.4: Добавлен рендеринг CounterLikes в Components.tsx
- ✅ Шаг 6.5: Добавлен рендеринг Counter в ComponentPage.tsx
- ✅ Шаг 6.6: Добавлен рендеринг CounterLikes в ComponentPage.tsx

### Этап 7: Финальная проверка
**Статус:** ⏳ Не начато

## 8. Вопросы и уточнения

1. **Структура компонента:** Создавать один компонент Counter с вариантами или два отдельных компонента?
   - ✅ **Решение:** Два отдельных компонента - `Counter` и `CounterLikes`

2. **Интерактивность:** Нужны ли обработчики onChange для Counter.Standard и onClick для Counter.Likes?
   - ✅ **Решение:** Да, компоненты должны быть интерактивными
   - Counter: `onChange: (value: number) => void`
   - CounterLikes: `onLike?: () => void`, `onDislike?: () => void`

3. **Минимальные/максимальные значения:** Нужны ли ограничения для Counter.Standard?
   - ✅ **Решение:** Да, через пропсы min и max

4. **Размеры:** Есть ли разные размеры для Counter компонентов в Figma?
   - ✅ **Решение:** Нет, разных размеров нет - использовать фиксированный размер

5. **Состояния:** Есть ли состояния disabled, loading и т.д.?
   - ⏳ **Решение:** Будет определено при реализации (начать с disabled)

## 9. Следующие шаги

1. ✅ Создать документ миграции
2. ✅ Завершить анализ токенов (Шаг 1.4)
3. ⏳ Извлечь текстовые стили из Figma (Шаг 1.5) - опционально
4. ✅ Получить подтверждение от пользователя по вопросам из раздела 8
5. ✅ Начать реализацию компонента (Этап 3)
   - ✅ Counter реализован
   - ✅ CounterLikes реализован
6. ⏳ Добавить документацию (README.md)
7. ⏳ Добавить тесты и Storybook
8. ⏳ Добавить в Playground

## 10. Примечания к реализации

### Временные иконки в CounterLikes

В CounterLikes.tsx используются временные иконки:
- **Like**: `Arrow_Up_LG` (временно, нужно заменить на Like иконку когда будет доступна)
- **Dislike**: `Arrow_Down_LG` (временно, нужно заменить на Dislike иконку когда будет доступна)

**Действие:** После получения правильных иконок из Figma, заменить в CounterLikes.tsx:
```typescript
// Заменить:
<Icon name="Arrow_Up_LG" ... />  // на Like иконку
<Icon name="Arrow_Down_LG" ... />  // на Dislike иконку
```

### Отсутствующие токены

1. **Цвет рамки Counter ($stroke1: #9747ff)** - используется `colors.border.light` вместо фиолетового
2. **CornerRadius 20px** - используется `borders.radius.lg` (24px) или хардкод '20px'
3. **CornerRadius 5px** - используется хардкод '5px' или `borders.radius.sm` (8px)
4. **Spacing 6px** - используется хардкод '6px' или `spacing.xs` (4px)

