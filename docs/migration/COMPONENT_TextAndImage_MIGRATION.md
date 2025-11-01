# Миграция компонента TextAndImage из Figma

> Документ миграции компонента Text_And_Image из Figma в код. Создан на основе анализа компонента.

## 1. Базовая информация

### Ссылки на Figma
- **URL**: https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6237&t=NDDFZ9ZB9VIUey7a-4
- **File Key**: av7iUfesQ0X3nZriSKxkVR
- **Node ID**: 39-6237
- **Тип**: COMPONENT_SET

### Название компонента
- **Имя в Figma**: Text_And_Image
- **Предлагаемое имя в коде**: TextAndImage

### Расположение
- **Страница**: Page 3
- **Путь**: Document/Page 3/Text_And_Image

## 2. Структура вариантов

### Свойства компонента (Properties)

| Свойство | Тип | Значения | Описание |
|----------|-----|----------|----------|
| State | Variant | Default, Hover, Click | Состояния компонента |
| Size | Variant | S, M, L, XL, Profile, Mini_Avatar | Размеры компонента |
| Preview | Boolean | false, true | Режим предпросмотра (только для L) |

### Список всех вариантов

| № | Название варианта | State | Size | Preview | Node ID |
|---|------------------|-------|------|---------|---------|
| 1 | State=Default, Size=M | Default | M | - | 39:6238 |
| 2 | State=Default, Size=L | Default | L | - | 39:6240 |
| 3 | State=Default, Size=L \| Preview | Default | L | true | 39:6242 |
| 4 | State=Hover, Size=L \| Preview | Hover | L | true | 39:6244 |
| 5 | State=Click, Size=L \| Preview | Click | L | true | 39:6246 |
| 6 | State=Default, Size=XL | Default | XL | - | 39:6248 |
| 7 | State=Default, Size=Profile | Default | Profile | - | 39:6250 |
| 8 | State=Default, Size=Mini_Avatar | Default | Mini_Avatar | - | 39:6252 |
| 9 | State=Hover, Size=Mini_Avatar | Hover | Mini_Avatar | - | 39:6254 |
| 10 | State=Click, Size=Mini_Avatar | Click | Mini_Avatar | - | 39:6256 |
| 11 | State=Hover, Size=Profile | Hover | Profile | - | 39:6258 |
| 12 | State=Click, Size=Profile | Click | Profile | - | 39:6260 |
| 13 | State=Hover, Size=XL | Hover | XL | - | 39:6262 |
| 14 | State=Click, Size=XL | Click | XL | - | 39:6264 |
| 15 | State=Hover, Size=L | Hover | L | - | 39:6266 |
| 16 | State=Click, Size=L | Click | L | - | 39:6268 |
| 17 | State=Default, Size=S | Default | S | - | 39:6270 |
| 18 | State=Hover, Size=M | Hover | M | - | 39:6272 |
| 19 | State=Hover, Size=S | Hover | S | - | 39:6274 |
| 20 | State=Click, Size=M | Click | M | - | 39:6276 |
| 21 | State=Click, Size=S | Click | S | - | 39:6278 |

**Всего вариантов:** 21

**Группировка по размерам:**
- **Size S**: 3 варианта (Default, Hover, Click)
- **Size M**: 3 варианта (Default, Hover, Click)
- **Size L**: 6 вариантов (Default, Hover, Click, Preview Default, Preview Hover, Preview Click)
- **Size XL**: 3 варианта (Default, Hover, Click)
- **Size Profile**: 3 варианта (Default, Hover, Click)
- **Size Mini_Avatar**: 3 варианта (Default, Hover, Click)

## 3. Вложенные компоненты и зависимости

### Список вложенных компонентов

