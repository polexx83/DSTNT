# Миграция компонента Chips из Figma

> Документ миграции компонента Chips из Figma в код. Создан на основе анализа компонента.

## 1. Базовая информация

### Ссылки на Figma
- **URL компонента Chips**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12635-31885&t=aTDk8QIecfocFmp3-4
- **URL мастер-компонента**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=10732-29695&t=aTDk8QIecfocFmp3-4
- **URL состояний**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3669-16985&t=aTDk8QIecfocFmp3-4
- **File Key**: a9nmr5CbQqNOoCchflDJxV
- **Node ID (Component Set Chips)**: 3669:16985
- **Node ID (пример компонента)**: 12635:31885
- **Node ID (мастер)**: 10732:29695
- **Тип**: COMPONENT_SET

### Название компонента
- **Имя в Figma**: Chips
- **Предлагаемое имя в коде**: Chips

### Расположение
- **Файл**: 01.MKVP--Main-DS
- **Страница**: ✅ - Chips •
- **Путь**: Document/✅ - Chips •/Chips

### Описание компонента
Компонент Chips можно использовать как фильтры или как дополнительный ряд чипсов на странице.

## 2. Структура вариантов

### Свойства компонента (Properties)

Из анализа Figma компонент Chips имеет следующие свойства:

| Свойство | Тип | Значения | Описание |
|----------|-----|----------|----------|
| Active | Variant | Off, On | Активное состояние чипса |
| Type | Variant | Default, Plus, Hover, Click, Disable | Тип чипса и состояние |
| Stroke | Variant | Off, On | Наличие обводки |

### Список всех вариантов

На основе анализа Figma (node_id: 3669:16985), выявлены следующие варианты:

| № | Название варианта | Active | Type | Stroke | Node ID |
|---|------------------|-------|------|--------|---------|
| 1 | Active=Off, Type=Default, Stroke=Off | Off | Default | Off | 3669:16982 |
| 2 | Active=Off, Type=Plus, Stroke=Off | Off | Plus | Off | 10732:29412 |
| 3 | Active=Off, Type=Hover, Stroke=Off | Off | Hover | Off | 3669:16986 |
| 4 | Active=Off, Type=Click, Stroke=Off | Off | Click | Off | 3669:16995 |
| 5 | Active=Off, Type=Disable, Stroke=Off | Off | Disable | Off | 10732:3496 |
| 6 | Active=On, Type=Default, Stroke=Off | On | Default | Off | 3669:19878 |
| 7 | Active=On, Type=Default, Stroke=On | On | Default | On | 10738:9144 |
| 8 | Active=On, Type=Hover, Stroke=Off | On | Hover | Off | 3669:19894 |
| 9 | Active=On, Type=Hover, Stroke=On | On | Hover | On | 10738:9148 |
| 10 | Active=On, Type=Click, Stroke=Off | On | Click | Off | 3669:19910 |
| 11 | Active=On, Type=Click, Stroke=On | On | Click | On | 10738:9152 |

**Всего вариантов:** 11

**Группировка по свойствам:**
- **Active=Off**: 5 вариантов (Default, Plus, Hover, Click, Disable)
- **Active=On**: 6 вариантов (Default без stroke, Default со stroke, Hover без stroke, Hover со stroke, Click без stroke, Click со stroke)

## 3. Вложенные компоненты и зависимости

### Список вложенных компонентов

| № | Название | Node ID | Тип | Используется в |
|---|----------|---------|-----|----------------|
| 1 | Button Icon Only | 3315:114511 | INSTANCE | Иконка закрытия в чипсах |
| 2 | Title Text | Текст внутри чипса | TEXT | Все варианты |
| 3 | Left icon (Close) | 3878:19509 | INSTANCE | Иконка закрытия |
| 4 | Left icon (Plus) | 3603:15594 | INSTANCE | Иконка плюса (Type=Plus) |

**Всего вложенных компонентов:** 4+

### Зависимости от других компонентов библиотеки

- **Button Icon Only** (`3315:114511`) - используется для иконки закрытия/добавления
- **Icon компоненты:**
  - Close (`3878:19509`) - иконка закрытия
  - Add Plus (`3603:15594`) - иконка плюса
- **Typography** - для текста внутри чипса

## 4. Используемые токены дизайна

### Цвета

Из анализа Figma переменных компонента Chips:

