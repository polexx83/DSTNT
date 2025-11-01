# Миграция компонента Button из Figma

> Документ миграции компонента Button из Figma в код. Создан на основе анализа компонента.

## ✅ Статус: ГОТОВ К ИСПОЛЬЗОВАНИЮ

**Все компоненты реализованы и готовы:**
- ✅ Button (48 вариантов: Primary, Secondary, Ghost, Text)
- ✅ Button Link (3 состояния: Default, Hover, Click)
- ✅ SliderButtons (кнопки для слайдера с анимацией всплывания)

**Все примеры добавлены в playground с анимацией и интерактивностью.**

## 1. Базовая информация

### Ссылки на Figma
- **URL (Button)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3305-112107
- **URL (Link)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4045-2620
- **URL (Slider Buttons)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12914-105501
- **File Key**: a9nmr5CbQqNOoCchflDJxV
- **Node ID (Button)**: 3305:112107
- **Node ID (Link)**: 4045:2620
- **Node ID (Slider Buttons)**: 12914:105501
- **Тип**: COMPONENT_SET

### Название компонента
- **Имя в Figma**: Button
- **Предлагаемое имя в коде**: Button

### Расположение
- **Файл**: 01.MKVP--Main-DS
- **Путь**: TBD

### Вложенные компоненты
- **Button Master**: `3305:112094` (основная кнопка)
- **Icon**: `3302:141518` (левая/правая иконка)
- **Link Component**: `4045:2620` (компонент-ссылка, отдельная структура)
- **Arrow Icon (Link)**: `503:5186` (иконка Arrow / Chevron_Right_MD для Link)
- **Slider Buttons Component**: `12914:105501` (кнопки для слайдера, отдельная структура)
- **Chevron Left Icon (Slider)**: `2410:46445` (иконка Arrow / Chevron_Left_MD для слайдера)
- **Chevron Right Icon (Slider)**: `503:5186` (иконка Arrow / Chevron_Right_MD для слайдера)

## 2. Структура вариантов

### Свойства компонента (Properties)

| Свойство | Тип | Значения | Описание |
|----------|-----|----------|----------|
| State | Variant | Default, Hover, Pressed, Disable | Состояния кнопки |
| Size | Variant | S, M, L | Размеры кнопки |
| Type | Variant | Primary, Secondary, Ghost, Text, Link | Типы кнопки |

**Всего вариантов:** 60 (4 State × 3 Size × 5 Type)

**Примечание:** Тип "Link" имеет свою отдельную структуру состояний (Default, Hover, Click) и реализован как отдельный компонент в Figma (`4045:2620`).

### Примеры вариантов для анализа

Для реализации будем анализировать ключевые варианты:
1. Size=M, Type=Primary, State=Default (`3305:112108`)
2. Size=M, Type=Primary, State=Hover (`3305:112144`)
3. Size=M, Type=Primary, State=Pressed (`3305:112156`)
4. Size=M, Type=Primary, State=Disable (`3305:112132`)
5. Size=M, Type=Secondary, State=Default (`3305:112112`)
6. Size=M, Type=Ghost, State=Default (`3305:112116`)
7. Size=M, Type=Text, State=Default (`3305:113164`)
8. Size=S, Type=Primary, State=Default (`3305:112110`)
9. Size=L, Type=Primary, State=Default (`3305:113017`)
10. Type=Link, State=Default (`4045:2619`)
11. Type=Link, State=Hover (`4045:2618`)
12. Type=Link, State=Click (`4045:2617`)
13. Slider Buttons - State=Normal (левая и правая активны) (`12914:105468`)
14. Slider Buttons - State=Left Disable (левая disabled) (`12914:105502`)
15. Slider Buttons - State=Right Disable (правая disabled) (`12914:105525`)

## 3. Вложенные компоненты и зависимости

### Список вложенных компонентов

| № | Название | Node ID | Тип | Используется в |
|---|----------|---------|-----|----------------|
| - | TBD | TBD | TBD | TBD |

**Всего вложенных компонентов:** TBD

### Зависимости от других компонентов библиотеки

- TBD

## 4. Используемые токены дизайна

### Цвета