| № | Название | Node ID | Тип | Используется в |
|---|----------|---------|-----|----------------|
| 1 | Master Text_And_Image (M) | 1:20177 | INSTANCE | Size=M |
| 2 | Master Text_And_Image (L) | 1:20187 | INSTANCE | Size=L |
| 3 | Master Text_And_Image (L Preview) | 1:20216 | INSTANCE | Size=L Preview |
| 4 | Master Text_And_Image (XL) | 1:20201 | INSTANCE | Size=XL |
| 5 | Master Text_And_Image (Profile) | 1:20219 | INSTANCE | Size=Profile |
| 6 | Master Text_And_Image (Mini_Avatar) | 1:20226 | INSTANCE | Size=Mini_Avatar |
| 7 | Master Text_And_Image (S) | 1:20196 | INSTANCE | Size=S |
| 8 | Picture | 0:649 | INSTANCE | Все варианты |
| 9 | Badge эко | 0:805 | INSTANCE | Size=XL |
| 10 | Download | 1:20122 | INSTANCE | Size=L |
| 11 | Badge grey | 1:17729 | INSTANCE | Size=S |
| 12 | Badge white | 1:17785 | INSTANCE | Size=L Preview |

**Всего вложенных компонентов:** 12

### Зависимости от других компонентов библиотеки

- **Avatar** (Size=24) - используется в Mini_Avatar и Profile размерах
- **Badge** - различные варианты бейджей
- **Divider** - разделитель (1:20143)
- **Icon компоненты:**
  - Download (0:655)
  - Location/Map Pin (0:846)
  - Credit Card (0:848)
  - Close (0:96)
  - Leaf/Eco (0:728)

## 4. Используемые токены дизайна

### Цвета (Fills)

| Token | Значение | Использование | Есть в проекте |
|-------|----------|---------------|----------------|
| $fill1 | #ffffff | Фон карточки | ✅ Проверить |
| $fill2 | imageRef | Фон изображения | ❓ Нужно проверить |
| $fill3 | #2b313b | Основной текст | ✅ Проверить |
| $fill4 | #9ca0a7 | Иконки, вторичный текст | ❓ Нужно проверить |
| $fill5 | #a7b0be | Вторичный текст | ❓ Нужно проверить |
| $fill10 | #d6d8dd | Divider | ❓ Нужно проверить |
| $fill11 | imageRef | Изображение профиля | ❓ Нужно проверить |
| $fill12 | #626f84 | Вторичный текст | ❓ Нужно проверить |
| $fill13 | #e7e8ec | Фон Mini_Avatar | ❓ Нужно проверить |
| $fill14 | imageRef | Аватар фото | ❓ Нужно проверить |
| $fill15 | #0046e2 | Hover состояние текста | ❓ Нужно проверить |
| $fill16 | #0132b0 | Click состояние текста | ❓ Нужно проверить |
| $fill17 | #f1f2f4 | Фон иконки | ❓ Нужно проверить |
| $fill18 | #f6f6f6 | Фон бейджа | ❓ Нужно проверить |

### Обводки (Strokes)

| Token | Значение | Использование | Есть в проекте |
|-------|----------|---------------|----------------|
| $stroke1 | #0046e2, 1px | Hover обводка | ❓ Нужно проверить |
| $stroke2 | #0045e1, 1px | Hover обводка (альтернативная) | ❓ Нужно проверить |
| $stroke3 | #0132b0, 1px | Click обводка | ❓ Нужно проверить |

### Layout токены

| Token | Параметры | Использование |
|-------|-----------|---------------|
| $layout1 | constraints: left-top | Базовый layout |
| $layout2 | gap: 0, horizontal | Базовый горизонтальный |
| $layout3 | gap: 16, padding: 16, horizontal | Size=M layout |
| $layout4 | gap: 10, horizontal, center | Picture layout |
| $layout5 | gap: 12, vertical | Right column layout |
| $layout6 | gap: 8, padding: 16, vertical | Size=L layout |
| $layout7 | gap: 11.54, horizontal | Picture frame horizontal |
| $layout8 | gap: 4, vertical | Down section |
| $layout9 | gap: 6, horizontal | Info items |
| $layout10 | gap: 4, horizontal, center | Download section |
| $layout15 | gap: 28, padding: 24, vertical | Size=XL layout |
| $layout21 | gap: 10, padding: 6-8-16, horizontal | Mini_Avatar layout |
| $layout22 | gap: 12, padding: 16, horizontal | Size=S layout |