| Токен в Figma | Значение в Figma | Токен в проекте | Использование |
|---------------|------------------|----------------|---------------|
| $fill1 | `#ffffff` | `colors.light.background` или `colors.white` | Фон чипса (Active=Off, Type=Default) |
| $fill2 | `#eaf1ff` | `colors.info.light` (`#edf5ff`) или создать новый | Фон чипса (Active=Off, Type=Plus) |
| $fill3 | `#0062ff` | `colors.primary.default` (`#0062ff`) - совпадает! | Цвет текста/иконки (Active=On, Type=Default) |
| $fill4 | `#74777f` | `colors.gray[600]` или ближайший | Цвет текста/иконки (Active=Off, Type=Default/Hover) |
| $fill5 | `#0046e2` | `colors.primary.active` (`#0046e2`) - совпадает! | Цвет текста/иконки (Active=On, Type=Hover) |
| $fill7 | `#f1f2f4` | `colors.light.cardPrimary` или ближайший | Фон контейнера примеров |
| $fill8 | `#2b313b` | `colors.text.primary` или ближайший | Цвет текста (Active=On, Type=Default/Hover) |
| $fill9 | `#0132b0` | `colors.primary.darker` (`#0132b0`) - совпадает! | Цвет текста (Active=On, Type=Click) |
| $fill10 | `#e5e7eb` | `colors.gray[200]` (`#e2e5e9`) - близко | Фон чипса (Active=Off, Type=Disable) |
| $fill11 | `#8d939d` | `colors.text.secondary` (`#8d939d`) - совпадает! ✅ | Цвет текста (Active=Off, Type=Disable) |

**Уточненные значения для Disable (получено из Figma API):**
| Переменная Figma | Значение | Токен в проекте | Использование в компоненте |
|------------------|----------|----------------|---------------------------|
| $fill5 (для Disable) | `#e5e7eb` | Ближайший: `colors.gray[200]` (`#e2e5e9`) | Фон чипса (Active=Off, Type=Disable) |
| $fill6 (для Disable) | `#8d939d` | `colors.text.secondary` (`#8d939d`) - совпадает! ✅ | Цвет текста (Active=Off, Type=Disable) |
| $fill12 | `#f6f6f6` | `colors.light.cardPrimary` или ближайший | Фон (если используется) |
| $fill13 | `#626f84` | `colors.text.secondary` или ближайший | Цвет текста (если используется) |
| $fill14 | `#f64e4e` | `colors.error.default` (`#f64e4e`) - совпадает! | Цвет (если используется для ошибок) |

**Сопоставление токенов для обводки (получено из Figma API):**
| Токен в Figma | Значение в Figma | Токен в проекте | Использование |
|---------------|------------------|----------------|---------------|
| $stroke3 | `#d6d8dd` | `colors.border.light` (`#dde3ea`) - близко | Обводка (Active=On, Type=Default, Stroke=On) |
| $stroke4 | `#a6c7ff` | Создать новый токен или использовать ближайший | Обводка (Active=On, Type=Hover, Stroke=On) |
| $stroke5 | `#0062ff` | `colors.primary.default` (`#0062ff`) - совпадает! ✅ | Обводка (Active=On, Type=Click, Stroke=On) |

**Сопоставление полученных переменных из Figma API:**
| Переменная Figma | Значение | Токен в проекте | Использование в компоненте |
|------------------|----------|----------------|---------------------------|
| $fill1 | `#ffffff` | `colors.static.white` или `colors.light.pagePrimary` ✅ | Фон чипса (Active=Off, Type=Default) |
| $fill4 | `#2b313b` | `colors.gray[900]` (`#2b313b`) - совпадает! ✅ | Цвет текста (Active=Off, Type=Default) |
| $fill5 | `#0046e2` | `colors.primary.active` (`#0046e2`) - совпадает! ✅ | Цвет текста (Active=Off, Type=Hover) |
| $fill6 | `#0132b0` | `colors.primary.darker` (`#0132b0`) - совпадает! ✅ | Фон чипса (Active=On, Type=Click) |
| $fill8 | `#626f84` | Ближайший: `colors.gray[700]` (`#5e6d83`) или `colors.text.secondary` (`#8d939d`) | Цвет текста (если используется) |

**Уточненные значения (получено из Figma API):**
| Переменная Figma | Значение | Токен в проекте | Использование в компоненте |
|------------------|----------|----------------|---------------------------|
| $fill2 | `#eaf1ff` | `colors.info.light` (`#edf5ff`) - близко (разница небольшая) | Фон чипса (Active=Off, Type=Plus) |
| $fill6 (обновлено) | `#0132b0` | `colors.primary.darker` (`#0132b0`) - совпадает! ✅ | Фон чипса (Active=On, Type=Click, Stroke=Off) |

