# Миграция компонента CheckBox из Figma

> Документ миграции компонента CheckBox из Figma в React код

## 1. Базовая информация

### Ссылки на Figma

- **Основной компонент (CheckBox)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3489-13594&t=aTDk8QIecfocFmp3-4
- **Компонент с текстом (Checkbox_Text)**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3488-10845&t=aTDk8QIecfocFmp3-4
- **Страница компонентов**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3488-10821&t=aTDk8QIecfocFmp3-4
- **File Key**: a9nmr5CbQqNOoCchflDJxV
- **Node ID Component Set (CheckBox)**: 3489:13594
- **Node ID Component Set (Checkbox_Text)**: 3488:10845
- **Node ID Canvas**: 3488:10821
- **Тип**: COMPONENT_SET (два компонента)

### Название компонента

- **Имя в Figma**: CheckBox / Checkbox_Text
- **Предлагаемое имя в коде**: CheckBox

### Расположение

- **Страница**: "✅ - CheckBox | Switcher | Radio"
- **Путь**: Document/✅ - CheckBox | Switcher | Radio/CheckBox | Switcher (Toggle) | Radio

## 2. Структура вариантов

### Свойства компонента (Properties)

**CheckBox (3489:13594):**

| Свойство | Тип | Значения | Описание |
|----------|-----|----------|----------|
| State | Variant | Default, Hover, Active | Состояния компонента |
| Type | Variant | Default, Disable, Multi Chose, Error, Success | Типы checkbox |

**Checkbox_Text (3488:10845):**

| Свойство | Тип | Значения | Описание |
|----------|-----|----------|----------|
| Checked | Variant | No, Yes | Состояние выбора |

### Список всех вариантов CheckBox (3489:13594)

| № | Название варианта | State | Type | Node ID |
|---|------------------|-------|------|---------|
| 1 | State=Default, Type=Default | Default | Default | 3489:13592 |
| 2 | State=Hover, Type=Default | Hover | Default | 3568:7437 |
| 3 | State=Active, Type=Default | Active | Default | 3489:13593 |
| 4 | State=Default, Type=Disable | Default | Disable | 3489:13587 |
| 5 | State=Active, Type=Disable | Active | Disable | 3489:13591 |
| 6 | State=Default, Type=Multi Chose | Default | Multi Chose | 3489:13588 |
| 7 | State=Active, Type=Multi Chose | Active | Multi Chose | 3568:7494 |
| 8 | State=Default, Type=Error | Default | Error | 3489:13590 |
| 9 | State=Active, Type=Error | Active | Error | 3489:13589 |
| 10 | State=Active, Type=Success | Active | Success | 19198:54670 |

**Всего вариантов CheckBox:** 10

### Список всех вариантов Checkbox_Text (3488:10845)

| № | Название варианта | Checked | Node ID |
|---|------------------|---------|---------|
| 1 | Checked=No | No | 3488:10846 |
| 2 | Checked=Yes | Yes | 3488:10852 |

**Всего вариантов Checkbox_Text:** 2

### Структура компонентов

**CheckBox (базовый):**
- Содержит Box_Master (3489:13531)
- Box_Master содержит:
  - Rectangle 1 (3489:13527) - фоновый прямоугольник (20×20px, cornerRadius: 5)
  - Interface / Check (3489:13494) - иконка галочки (опционально)

**Checkbox_Text (с текстом):**
- Содержит:
  - CheckBox (инстанс одного из вариантов)
  - Text - фрейм с текстом:
    - Title Text - заголовок
    - Description - описание

## 3. Вложенные компоненты и зависимости

### Список вложенных компонентов

| № | Название | Node ID | Тип | Используется в |
|---|----------|---------|-----|----------------|
| 1 | Box_Master | 3489:13531 | COMPONENT | Все варианты CheckBox |
| 2 | Interface / Check | 3489:13494 | INSTANCE | CheckBox (когда checked) |
| 3 | CheckBox | 3489:13592, 3489:13593, и др. | INSTANCE | Checkbox_Text |

### Зависимости от других компонентов библиотеки

- **Box_Master** (3489:13531) - базовый компонент checkbox:
  - Rectangle 1 (3489:13527) - прямоугольник фона
  - Interface / Check (3489:13494) - иконка галочки
  
- **Interface / Check** (3489:13494) - иконка галочки:
  - Vector (Stroke) - изображение галочки (8.74×12.27px)

## 4. Используемые токены дизайна

### Цвета (Fills) из Figma