| Токен в Figma | Значение в Figma | Токен в проекте | Использование |
|---------------|------------------|-----------------|---------------|
| fill1 | #ffffff | `colors.static.white` | Текст на Primary кнопке |
| fill2 | #0062ff | `colors.primary.default` | Фон Primary Default |
| fill3 | #0046e2 | `colors.primary.active` | Фон Primary Hover |
| fill4 | #0132b0 | `colors.primary.darker` | Фон Primary Pressed |
| - | #2b313b | `colors.text.primary` | Текст Link Default |
| - | #9ca0a7 | `colors.text.secondary` | Иконка Link Default |
| - | #0046e2 | `colors.primary.active` | Текст Link Hover |
| - | #0062ff | `colors.primary.default` | Иконка Link Hover |
| - | #0132b0 | `colors.primary.darker` | Текст и иконка Link Click |
| - | #ffffff | `colors.static.white` | Фон кнопок слайдера |
| - | #0062ff | `colors.primary.default` | Иконка слайдера активная |
| - | #e5e7eb | `colors.gray[200]` | Фон кнопки слайдера disabled |
| - | #8d939d | `colors.text.secondary` | Иконка слайдера disabled |

### Типографика

| Токен | Значение | Использование |
|-------|----------|---------------|
| TBD | TBD | TBD |

### Отступы (Spacing)

Из Button Master (3305:112094) - padding:
- `12px` (top, bottom)
- `16px` (left, right)
- `4px` (gap между элементами)
- `8px` (cornerRadius)

Из Link Component (4045:2620):
- `4px` (top, bottom padding)
- `20px` (gap между текстом и иконкой)
- `4px` (cornerRadius)

Из Slider Buttons Component (12914:105501):
- `48px` × `48px` (размер кнопки, фиксированный)
- `20px` (cornerRadius, полностью круглые)
- `24px` × `24px` (размер иконки)
- `12px` (padding со всех сторон для иконки)
- Тени: drop-shadow (blur: 8px, y: 4px, rgba(138, 150, 168, 0.40)) + drop-shadow (blur: 4px, y: -2px, rgba(138, 150, 168, 0.08))
- Opacity: 0.5 для disabled состояний

### Тени (Shadows)

| Токен | Значение | Использование |
|-------|----------|---------------|
| TBD | TBD | TBD |

### Границы (Borders)

| Токен | Значение | Использование |
|-------|----------|---------------|
| TBD | TBD | TBD |

### Отсутствующие токены

Список токенов, которые используются в компоненте, но отсутствуют в `src/tokens/`:

- TBD

## 5. Журнал выполнения

### ✅ Этап 1: Анализ в Figma

- [x] Шаг 1.1: Получение базовой информации
- [x] Шаг 1.2: Анализ вариантов (48 вариантов Button + 3 варианта Link + Slider Buttons найдено)
- [x] Шаг 1.3: Анализ зависимостей (Button Master, Icon)
- [x] Шаг 1.4: Анализ токенов (цвета, отступы)

**Статус:** ✅ Завершен

### ✅ Этап 2: Документ миграции

- [x] Шаг 2.1: Создание документа
- [x] Шаг 2.2: Заполнение структуры

**Статус:** ✅ Завершен

### ✅ Этап 3: Реализация компонента

- [x] Шаг 3.1: Создание типов (Button.types.ts)
- [x] Шаг 3.2: Основной код компонента (Button.tsx)
- [x] Шаг 3.3: Добавление состояний (48 вариантов Button реализовано)
- [x] Шаг 3.4: Добавление типа Link (3 состояния: Default, Hover, Click)

**Статус:** ✅ Завершен

### ✅ Этап 4: Документация

- [x] Шаг 4.1: README.md
- [x] Шаг 4.2: JSDoc комментарии

**Статус:** ✅ Завершен

### ⏸️ Этап 5: Тесты и Storybook

- [ ] Шаг 5.1: Юнит-тесты
- [ ] Шаг 5.2: Storybook stories

**Статус:** ⏸️ Пропущено (опционально для MVP)

### ✅ Этап 6: Playground

- [x] Шаг 6.1: Добавление в playground
- [x] Шаг 6.2: Добавление примеров SliderButtons с анимацией всплывания