### ❌ Отсутствующие и уникальные токены (требуется проверка и фиксация)

**Токены, которые нужно проверить/добавить в проект:**
- [ ] $fill4 - #9ca0a7 (иконки, вторичный текст)
- [ ] $fill5 - #a7b0be (вторичный текст)
- [ ] $fill10 - #d6d8dd (divider)
- [ ] $fill12 - #626f84 (вторичный текст)
- [ ] $fill13 - #e7e8ec (фон Mini_Avatar)
- [ ] $fill15 - #0046e2 (hover текст)
- [ ] $fill16 - #0132b0 (click текст)
- [ ] $fill17 - #f1f2f4 (фон иконки)
- [ ] $fill18 - #f6f6f6 (фон бейджа)
- [ ] $stroke1, $stroke2, $stroke3 (обводки для состояний)

### Таблица фиксации отсутствующих токенов

| Token | Значение | Использование | Приоритет | Есть в проекте | Статус |
|-------|----------|---------------|-----------|----------------|--------|
| $fill15 | #0046e2 | Hover текст | 🔴 Высокий | ❓ Требует проверки | ⏳ Ожидает проверки |
| $fill16 | #0132b0 | Click текст | 🔴 Высокий | ❓ Требует проверки | ⏳ Ожидает проверки |
| $stroke1 | #0046e2, 1px | Hover обводка | 🟡 Средний | ❓ Требует проверки | ⏳ Ожидает проверки |
| $stroke3 | #0132b0, 1px | Click обводка | 🟡 Средний | ❓ Требует проверки | ⏳ Ожидает проверки |
| $fill17 | #f1f2f4 | Фон иконки (Size=S) | 🟢 Низкий | ❓ Требует проверки | ⏳ Ожидает проверки |

**Приоритеты:**
- 🔴 **Высокий** - используется критически важно, блокирует корректную работу
- 🟡 **Средний** - используется часто, влияет на качество
- 🟢 **Низкий** - используется редко, можно отложить

**Статусы:**
- ⏳ Ожидает проверки
- ✅ Есть в проекте
- ❌ Отсутствует - требуется добавить
- 🔄 В процессе добавления
- ✅ Добавлен в проект

### 🔍 Уникальные токены (используются только в этом компоненте)

| Token | Значение | Использование | Заменить на стандартный? | Альтернатива | Статус |
|-------|----------|---------------|--------------------------|--------------|--------|
| $fill17 | #f1f2f4 | Фон иконки (Size=S) | ✅ Да | $bgSecondary или $surfaceSecondary | ⏳ Требует решения |
| ... | ... | ... | ... | ... | ... |

**Всего уникальных токенов:** X

### 📋 План доработки токенов

**Этап 1: Критические токены**
- [ ] Проверить наличие $fill15 в `src/tokens/colors.ts`
- [ ] Если отсутствует - добавить как `colors.interactive.hover`
- [ ] Проверить наличие $fill16 в `src/tokens/colors.ts`
- [ ] Если отсутствует - добавить как `colors.interactive.click`
- [ ] Обновить компонент для использования новых токенов

**Этап 2: Вспомогательные токены**
- [ ] Проверить наличие $stroke1, $stroke3 в `src/tokens/borders.ts`
- [ ] Если отсутствуют - добавить
- [ ] Обновить компонент для использования новых токенов

**Этап 3: Уникальные токены**
- [ ] Решить: заменить $fill17 на стандартный токен или создать новый
- [ ] Обновить компонент

**Статус:** ⏳ Ожидает доработки

## 5. Оценка сложности компонента

### Метрики

- **Количество вариантов**: 21
- **Количество вложенных компонентов**: 12
- **Количество используемых токенов**: ~20+
- **Есть ли изображения**: ✅ Да (4 imageRef)
- **Есть ли состояния**: ✅ Да (Default, Hover, Click)
- **Есть ли интерактивность**: ✅ Да (кликабельный компонент)

### Оценка сложности

**Уровень сложности:** 🔴 Высокий