| Token | Значение из Figma | Использование | Соответствие в проекте |
|-------|-------------------|---------------|------------------------|
| $fill1 | #ffffff | Белый фон, текст в галочке | `colors.static.white` |
| $fill2 | #f9f9f9 | Фон примеров | `colors.light.cardPrimary` (#f6f6f6) - близко |
| $fill3 | #2b313b | Основной текст (Title Text) | `colors.text.primary` (#161617) - близко, или `colors.gray[900]` (#2b313b) - точное совпадение |
| $fill4 | #626f84 | Описание (Description) | `colors.text.secondary` (#8d939d) - близко, или новый токен |
| $fill5 | #0062ff | Заливка активного checkbox, иконка галочки | `colors.primary.default` - точное совпадение |
| $fill6 | #a6c7ff | Hover состояние checkbox | `colors.info.light` (#edf5ff) - близко, но нужен отдельный токен для hover checkbox |
| $fill7 | #fae6e7 | Фон Error состояния | `colors.error.light` (#f9e5e7) - близко, но не точное совпадение |
| $fill8 | #f64e4e | Цвет Error | `colors.error.default` - точное совпадение |
| $fill9 | #2abb5a | Цвет Success | Новый токен, похож на `colors.success.default` (#49b56e), но отличается |
| $fill10 | #e7e8ec | Фон Disable состояния | `colors.gray[100]` (#ebebeb) - близко |
| $fill11 | #8d939d | Иконка Disable состояния | `colors.text.secondary` - точное совпадение |

### Обводки (Strokes) из Figma

| Token | Значение из Figma | Использование | Соответствие в проекте |
|-------|-------------------|---------------|------------------------|
| $stroke1 | #9747ff, 1px | Обводка компонентов (используется для выделения примеров) | Не стандартная обводка |
| $stroke2 | #74777f, 2px | Обводка Default состояния checkbox | `colors.gray[600]` (#74777f) - точное совпадение |
| $stroke3 | #6fa3ff, 2px | Обводка Hover состояния | Новый токен (hover border для checkbox) |
| $stroke4 | #f64e4e, 2px | Обводка Error состояния | `colors.error.default` - точное совпадение |
| $stroke5 | #2abb5a, 2px | Обводка Success состояния | Новый токен |
| $stroke6 | #9ca0a7, 2px | Обводка Multi Chose состояния | Новый токен |

### Layout токены

| Token | Параметры | Использование |
|-------|-----------|---------------|
| $layout5 | constraints: left-top | Базовый layout |
| $layout6 | constraints: center-center | Центрирование галочки |
| $layout7 | constraints: scale-scale, gap: 10px | Layout для иконки |
| $layout8 | constraints: scale-scale | Масштабирование Box_Master |
| $layout9 | constraints: left-top, gap: 4px, padding: 6px | Layout для текста (Title + Description) |

### Отсутствующие токены

**Токены, которые нужно проверить/добавить в проект:**

- [ ] $fill4 - #626f84 (описание текста) - возможно добавить в `colors.text` или использовать `colors.gray[700]`
- [ ] $fill6 - #a6c7ff (hover checkbox фон) - нужен отдельный токен для hover состояния checkbox
- [ ] $fill7 - #fae6e7 (error фон) - можно использовать `colors.error.light` (#f9e5e7) - очень близко
- [ ] $fill9 - #2abb5a (success цвет) - отличается от `colors.success.default` (#49b56e), нужно уточнить
- [ ] $fill10 - #e7e8ec (disable фон) - можно использовать `colors.gray[100]` (#ebebeb) - близко
- [ ] $stroke3 - #6fa3ff (hover border) - нужен токен для hover border checkbox
- [ ] $stroke5 - #2abb5a (success border) - нужен токен для success border
- [ ] $stroke6 - #9ca0a7 (multi chose border) - нужен токен для multi chose border

**Приоритет добавления:**
1. **Высокий:** $fill6 (hover checkbox), $stroke3 (hover border) - необходимые для hover состояния
2. **Средний:** $fill9, $stroke5 (success), $stroke6 (multi chose) - для дополнительных типов
3. **Низкий:** $fill4, $fill7, $fill10 - можно использовать близкие существующие токены

## 5. Оценка сложности компонента

### Метрики

- **Количество вариантов CheckBox**: 10 (State × Type)
- **Количество вариантов Checkbox_Text**: 2 (Checked)
- **Количество вложенных компонентов**: 3 (Box_Master, Interface/Check, CheckBox)
- **Количество используемых токенов**: ~15+
- **Есть ли изображения**: ✅ Да (Interface/Check - иконка галочки)
- **Специальная логика**: ✅ Да (состояния hover, active, разные типы)