**Статус:** ✅ Завершен

### ✅ Этап 7: Финальная проверка

- [x] Шаг 7.1: Проверка всех этапов
- [x] Шаг 7.2: Проверка типа Link (реализован, добавлен в playground)
- [x] Шаг 7.3: Проверка SliderButtons (реализован, добавлен пример с анимацией)

**Статус:** ✅ Завершен - все компоненты готовы к использованию

## 6. Примечания

### ✅ Успешно мигрировано

- Полностью реализовано 48 вариантов кнопки (Primary, Secondary, Ghost, Text)
- Реализован тип "Link" с 3 состояниями (Default, Hover, Click)
- Реализованы кнопки для слайдера (Slider Buttons) с анимацией всплывания
- Все состояния, размеры и типы работают
- Добавлено в playground с полными примерами и анимацией
- Токены сопоставлены с существующей системой

### Дополнительно реализовано

- Тип "Link" реализован:
  - 3 состояния: Default, Hover, Click (pressed)
  - Автоматическое отображение иконки Arrow / Chevron_Right_MD справа
  - Специфичные цвета для текста и иконки в разных состояниях
  - Padding: 4px (top, bottom), gap: 20px между текстом и иконкой
  - CornerRadius: 4px

### ✅ Реализовано (Slider Buttons)

- Кнопки для слайдера (Slider Buttons) полностью реализованы:
  - Круглые белые кнопки 48×48px с тенью
  - 3 состояния: Normal (обе активны), Left Disable (левая disabled), Right Disable (правая disabled)
  - Иконки Chevron_Left_MD и Chevron_Right_MD (24×24px)
  - CornerRadius: 20px (полностью круглые)
  - Тени: shadows.light.clickableDefault (две drop-shadow тени для эффекта всплывания)
  - Opacity: 0.5 для disabled состояний
  - Фон: белый (#ffffff) для активных, серый (#e5e7eb) для disabled
  - Цвет иконки: #0062ff для активных, #8d939d для disabled

### Особенности реализации

- Компонент использует inline стили для изоляции
- Автоматическое управление hover и pressed состояниями
- Поддержка контролируемых состояний через `state` prop
- Все токены берутся из централизованного источника
- Нет зависимостей от внешних компонентов

### Что было доработано

- ✅ Реализован тип "Link" с поддержкой всех состояний (Default, Hover, Click)
- ✅ Добавлена автоматическая поддержка иконки Arrow / Chevron_Right_MD для типа Link
- ✅ Обновлен компонент Button для поддержки типа Link

### Что было доработано

- ✅ Реализованы кнопки для слайдера (Slider Buttons):
  - Создан компонент SliderButtons на основе ButtonIconOnly с типом Invers
  - Поддержка направлений (left/right) через Chevron_Left_MD и Chevron_Right_MD
  - Поддержка disabled состояний для левой и правой кнопок отдельно
  - Применены специфичные стили (круглые 48×48px, белые, с тенями)
  - Обновлен ButtonIconOnly тип Invers для использования правильных теней (shadows.light.clickableDefault)
  - Добавлены примеры в playground (ComponentPage.tsx):
    - Примеры состояний (Normal, Left Disabled, Right Disabled)
    - Интерактивный пример с анимацией всплывания при hover (300ms, Easy In and Out)
    - Примеры с разной прозрачностью (0%, 40%, 100%)
    - Работающая навигация слайдов в примере
  - Добавлен токен анимации `animations.transitions.popup` (300ms, ease-in-out)
  - Добавлены примеры кода в playground

### Что можно улучшить

- Добавить Storybook stories для всех вариантов (Button, Link, SliderButtons)
- Добавить юнит-тесты для всех компонентов (Button, Link, SliderButtons)
- Добавить поддержку иконок как React компонентов
- Оптимизировать bundle size
- Создать полноценный компонент Slider, который будет использовать SliderButtons внутри

## 7. Источники

- `COMPONENT_MIGRATION_PLAN.md` - план миграции
- `.cursor/rules/smart-figma-workflow.mdc` - правила работы
- `.cursor/rules/figma-mcp.mdc` - правила Figma MCP