**Причины высокой сложности:**
- Большое количество вариантов (21)
- Множество вложенных компонентов (12)
- Используются изображения (4 imageRef)
- Сложная структура состояний (3 состояния для каждого размера)
- Разные layout'ы для разных размеров
- Используются множественные вложенные компоненты

### Рекомендация по переносу

**Подход:** Поэтапный перенос по размерам

**Этапы переноса:**
1. **Этап 1:** Подготовка и базовая структура
2. **Этап 2:** Размер S (3 варианта)
3. **Этап 3:** Размер M (3 варианта)
4. **Этап 4:** Размер L + Preview (6 вариантов)
5. **Этап 5:** Размер XL (3 варианта)
6. **Этап 6:** Размер Profile (3 варианта)
7. **Этап 7:** Размер Mini_Avatar (3 варианта)
8. **Этап 8:** Финализация (документация, тесты, stories)

## 6. Дополнительные данные (требуется получить)

### ❓ Недостающие данные

**Вложенные компоненты (требуется получить структуру):**
- [ ] Master Text_And_Image (1:20177, 1:20187, 1:20216, 1:20219, 1:20226, 1:20201, 1:20196)
- [ ] Picture (0:649)
- [ ] Badge компоненты (0:805, 1:17729, 1:17785)
- [ ] Download компонент (1:20122)
- [ ] Avatar компонент (для Profile и Mini_Avatar)

**Изображения (требуется скачать):**
- [ ] imageRef: e9902710f891a5010d73e8b499d1196869433555
- [ ] imageRef: 733bb9a8081d044450647a5c7aca0ed66410ecb9
- [ ] imageRef: 2dbd0515a0c0426f8ff3ede852784b47773604c0
- [ ] imageRef: 5fb2c9c75fcfe7c74f5d01dc4df5fb164b8bd95d

**Токены (требуется проверить/извлечь):**
- [ ] Извлечь токены через ExtractDesignTokens
- [ ] Проверить соответствие с существующими токенами
- [ ] Определить отсутствующие токены
- [ ] Добавить отсутствующие токены в проект

### ✅ Полученные данные

[Будет заполнено после получения недостающих данных]

## 7. Пользовательское описание (запросить у пользователя)

### ❓ Вопросы для пользователя

**1. Назначение компонента:**
- [ ] Где используется компонент?
- [ ] В каких случаях применяется?
- [ ] Какая основная функция компонента?

**2. Использование вариантов:**
- [ ] Когда используется размер S?
- [ ] Когда используется размер M?
- [ ] Когда используется размер L?
- [ ] Когда используется размер XL?
- [ ] Когда используется размер Profile?
- [ ] Когда используется размер Mini_Avatar?
- [ ] Когда используется режим Preview?

**3. Состояния:**
- [ ] Когда применяется состояние Default?
- [ ] Когда применяется состояние Hover?
- [ ] Когда применяется состояние Click?
- [ ] Есть ли другие состояния (disabled, loading)?

**4. Контент:**
- [ ] Что отображается в поле "Name"?
- [ ] Что отображается в поле "SubText"?
- [ ] Что отображается в поле "Title"?
- [ ] Откуда берутся изображения?
- [ ] Какие данные приходят из API?
- [ ] Есть ли ограничения по длине текста?

**5. Интерактивность:**
- [ ] Компонент кликабельный?
- [ ] Куда ведет клик?
- [ ] Есть ли дополнительные действия (hover, click)?
- [ ] Есть ли обработчики событий?

**6. Ограничения:**
- [ ] Есть ли ограничения по контенту?
- [ ] Максимальная длина текста?
- [ ] Размеры изображений?
- [ ] Обязательные/опциональные поля?

**7. Особенности:**
- [ ] Есть ли особые случаи использования?
- [ ] Какие-то специфические требования?
- [ ] Нужна ли адаптивность?

### ✅ Полученные ответы

[Будет заполнено после получения ответов от пользователя]

**Назначение:**
[Описание где используется компонент]

**Использование вариантов:**
- **Size S**: [Описание]
- **Size M**: [Описание]
- **Size L**: [Описание]
- **Size XL**: [Описание]
- **Size Profile**: [Описание]
- **Size Mini_Avatar**: [Описание]