### Оценка сложности

**Уровень сложности:** 🟡 Средний

**Причины средней сложности:**
- Два измерения вариантов CheckBox (State × Type = 10 вариантов)
- Два варианта Checkbox_Text (Checked)
- Множество состояний (Default, Hover, Active) для разных типов
- Зависимости от Box_Master и иконки Interface/Check
- Используются изображения (иконка галочки)
- Разные типы (Default, Disable, Multi Chose, Error, Success)

### Рекомендация по переносу

**Подход:** Полный перенос по этапам
- Этап 1: Базовый CheckBox (Default, Hover, Active) с типом Default
- Этап 2: Остальные типы (Disable, Multi Chose, Error, Success)
- Этап 3: Checkbox_Text (с текстом)
- Этап 4: Интеграция иконки Interface/Check
- Этап 5: Тестирование и документация

## 6. Дополнительные данные

### ✅ Полученные данные

**CheckBox (3489:13594):**
- COMPONENT_SET с 10 вариантами
- Структура:
  - Box_Master (3489:13531) - базовый компонент
  - Rectangle 1 (3489:13527) - прямоугольник (20×20px, cornerRadius: 5)
  - Interface / Check (3489:13494) - иконка галочки (опционально, при checked)

**Checkbox_Text (3488:10845):**
- COMPONENT_SET с 2 вариантами (Checked=No, Checked=Yes)
- Структура:
  - CheckBox (инстанс одного из вариантов)
  - Text - фрейм с текстом:
    - Title Text - заголовок ("Item Name")
    - Description - описание ("Description")

**Box_Master (3489:13531):**
- Базовый компонент checkbox
- Содержит:
  - Rectangle 1 (3489:13527) - прямоугольник фона
  - Interface / Check (3489:13494) - иконка галочки (опционально)

**Interface / Check (3489:13494):**
- Иконка галочки
- Размер: 8.74×12.27px
- Центрируется в Box_Master

**Примечание:** ExtractDesignTokens недоступен из-за отсутствия прав доступа (file_variables:read). Токены анализируются вручную из структуры компонентов.

## 7. Пользовательское описание (запросить у пользователя)

### ❓ Вопросы для пользователя

**1. Назначение компонента:**
- [ ] Где используется компонент?
- [ ] В каких случаях применяется?
- [ ] Какая основная функция?

**2. Использование вариантов:**
- [ ] Когда используется базовый CheckBox (без текста)?
- [ ] Когда используется Checkbox_Text (с текстом)?
- [ ] Когда используется тип Default?
- [ ] Когда используется тип Disable?
- [ ] Когда используется тип Multi Chose?
- [ ] Когда используется тип Error?
- [ ] Когда используется тип Success?

**3. Состояния:**
- [ ] Когда применяется состояние Default?
- [ ] Когда применяется состояние Hover?
- [ ] Когда применяется состояние Active?
- [ ] Есть ли другие состояния?

**4. Интерактивность:**
- [ ] Компонент кликабельный?
- [ ] Что происходит при клике?
- [ ] Есть ли дополнительные действия (например, изменение состояния)?

**5. Checkbox_Text:**
- [ ] Когда используется Checkbox_Text вместо базового CheckBox?
- [ ] Что отображается в Title Text?
- [ ] Что отображается в Description?
- [ ] Можно ли использовать без Description?

### ✅ Полученные ответы

[Заполняется после получения ответов от пользователя]

## 8. План переноса

### Стратегия переноса

**Подход:** Поэтапный перенос компонента

**Этап 1: Базовый CheckBox (Default тип)**
- [ ] Создать структуру файлов (CheckBox.tsx, CheckBox.types.ts, index.ts)
- [ ] Реализовать базовый checkbox без текста
- [ ] Реализовать состояния: Default, Hover, Active для типа Default
- [ ] Интегрировать иконку Interface/Check

**Этап 2: Остальные типы CheckBox**
- [ ] Реализовать тип Disable (Default, Active)
- [ ] Реализовать тип Multi Chose (Default, Active)
- [ ] Реализовать тип Error (Default, Active)
- [ ] Реализовать тип Success (Active)

**Этап 3: Checkbox_Text**
- [ ] Реализовать Checkbox_Text (Checked=No, Checked=Yes)
- [ ] Добавить поддержку Title и Description
- [ ] Интегрировать с базовым CheckBox