**Отсутствующие токены:**
- `$fill2` (`#eaf1ff`) - фон для Type=Plus (можно использовать `colors.info.light` (`#edf5ff`) - близко)
- `$stroke4` (`#a6c7ff`) - обводка при hover со stroke (нужно создать новый токен или использовать ближайший)
- `10px` для вертикального padding (ближайший `spacing.sm` = 8px)
- `2px` для gap между текстом и иконкой (ближайший `spacing.xs` = 4px)

### Типографика

Элемент Title Text использует:
- **Font**: Noto Sans (через `typography.fontFamily.base`)
- **Size**: 14px (получено из Figma API)
- **Weight**: 500 (Medium) (получено из Figma API)
- **Line height**: 16px (1.14) (получено из Figma API)

**Токен:**
- `typography.desktop.body.body100Short` (14px, fontWeight: 500, lineHeight: 1.15)
- **Примечание:** lineHeight в Figma = 16px (1.14), в токене = 1.15 (≈16.1px). Разница минимальна, можно использовать токен.

### Отступы (Spacing)

Из анализа структуры компонента (получено из Figma API, layout9):
- **Padding внутри чипса**: 10px вертикально (top/bottom), 16px горизонтально (left/right)
  - Получено из `layout9.padding`: {bottom: 10, left: 16, right: 16, top: 10}
- **Gap между текстом и иконкой**: 2px (из `layout9.gap`)
- **Padding внутри чипса Type=Plus**: 8px со всех сторон (получено из `layout11.padding`: {bottom: 8, left: 8, right: 8, top: 8})

**Токены:**
- `spacing.md` (16px) - горизонтальный padding для вариантов с текстом ✅
- `spacing.sm` (8px) - padding для Type=Plus ✅ (получено из layout11)
- `10px` - вертикальный padding для вариантов с текстом (нет точного токена, ближайший `spacing.sm` = 8px)
  - **Вариант:** использовать комбинацию `padding: '10px 16px'` или создать новый токен `spacing.smPlus: '10px'`
- `2px` - gap между текстом и иконкой (нет точного токена, ближайший `spacing.xs` = 4px)
  - **Вариант:** использовать `2px` напрямую или создать новый токен `spacing.xxs: '2px'`

### Границы (Borders)

- **Border radius**: 20px (получено из Figma API, `cornerRadius: 20`)

**Токены:**
- `borders.radius.xxl` (20px) ✅ - радиус скругления чипса (точное совпадение!)

### Тени (Shadows)

- Не используются в компоненте Chips (плоский дизайн)

## 5. Текстовые стили из Figma

**КРИТИЧЕСКИ ВАЖНО:** Эти значения используются напрямую из Figma API для точного соответствия дизайну.

### Chips - Текстовые элементы

| Вариант | Элемент | fontSize | fontWeight | lineHeight | fontFamily | letterSpacing |
|---------|---------|----------|------------|------------|------------|---------------|
| Active=Off, Type=Default, Stroke=Off | Title Text | 14px | 500 (Medium) | 16px (lineHeightPx) | Noto Sans | 0 |
| Active=Off, Type=Hover, Stroke=Off | Title Text | 14px | 500 (Medium) | 16px (lineHeightPx) | Noto Sans | 0 |

**Источник данных:** Получено через `GetFileJson` с `ids: "3669-16982,3669-16986"` и `depth: 10`

**Детальные значения из Figma API:**
- **Title Text (3669:16976, 3669:16987)**:
  - `fontSize: 14`
  - `fontWeight: 500` (Medium)
  - `lineHeightPx: 16`
  - `lineHeightPercent: 83.91021728515625`
  - `lineHeightPercentFontSize: 114.28571319580078`
  - `fontFamily: "Noto Sans"`
  - `fontPostScriptName: "NotoSans-Medium"`
  - `letterSpacing: 0`

**Примечание:** Текстовые стили одинаковые для всех вариантов компонента Chips (Default и Hover).

## 6. Журнал выполнения

### Этап 1: Анализ в Figma
**Статус:** ✅ Завершено
**Дата начала:** 2025-10-31
- ✅ Базовая информация получена
- ✅ Варианты проанализированы (основная структура)
- ✅ Детальная структура вариантов (получена через GetFileJson)
- ✅ Зависимости определены
- ✅ Токены проанализированы и сопоставлены с существующими
- ✅ Текстовые стили извлечены (14px, 500, 16px из Figma API)
- ✅ Структура компонентов получена (все 11 вариантов проанализированы!)
- ✅ Layout информация получена (padding, gap из layout9 и layout11)
- ✅ Вариант Disable получен (10732:3496)
- ✅ Варианты со Stroke=On получены (10738:9144, 10738:9148, 10738:9152)
- ⏳ ExtractDesignTokens (проблема с правами API - требуется scope `file_variables:read`)