**Состояния:**
- **Default**: [Описание]
- **Hover**: [Описание]
- **Click**: [Описание]

**Контент:**
- **Name**: [Описание]
- **SubText**: [Описание]
- **Title**: [Описание]
- **Images**: [Описание]

**Интерактивность:**
[Описание интерактивности]

**Ограничения:**
[Описание ограничений]

**Особенности:**
[Описание особенностей]

## 8. План переноса компонента

### Стратегия переноса

**Выбранный подход:** Поэтапный перенос по размерам

**Причина:**
- Компонент содержит 21 вариант
- Множество вложенных компонентов
- Сложная структура состояний
- Используются изображения
- Необходимо избежать переполнения контекста

### Этапы переноса

#### Этап 1: Подготовка
- [ ] Проверить все необходимые данные получены
- [ ] Получить недостающие вложенные компоненты
- [ ] Извлечь/проверить используемые токены
- [ ] Скачать изображения (если есть)
- [ ] Получить пользовательское описание
- [ ] Проверить существующие компоненты-зависимости

**Статус:** ⏳ В ожидании

**Node IDs для получения вложенных компонентов:**
```
1:20177,1:20187,1:20216,1:20219,1:20226,1:20201,1:20196,0:649,0:805,1:20122,1:17729,1:17785
```

#### Этап 2: Базовая структура
- [ ] Создать файл компонента `TextAndImage.tsx`
- [ ] Создать типы `TextAndImage.types.ts`
- [ ] Определить базовые пропсы
- [ ] Создать структуру компонента
- [ ] Определить типы для размеров и состояний
- [ ] Создать базовый layout

**Статус:** ⏳ В ожидании

**Типы для определения:**
```typescript
type TextAndImageSize = 'S' | 'M' | 'L' | 'XL' | 'Profile' | 'Mini_Avatar';
type TextAndImageState = 'default' | 'hover' | 'click';
```

#### Этап 3: Размер S
- [ ] Получить варианты размера S через GetFileJson
- [ ] Проанализировать структуру размера S
- [ ] Реализовать размер S
- [ ] Реализовать состояния Default, Hover, Click
- [ ] Протестировать размер S

**Варианты:**
- 39:6270 - State=Default, Size=S
- 39:6274 - State=Hover, Size=S
- 39:6278 - State=Click, Size=S

**Node IDs для запроса:**
```
39:6270,39:6274,39:6278
```

**Статус:** ⏳ В ожидании

#### Этап 4: Размер M
- [ ] Получить варианты размера M
- [ ] Проанализировать структуру размера M
- [ ] Реализовать размер M
- [ ] Реализовать состояния Default, Hover, Click
- [ ] Протестировать размер M

**Варианты:**
- 39:6238 - State=Default, Size=M
- 39:6272 - State=Hover, Size=M
- 39:6276 - State=Click, Size=M

**Node IDs для запроса:**
```
39:6238,39:6272,39:6276
```

**Статус:** ⏳ В ожидании

#### Этап 5: Размер L + Preview
- [ ] Получить варианты размера L
- [ ] Проанализировать структуру размера L
- [ ] Реализовать размер L
- [ ] Реализовать состояния Default, Hover, Click
- [ ] Реализовать Preview варианты
- [ ] Протестировать размер L

**Варианты:**
- 39:6240 - State=Default, Size=L
- 39:6266 - State=Hover, Size=L
- 39:6268 - State=Click, Size=L
- 39:6242 - State=Default, Size=L Preview
- 39:6244 - State=Hover, Size=L Preview
- 39:6246 - State=Click, Size=L Preview

**Node IDs для запроса:**
```
39:6240,39:6266,39:6268,39:6242,39:6244,39:6246
```

**Статус:** ⏳ В ожидании

#### Этап 6: Размер XL
- [ ] Получить варианты размера XL
- [ ] Проанализировать структуру размера XL
- [ ] Реализовать размер XL
- [ ] Реализовать состояния Default, Hover, Click
- [ ] Протестировать размер XL