**Этап 4: Интеграция иконки**
- [ ] Получить/скачать иконку Interface/Check
- [ ] Интегрировать в компонент
- [ ] Проверить отображение во всех вариантах

**Этап 5: Тестирование и документация**
- [ ] Написать тесты
- [ ] Создать Storybook stories
- [ ] Написать README.md
- [ ] Добавить в Playground

## 9. Журнал выполнения

### Этап 1: Анализ в Figma
**Статус:** ✅ Завершено
**Дата:** 2025-10-31
- ✅ Базовая информация получена
- ✅ Варианты проанализированы (CheckBox: 10, Checkbox_Text: 2)
- ✅ Зависимости определены (Box_Master, Interface/Check)
- ✅ Токены проанализированы (из структуры компонентов)

### Этап 2: Документ миграции
**Статус:** ✅ Завершено
**Дата:** 2025-10-31
- ✅ Документ создан
- ✅ Структура заполнена
- ✅ Варианты задокументированы
- ✅ Токены задокументированы
- ⏳ Пользовательское описание (ожидает ответов)

### Этап 3: Реализация компонента
**Статус:** ✅ Завершено (частично - базовая реализация)
**Дата:** 2025-10-31
- ✅ Структура файлов (CheckBox.tsx, CheckBox.types.ts, index.ts)
- ✅ TypeScript типы (CheckBoxProps, CheckBoxTextProps, CheckBoxState, CheckBoxType)
- ✅ Базовая реализация CheckBox (10 вариантов: State × Type)
- ✅ Реализация Checkbox_Text (2 варианта: Checked)
- ✅ Все состояния (Default, Hover, Active)
- ✅ Все типы (Default, Disable, Multi Chose, Error, Success)
- ✅ Стилизация (использует токены из src/tokens/)
- ✅ Интеграция иконки Check (Interface/Check)
- ✅ Доступность (aria-checked, aria-disabled, role="checkbox")
- ⚠️ TODO: Радиус checkbox (5px) - нужно добавить токен (сейчас хардкод)
- ⚠️ TODO: Некоторые цвета используют хардкод (hover фон #a6c7ff, hover border #6fa3ff, multi chose border #9ca0a7, success border #2abb5a)

### Этап 4: Документация
**Статус:** ✅ Завершено
**Дата:** 2025-10-31
- ✅ README.md создан
- ✅ Описание компонента
- ✅ API документация (CheckBoxProps, CheckBoxTextProps)
- ✅ Примеры использования (все варианты и типы)
- ✅ Структура токенов
- ✅ Best Practices
- ✅ Ссылки на Figma
- ✅ Технические детали
- ✅ Известные ограничения

### Этап 5: Тесты и Storybook
**Статус:** ✅ Завершено
**Дата:** 2025-10-31
- ✅ CheckBox.test.tsx создан
- ✅ Unit тесты базового функционала (рендеринг, клики, onChange)
- ✅ Тесты всех типов (Default, Disable, Multi Chose, Error, Success)
- ✅ Тесты всех состояний (Default, Hover, Active)
- ✅ Тесты доступности (aria-checked, aria-disabled, role, tabIndex)
- ✅ Тесты иконки (отображение когда checked)
- ✅ Тесты CheckBox.Text (рендеринг, текст, описание)
- ✅ CheckBox.stories.tsx создан
- ✅ Stories для всех вариантов (Default, Checked, AllTypes, AllStates)
- ✅ Stories для CheckBox.Text (WithText, AllTypesWithText)
- ✅ Интерактивные примеры (Interactive, InteractiveWithText)

### Этап 6: Playground
**Статус:** ✅ Завершено
**Дата:** 2025-10-31
- ✅ CheckBox добавлен в ComponentPage.tsx
- ✅ Все варианты добавлены (типы, состояния, CheckBox.Text)
- ✅ Примеры кода добавлены
- ✅ Параметры API добавлены
- ✅ CheckBox добавлен в Components.tsx (главная страница компонентов)
- ✅ Конфигурация обновлена в componentsConfig.ts (правильные ссылки и описание)

### Этап 7: Финальная проверка
**Статус:** ⏳ Не начато

---

## Примечания

- Компонент CheckBox состоит из двух частей: базового CheckBox и Checkbox_Text с текстом
- Необходимо получить иконку Interface/Check для интеграции
- Некоторые токены требуют добавления или уточнения соответствий
- ExtractDesignTokens недоступен из-за ограничений доступа (file_variables:read)