### Этап 2: Документ миграции
**Статус:** ✅ Завершено
**Дата начала:** 2025-10-31
**Дата завершения:** 2025-10-31
- ✅ Документ создан
- ✅ Базовая структура заполнена
- ✅ Детальная структура вариантов (11 вариантов)
- ✅ План переноса составлен
- ✅ Токены сопоставлены и зафиксированы
- ✅ Текстовые стили извлечены и записаны

### Этап 3: Реализация компонента
**Статус:** ✅ Завершено
**Дата завершения:** 2025-10-31

### Этап 4: Документация
**Статус:** ✅ Завершено
**Дата завершения:** 2025-10-31

### Этап 5: Тесты и Storybook
**Статус:** ✅ Завершено
**Дата завершения:** 2025-10-31

### Этап 6: Playground
**Статус:** ✅ Завершено
**Дата завершения:** 2025-10-31

### Этап 7: Финальная проверка
**Статус:** ⏳ Не начато

## 7. Пользовательское описание

### Назначение компонента

**Описание от пользователя:**
> Можно использовать как фильтры или как дополнительный ряд чипсов на странице

**Сценарии использования:**
- Использование в фильтрах для выбора категорий/параметров
- Использование как дополнительные теги/метки на странице
- Отображение выбранных элементов в виде чипсов

### Вопросы для уточнения

- [ ] Какие конкретные варианты используются для фильтров?
- [ ] Какие варианты используются для тегов/меток?
- [ ] Когда используется Type=Plus?
- [ ] Когда используется Stroke=On?
- [ ] Нужна ли поддержка удаления чипса (иконка закрытия)?

## 8. Следующие шаги

### Необходимые данные из Figma

1. **Детальная структура вариантов:**
   - [ ] Получить точные node_id всех вариантов компонента
   - [ ] Получить детальную структуру каждого варианта
   - [ ] Извлечь текстовые стили для каждого варианта

2. **Текстовые стили:**
   - [x] Получить fontSize для Title Text (14px)
   - [x] Получить fontWeight для Title Text (500 Medium)
   - [x] Получить lineHeight для Title Text (16px)
   - [x] Получить fontFamily для Title Text (Noto Sans)

3. **Токены:**
   - [ ] Извлечь токены через `ExtractDesignTokens`
   - [ ] Проверить соответствие с существующими токенами
   - [ ] Определить отсутствующие токены с приоритетами

4. **Мастер-компонент:**
   - [ ] Найти и получить мастер-компонент Chips
   - [ ] Проанализировать его структуру

### План реализации

**Этап 3: Реализация компонента**

#### Последовательность реализации:

1. **Структура файлов** (`src/components/Chips/`)
   - Создать `Chips.tsx` - основной компонент
   - Создать `Chips.types.ts` - TypeScript типы
   - Создать `index.ts` - экспорт

2. **TypeScript типы**
   - `ChipsActive`: `'On' | 'Off'` - активное состояние
   - `ChipsType`: `'Default' | 'Plus'` - тип чипса
   - `ChipsState`: `'Default' | 'Hover' | 'Click' | 'Disable'` - состояние
   - `ChipsStroke`: `'On' | 'Off'` - наличие обводки
   - `ChipsProps` - основной интерфейс пропсов

3. **Базовая реализация**
   - Вариант `Active=Off, Type=Default, State=Default, Stroke=Off`
   - Структура: контейнер + текст + иконка закрытия (опционально)
   - Использование токенов из `src/tokens/`

4. **Варианты Active**
   - `Active=Off`: фон белый, текст серый
   - `Active=On`: фон синий, текст белый

5. **Типы (Type)**
   - `Type=Default`: с текстом и иконкой закрытия
   - `Type=Plus`: только иконка плюса, padding 8px

6. **Состояния (State)**
   - `Default`: базовое состояние
   - `Hover`: изменение цвета при наведении
   - `Click`: активное состояние при клике
   - `Disable`: отключенное состояние

7. **Обводка (Stroke)**
   - `Stroke=Off`: без обводки
   - `Stroke=On`: с обводкой (только для Active=On)

8. **Стилизация через токены**
   - Padding: `10px 16px` для Default, `8px` для Plus
   - Border radius: `borders.radius.xxl` (20px)
   - Gap: `2px` между текстом и иконкой
   - Typography: `typography.desktop.body.body100Short` (14px, 500, lineHeight: 1.15)
   - Colors: использовать токены из `colors.*`

9. **Проверка соответствия Figma**
   - Проверить все значения fontSize, fontWeight, lineHeight
   - Pixel-perfect соответствие

10. **Доступность (a11y)**
    - ARIA атрибуты
    - Клавиатурная навигация

---

**Последнее обновление:** 2025-10-31