**Варианты:**
- 39:6248 - State=Default, Size=XL
- 39:6262 - State=Hover, Size=XL
- 39:6264 - State=Click, Size=XL

**Node IDs для запроса:**
```
39:6248,39:6262,39:6264
```

**Статус:** ⏳ В ожидании

#### Этап 7: Размер Profile
- [ ] Получить варианты размера Profile
- [ ] Проанализировать структуру размера Profile
- [ ] Реализовать размер Profile
- [ ] Реализовать состояния Default, Hover, Click
- [ ] Протестировать размер Profile

**Варианты:**
- 39:6250 - State=Default, Size=Profile
- 39:6258 - State=Hover, Size=Profile
- 39:6260 - State=Click, Size=Profile

**Node IDs для запроса:**
```
39:6250,39:6258,39:6260
```

**Статус:** ⏳ В ожидании

#### Этап 8: Размер Mini_Avatar
- [ ] Получить варианты размера Mini_Avatar
- [ ] Проанализировать структуру размера Mini_Avatar
- [ ] Реализовать размер Mini_Avatar
- [ ] Реализовать состояния Default, Hover, Click
- [ ] Протестировать размер Mini_Avatar

**Варианты:**
- 39:6252 - State=Default, Size=Mini_Avatar
- 39:6254 - State=Hover, Size=Mini_Avatar
- 39:6256 - State=Click, Size=Mini_Avatar

**Node IDs для запроса:**
```
39:6252,39:6254,39:6256
```

**Статус:** ⏳ В ожидании

#### Этап 9: Финализация
- [ ] Добавить документацию (README.md)
- [ ] Создать Storybook stories
- [ ] Написать тесты
- [ ] Добавить в playground
- [ ] Обновить FIGMA_LINKS.md
- [ ] Проверить все варианты работают
- [ ] Проверить все состояния работают

**Статус:** ⏳ В ожидании

### Чек-лист завершения переноса

- [ ] Все этапы выполнены
- [ ] Компонент работает корректно
- [ ] Все состояния реализованы
- [ ] Все размеры реализованы
- [ ] Используются только токены (нет хардкода)
- [ ] Документация написана
- [ ] Storybook stories созданы
- [ ] Тесты написаны
- [ ] Компонент добавлен в playground
- [ ] Ссылки обновлены в FIGMA_LINKS.md

## 9. Необходимые ссылки и данные для работы

### Ссылки на Figma

- **Основной компонент**: https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6237&t=NDDFZ9ZB9VIUey7a-4
- **File Key**: av7iUfesQ0X3nZriSKxkVR
- **Node ID Component Set**: 39-6237

### Node IDs для запросов по этапам

**Этап 1 - Вложенные компоненты:**
```
ids: "1:20177,1:20187,1:20216,1:20219,1:20226,1:20201,1:20196,0:649,0:805,1:20122,1:17729,1:17785"
```

**Этап 3 - Size S:**
```
ids: "39:6270,39:6274,39:6278"
```

**Этап 4 - Size M:**
```
ids: "39:6238,39:6272,39:6276"
```

**Этап 5 - Size L:**
```
ids: "39:6240,39:6266,39:6268,39:6242,39:6244,39:6246"
```

**Этап 6 - Size XL:**
```
ids: "39:6248,39:6262,39:6264"
```

**Этап 7 - Size Profile:**
```
ids: "39:6250,39:6258,39:6260"
```

**Этап 8 - Size Mini_Avatar:**
```
ids: "39:6252,39:6254,39:6256"
```

### Вложенные компоненты

**Master Text_And_Image:**
- Size=M: 1:20177
- Size=L: 1:20187
- Size=L Preview: 1:20216
- Size=XL: 1:20201
- Size=Profile: 1:20219
- Size=Mini_Avatar: 1:20226
- Size=S: 1:20196

**Picture:**
- 0:649

**Badge:**
- Badge эко: 0:805
- Badge grey: 1:17729
- Badge white: 1:17785

**Download:**
- 1:20122

### Изображения (imageRef)

- e9902710f891a5010d73e8b499d1196869433555
- 733bb9a8081d044450647a5c7aca0ed66410ecb9
- 2dbd0515a0c0426f8ff3ede852784b47773604c0
- 5fb2c9c75fcfe7c74f5d01dc4df5fb164b8bd95d

### Токены дизайна

**Для проверки/извлечения:**
```typescript
ExtractDesignTokens({
  file_key: "av7iUfesQ0X3nZriSKxkVR",
  include_variables: true,
  extract_from_nodes: true
})
```

### Ссылки для вставки в макет (плагин Figma)

**Для использования в плагине Figma для сборки макетов:**

**Основной Component Set:**
- **URL**: https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6237
- **Insert URL**: https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6237&mode=insert

**Все варианты для вставки:**

**Size S:**
- Default: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6270&mode=insert`
- Hover: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6274&mode=insert`
- Click: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6278&mode=insert`

**Size M:**
- Default: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6238&mode=insert`
- Hover: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6272&mode=insert`
- Click: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6276&mode=insert`

**Size L:**
- Default: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6240&mode=insert`
- Hover: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6266&mode=insert`
- Click: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6268&mode=insert`
- Preview Default: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6242&mode=insert`
- Preview Hover: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6244&mode=insert`
- Preview Click: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6246&mode=insert`

**Size XL:**
- Default: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6248&mode=insert`
- Hover: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6262&mode=insert`
- Click: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6264&mode=insert`

**Size Profile:**
- Default: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6250&mode=insert`
- Hover: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6258&mode=insert`
- Click: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6260&mode=insert`

**Size Mini_Avatar:**
- Default: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6252&mode=insert`
- Hover: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6254&mode=insert`
- Click: `https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6256&mode=insert`

**JSON для плагина:**
```json
{
  "component": "TextAndImage",
  "componentSetId": "39:6237",
  "fileKey": "av7iUfesQ0X3nZriSKxkVR",
  "variants": {
    "S": {
      "default": "39:6270",
      "hover": "39:6274",
      "click": "39:6278"
    },
    "M": {
      "default": "39:6238",
      "hover": "39:6272",
      "click": "39:6276"
    },
    "L": {
      "default": "39:6240",
      "hover": "39:6266",
      "click": "39:6268",
      "previewDefault": "39:6242",
      "previewHover": "39:6244",
      "previewClick": "39:6246"
    },
    "XL": {
      "default": "39:6248",
      "hover": "39:6262",
      "click": "39:6264"
    },
    "Profile": {
      "default": "39:6250",
      "hover": "39:6258",
      "click": "39:6260"
    },
    "Mini_Avatar": {
      "default": "39:6252",
      "hover": "39:6254",
      "click": "39:6256"
    }
  },
  "figmaUrl": "https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=39-6237",
  "insertUrlTemplate": "https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id={node_id}&mode=insert"
}
```

## 10. Журнал выполнения переноса

### Дата начала: [YYYY-MM-DD]

#### Этап 1: Подготовка
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем получения дополнительных данных

#### Этап 2: Базовая структура
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем завершения этапа 1

#### Этап 3: Размер S
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем завершения этапа 2

#### Этап 4: Размер M
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем завершения этапа 3

#### Этап 5: Размер L + Preview
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем завершения этапа 4

#### Этап 6: Размер XL
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем завершения этапа 5

#### Этап 7: Размер Profile
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем завершения этапа 6

#### Этап 8: Размер Mini_Avatar
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем завершения этапа 7

#### Этап 9: Финализация
- ⏳ Статус: В ожидании
- 📝 Заметки: Ожидаем завершения этапа 8

### Текущий статус

**Текущий этап:** Этап 1 - Подготовка
**Прогресс:** 0 из 9 этапов
**Следующие действия:** 
1. Получить недостающие вложенные компоненты
2. Извлечь токены
3. Скачать изображения
4. Получить пользовательское описание

## 11. Фиксация отсутствующих и уникальных токенов

### ❌ Отсутствующие токены (требуется добавить в DS)

| Token | Значение | Использование в компоненте | Приоритет | Статус |
|-------|----------|---------------------------|-----------|--------|
| $fill15 | #0046e2 | Hover состояние текста | 🔴 Высокий | ⏳ Ожидает проверки |
| $fill16 | #0132b0 | Click состояние текста | 🔴 Высокий | ⏳ Ожидает проверки |
| $stroke1 | #0046e2, 1px | Hover обводка | 🟡 Средний | ⏳ Ожидает проверки |
| $stroke3 | #0132b0, 1px | Click обводка | 🟡 Средний | ⏳ Ожидает проверки |
| $fill17 | #f1f2f4 | Фон иконки (Size=S) | 🟢 Низкий | ⏳ Ожидает проверки |

**Всего отсутствующих токенов:** 5

**Приоритеты:**
- 🔴 **Высокий** - используется критически важно, блокирует корректную работу
- 🟡 **Средний** - используется часто, влияет на качество
- 🟢 **Низкий** - используется редко, можно отложить

### 🔍 Уникальные токены (используются только в этом компоненте)

| Token | Значение | Использование | Заменить на стандартный? | Альтернатива |
|-------|----------|---------------|--------------------------|--------------|
| $fill17 | #f1f2f4 | Фон иконки (Size=S) | ✅ Да | $bgSecondary или $surfaceSecondary |

**Всего уникальных токенов:** 1

### 📋 План доработки токенов

**Этап 1: Критические токены**
- [ ] Проверить наличие $fill15 в `src/tokens/colors.ts`
- [ ] Если отсутствует - добавить как `colors.interactive.hover`
- [ ] Проверить наличие $fill16 в `src/tokens/colors.ts`
- [ ] Если отсутствует - добавить как `colors.interactive.click`
- [ ] Обновить компонент для использования новых токенов

**Этап 2: Вспомогательные токены**
- [ ] Проверить наличие $stroke1, $stroke3 в `src/tokens/borders.ts`
- [ ] Если отсутствуют - добавить
- [ ] Обновить компонент для использования новых токенов

**Этап 3: Уникальные токены**
- [ ] Решить: заменить $fill17 на стандартный токен или создать новый
- [ ] Обновить компонент

**Статус:** ⏳ Ожидает доработки

### ✅ Решенные токены

| Token | Значение | Решение | Дата |
|-------|----------|---------|------|
| ... | ... | ... | ... |

**Всего решенных:** 0 из 5

## 12. Финальная проверка (заполняется после завершения)

### Код компонента
- [ ] Компонент создан: `src/components/TextAndImage/TextAndImage.tsx`
- [ ] Типы созданы: `src/components/TextAndImage/TextAndImage.types.ts`
- [ ] Экспорт добавлен: `src/components/TextAndImage/index.ts`
- [ ] Все варианты реализованы
- [ ] Все состояния реализованы
- [ ] Используются только токены (нет хардкода)
- [ ] TypeScript без ошибок
- [ ] ESLint без ошибок

### Тесты
- [ ] Тесты созданы: `src/components/TextAndImage/TextAndImage.test.tsx`
- [ ] Покрытие основных сценариев
- [ ] Все тесты проходят

### Документация
- [ ] README.md создан
- [ ] Описаны все пропсы
- [ ] Примеры использования
- [ ] Ссылка на Figma добавлена
- [ ] Описаны варианты и состояния
- [ ] Пользовательское описание добавлено

### Storybook
- [ ] Stories созданы: `src/components/TextAndImage/TextAndImage.stories.tsx`
- [ ] Все варианты в stories
- [ ] Все состояния в stories
- [ ] Интерактивные примеры

### Playground
- [ ] Компонент добавлен в playground
- [ ] Показаны все варианты
- [ ] Показаны все состояния

### Ссылки
- [ ] Ссылка добавлена в FIGMA_LINKS.md
- [ ] Node ID записан

## 12. Итоговая информация (заполняется после завершения)

### Реализованные варианты

[Будет заполнено после завершения]

### Используемые зависимости

[Будет заполнено после завершения]

### Файлы созданы

[Будет заполнено после завершения]

### Дата завершения: [YYYY-MM-DD]

