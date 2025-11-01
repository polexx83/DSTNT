# План миграции компонентов из Figma

> Документ содержит детальный план переноса компонентов из Figma в код, включая ссылки, правила работы и пошаговые инструкции для ИИ.

## 📋 Общая информация

**Основной файл Figma**: `01.MKVP--Main-DS`  
**File Key**: `a9nmr5CbQqNOoCchflDJxV`  
**Полная ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS

**Всего найдено компонентов**: 39 готовых компонентов

## 🎯 Правила работы с компонентами

### Критически важно

1. **НЕ создавать файлы без явного разрешения пользователя**
2. **Всегда спрашивать подтверждение перед созданием компонента**
3. **Показывать что планируется создать перед реализацией**

### Обязательный процесс

1. Получить node-id компонента из Figma
2. Добавить ссылку в `FIGMA_LINKS.md`
3. Проанализировать все варианты и состояния
4. Извлечь используемые токены
5. Запросить разрешение на создание
6. Создать компонент только после подтверждения

### Структура компонента

```
src/components/[ComponentName]/
├── [ComponentName].tsx          # Основной код
├── [ComponentName].types.ts     # TypeScript типы
├── [ComponentName].test.tsx     # Тесты
├── [ComponentName].stories.tsx  # Storybook
└── README.md                    # Документация
```

## 📊 Этапы переноса компонентов

## ЭТАП 1: Базовые компоненты (Фундамент)

### 0. Icon
- **File Key**: `dXjrLWZXtCBZr9jnqJkOGq` (-TNT--Icon-pack)
- **Ссылка**: https://www.figma.com/design/dXjrLWZXtCBZr9jnqJkOGq/-TNT--Icon-pack
- **Статус**: ✅ Готов
- **Приоритет**: Критический (фундаментальный)
- **Зависимости**: Токены colors
- **Варианты**: Size=S (16px), M (24px), L (32px), XL (48px); StrokeWidth=1px, 2px
- **Реализация**: `src/components/Icon/` (Icon.tsx, Icon.types.ts, README.md, index.ts)
- **Playground**: Добавлена страница Icons с поиском, фильтрами по размеру и толщине
- **Описание**: Компонент для отображения 510+ уникальных иконок из локальных SVG файлов

### 1. Background
- **Node ID**: `4511:8206`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4511-8206
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Высокий (фундаментальный)
- **Зависимости**: Токены colors, borders
- **Варианты**: Light (40%), Dark (80%)

### 2. Divider
- **Node ID**: `3370:3610`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3370-3610
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Высокий (фундаментальный)
- **Зависимости**: Токены colors, borders
- **Варианты**: Horizontal, Vertical; Spacing: none, sm, md, lg

### 3. Title/Typography
- **Node ID**: `3346:5057`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3346-5057
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Высокий (фундаментальный)
- **Зависимости**: Токены typography, colors
- **Варианты**: Desktop (hL2, hL3, h1-h6), Mobile (hL1, hL2, hL3, h1-h6)

## ЭТАП 2: Интерактивные компоненты

### 4. Button
- **Node ID**: `3305:112107`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3305-112107
- **Статус**: ✅ Готов
- **Приоритет**: Очень высокий
- **Зависимости**: Background, Divider, типографика
- **Состояния**: Default, Hover, Active, Disabled
- **Варианты**: Size=S, M, L; Type=Primary, Secondary, Ghost, Text
- **Реализация**: `src/components/Button/` (Button.tsx, Button.types.ts, README.md, index.ts)
- **Playground**: Добавлен интерактивный конструктор с параметрами

### 5. Input
- **Node ID**: `1474:8141`
- **File Key**: `N3fcmglAoURnMDKuMohx0A` (03.MKVP--Token)
- **Ссылка**: https://www.figma.com/design/N3fcmglAoURnMDKuMohx0A/03.MKVP--Token?node-id=1474-8141
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Очень высокий
- **Зависимости**: Button
- **Состояния**: Default, Hover, Active, Filed, Error, Disable Empty, Disable Filed

### 6. CheckBox
- **Node ID**: `170:9422`
- **File Key**: `N3fcmglAoURnMDKuMohx0A` (03.MKVP--Token)
- **Ссылка**: https://www.figma.com/design/N3fcmglAoURnMDKuMohx0A/03.MKVP--Token?node-id=170-9422
- **Статус**: ✅ Готов
- **Приоритет**: Высокий
- **Зависимости**: Input
- **Варианты**: Type=Default, Disable, Multi Choose, Error, Success; State=Default, Hover, Active
- **Реализация**: `src/components/CheckBox/` (CheckBox.tsx, CheckBox.types.ts, README.md, index.ts)
- **Playground**: Добавлен интерактивный конструктор с параметрами
- **Описание**: Компонент чекбокс с поддержкой различных типов, состояний и варианта с текстом

### 7. Search
- **Node ID**: `4336:14569`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4336-14569
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Высокий
- **Зависимости**: Input, Button
- **Описание**: Компонент поля поиска с иконкой поиска слева и функцией очистки

## ЭТАП 3: Отображение данных

### 8. Avatar
- **Node ID**: `4184:4305`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4184-4305
- **Статус**: ✅ Готов
- **Приоритет**: Высокий
- **Размеры**: 284, 48, 44, 36, 32, 24, 16
- **Описание**: Компонент для отображения аватарок пользователей с поддержкой различных размеров
- **Реализация**: `src/components/Avatar/` (Avatar.tsx, Avatar.types.ts, README.md, index.ts)

### 9. Cards
- **Node ID**: `3320:123134`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3320-123134
- **Статус**: ✅ Готов
- **Приоритет**: Высокий
- **Зависимости**: Button, Avatar, Status
- **Реализация**: `src/components/Card/` (Card.tsx, Card.types.ts, README.md)
- **Описание**: Карточка для отображения контента с изображением, заголовком и подзаголовком

### 10. Tables
- **Node ID**: `3448:5912`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3448-5912
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Средний
- **Зависимости**: Divider, Status

### 11. Status
- **Node ID**: `4086:8876`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4086-8876
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Средний

### 12. Tags
- **Node ID**: `15928:71914`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=15928-71914
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Средний

## ЭТАП 4: Навигация

### 13. Breadcrumbs
- **Node ID**: `3341:3880`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3341-3880
- **Статус**: ✅ Готов
- **Приоритет**: Средний
- **Зависимости**: Typography, Colors
- **Реализация**: `src/components/Breadcrumbs/` (Breadcrumbs.tsx, Breadcrumbs.types.ts, README.md, index.ts)
- **Playground**: Добавлен с примерами использования
- **Описание**: Компонент навигационных хлебных крошек с кнопкой Home, стрелками-разделителями и элементами с состояниями Default/Hover/Click

### 14. Tabs
- **Node ID**: `3317:113901`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3317-113901
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Средний
- **Зависимости**: Button, Divider

### 15. Menu, sidebar
- **Node ID**: `3315:116368`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3315-116368
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Высокий
- **Зависимости**: Menu Item, Menu Header

### 16. Header
- **Node ID**: `3346:5196`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3346-5196
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Высокий
- **Зависимости**: Button, Search, Avatar

### 17. Pagination
- **Node ID**: `4243:4209`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4243-4209
- **Статус**: ⏳ Ожидает создания
- **Приоритет**: Средний
- **Зависимости**: Button

## ЭТАП 5: Расширенное взаимодействие

### 18. Accordion
- **Node ID**: `3628:18408`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3628-18408
- **Статус**: ⏳ Ожидает создания
- **Размеры**: S, L

### 19. Dropdown
- **Node ID**: `3568:8614`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3568-8614
- **Статус**: ⏳ Ожидает создания
- **Зависимости**: Menu

### 20. Calendar
- **Node ID**: `13383:32801`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=13383-32801
- **Статус**: ⏳ Ожидает создания
- **Сложность**: Высокая

### 21. Chips
- **Node ID**: `3669:16554`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3669-16554
- **Статус**: ⏳ Ожидает создания

### 22. Counter
- **Node ID**: `6997:8723`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=6997-8723
- **Статус**: ⏳ Ожидает создания

### 23. Filters
- **Node ID**: `13453:68748`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=13453-68748
- **Статус**: ⏳ Ожидает создания

## ЭТАП 6: Файлы и медиа

### 24. Downloads
- **Node ID**: `3446:4846`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3446-4846
- **Статус**: ⏳ Ожидает создания

### 25. Picture/File
- **Node ID**: `3348:3061`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3348-3061
- **Статус**: ⏳ Ожидает создания

### 26. UpLoad
- **Node ID**: `1902:39640`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=1902-39640
- **Статус**: ⏳ Ожидает создания

### 27. Drag-and-Drop
- **Node ID**: `12230:22133`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12230-22133
- **Статус**: ⏳ Ожидает создания

## ЭТАП 7: Сложные компоненты

### 28. Modal | Drawer | Popup
- **Node ID**: `3590:9948`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3590-9948
- **Статус**: ⏳ Ожидает создания
- **Сложность**: Высокая

### 29. Tree
- **Node ID**: `6610:5542`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=6610-5542
- **Статус**: ⏳ Ожидает создания
- **Сложность**: Высокая

### 30. Stepper
- **Node ID**: `12876:68155`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12876-68155
- **Статус**: ⏳ Ожидает создания
- **Зависимости**: Button

### 31. Segment picker
- **Node ID**: `7408:45263`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=7408-45263
- **Статус**: ⏳ Ожидает создания

### 32. Slider | Scroll
- **Node ID**: `3571:9910`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3571-9910
- **Статус**: ⏳ Ожидает создания

### 33. Notifications
- **Node ID**: `12914:125843`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=12914-125843
- **Статус**: ⏳ Ожидает создания

### 34. Hints
- **Node ID**: `3600:46093`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3600-46093
- **Статус**: ⏳ Ожидает создания

### 35. Loader
- **Node ID**: `3969:2628`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3969-2628
- **Статус**: ⏳ Ожидает создания

### 36. Like
- **Node ID**: `4796:8642`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4796-8642
- **Статус**: ⏳ Ожидает создания
- **Примечание**: Используется в Card компоненте, но компонент Like еще не создан

### 37. Main Banner
- **Node ID**: `4286:3892`
- **File Key**: `a9nmr5CbQqNOoCchflDJxV` (01.MKVP--Main-DS)
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=4286-3892
- **Статус**: ⏳ Ожидает создания

### 38. View Port
- **Node ID**: `3373:3920`
- **Ссылка**: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main从我?node-id=3373-3920
- **Статус**: ⏳ Ожидает создания

## 🔄 Процесс переноса компонента

### Шаг 1: Анализ в Figma
```bash
# Получить данные компонента через M-get_file_json
- Использовать simplify=true для чистого результата
- Получить все варианты (states, sizes)
- Извлечь используемые токены
```

### Шаг 2: Подготовка
```bash
1. Добавить ссылку в FIGMA_LINKS.md
2. Обновить PROJECT_STATUS.md
3. Определить зависимости от других компонентов
4. Запросить разрешение у пользователя
```

### Шаг 3: Создание (только после разрешения)
```bash
1. Создать структуру папки компонента
2. Использовать шаблоны из /templates/
3. Реализовать TypeScript типы
4. Реализовать компонент с использованием токенов
5. Написать тесты
6. Создать Storybook stories
7. Написать README.md
```

### Шаг 4: Документация
```bash
1. Добавить ссылку на Figma в README компонента
2. Описать все пропсы и варианты
3. Добавить примеры использования
4. Обновить PROJECT_STATUS.md
```

## 📝 Правила для ИИ при работе с компонентами

### ОБЯЗАТЕЛЬНО:
1. Сначала проанализировать компонент в Figma через MCP
2. Показать что будет создано
3. Дождаться явного разрешения "да", "создай", "ok"
4. Использовать токены из src/tokens/
5. Следовать структуре проекта
6. Создавать TypeScript типы
7. Добавлять JSDoc комментарии
8. Обновлять PROJECT_STATUS.md

### ЗАПРЕЩЕНО:
1. Создавать файлы без разрешения
2. Использовать хардкодные значения вместо токенов
3. Пропускать типы TypeScript
4. Игнорировать существующую структуру
5. Создавать компоненты без документации
6. Копипастить код вместо переиспользования

## 🎯 Приоритетный порядок переноса

### Спринт 1 (Базис) - ВЫСОКИЙ ПРИОРИТЕТ
**Цель**: Создать фундаментальные компоненты для всех остальных

1. **Background** - ⏳ Ожидает создания
   - Приоритет: Критический (фундамент)
   - Зависимости: Токены
   - Оценка: 1-2 часа

2. **Divider** - ⏳ Ожидает создания
   - Приоритет: Критический (фундамент)
   - Зависимости: Токены
   - Оценка: 1 час

3. **Title/Typography** - ⏳ Ожидает создания
   - Приоритет: Критический (фундамент)
   - Зависимости: Токены
   - Оценка: 1-2 часа

### Спринт 2 (Интерактивность) - ОЧЕНЬ ВЫСОКИЙ ПРИОРИТЕТ
**Цель**: Создать базовые интерактивные компоненты

4. **Button** - ⏳ Ожидает создания
   - Приоритет: Очень высокий
   - Зависимости: Background, Divider, Typography
   - Состояния: Default, Hover, Active, Disabled, Loading
   - Оценка: 3-4 часа

5. **Input** - ⏳ Ожидает создания
   - Приоритет: Очень высокий
   - Зависимости: Button
   - Состояния: Default, Hover, Active, Disabled, Error
   - Оценка: 3-4 часа

### Спринт 3 (Зависимости для Card) - СРЕДНИЙ ПРИОРИТЕТ
**Цель**: Завершить зависимости для уже реализованного Card

6. **Like** - ⏳ Ожидает создания
   - Приоритет: Средний (используется в Card)
   - Зависимости: Button
   - Оценка: 2-3 часа

7. **Status** - ⏳ Ожидает создания
   - Приоритет: Средний (может использоваться в Card)
   - Оценка: 1-2 часа

### Спринт 4 (Данные) - ВЫСОКИЙ ПРИОРИТЕТ
**Цель**: Компоненты для отображения данных

8. **Avatar** - ⏳ Ожидает создания
   - Приоритет: Высокий
   - Размеры: 284, 48, 44, 36, 32, 24, 16
   - Оценка: 2-3 часа

9. **Tags** - ⏳ Ожидает создания
   - Приоритет: Средний
   - Оценка: 2 часа

10. **Tables** - ⏳ Ожидает создания
    - Приоритет: Средний
    - Зависимости: Divider, Status
    - Оценка: 4-6 часов

### Спринт 5 (Интерактивные формы) - ВЫСОКИЙ ПРИОРИТЕТ
**Цель**: Расширить интерактивные компоненты

11. **CheckBox** - ✅ Готов
    - Приоритет: Высокий
    - Зависимости: Input
    - Оценка: 2-3 часа
    - Реализация: `src/components/CheckBox/`
    - Playground: Добавлен интерактивный конструктор

12. **Search** - ⏳ Ожидает создания
    - Приоритет: Высокий
    - Зависимости: Input, Button
    - Оценка: 2-3 часа

### Спринт 6 (Навигация) - СРЕДНИЙ ПРИОРИТЕТ
**Цель**: Компоненты навигации

13. **Breadcrumbs** - ✅ Готов
    - Приоритет: Средний
    - Зависимости: Typography, Colors
    - Реализация: `src/components/Breadcrumbs/`
    - Playground: Добавлен с примерами

14. **Tabs** - ⏳ Ожидает создания
    - Приоритет: Средний
    - Зависимости: Button, Divider
    - Оценка: 3-4 часа

15. **Menu/Sidebar** - ⏳ Ожидает создания
    - Приоритет: Высокий
    - Зависимости: Menu Item, Menu Header
    - Оценка: 4-6 часов

16. **Header** - ⏳ Ожидает создания
    - Приоритет: Высокий
    - Зависимости: Button, Search, Avatar
    - Оценка: 4-6 часов

17. **Pagination** - ⏳ Ожидает создания
    - Приоритет: Средний
    - Зависимости: Button
    - Оценка: 2-3 часа

### Спринт 7 (Расширенное взаимодействие) - СРЕДНИЙ ПРИОРИТЕТ
**Цель**: Сложные интерактивные компоненты

18. **Accordion** - ⏳ Ожидает создания
    - Размеры: S, L
    - Оценка: 3-4 часа

19. **Dropdown** - ⏳ Ожидает создания
    - Зависимости: Menu
    - Оценка: 4-5 часов

20. **Calendar** - ⏳ Ожидает создания
    - Сложность: Высокая
    - Оценка: 6-8 часов

21. **Chips** - ⏳ Ожидает создания
    - Оценка: 2-3 часа

22. **Counter** - ⏳ Ожидает создания
    - Оценка: 2 часа

23. **Filters** - ⏳ Ожидает создания
    - Оценка: 4-6 часов

### Спринт 8 (Файлы и медиа) - НИЗКИЙ ПРИОРИТЕТ
**Цель**: Работа с файлами

24. **Downloads** - ⏳ Ожидает создания
    - Оценка: 2-3 часа

25. **Picture/File** - ⏳ Ожидает создания
    - Оценка: 2-3 часа

26. **Upload** - ⏳ Ожидает создания
    - Оценка: 3-4 часа

27. **Drag-and-Drop** - ⏳ Ожидает создания
    - Оценка: 4-6 часов

### Спринт 9 (Сложные компоненты) - НИЗКИЙ ПРИОРИТЕТ
**Цель**: Сложные композитные компоненты

28. **Modal/Drawer/Popup** - ⏳ Ожидает создания
    - Сложность: Высокая
    - Оценка: 6-8 часов

29. **Tree** - ⏳ Ожидает создания
    - Сложность: Высокая
    - Оценка: 6-8 часов

30. **Stepper** - ⏳ Ожидает создания
    - Зависимости: Button
    - Оценка: 4-5 часов

31. **Segment Picker** - ⏳ Ожидает создания
    - Оценка: 3-4 часа

32. **Slider/Scroll** - ⏳ Ожидает создания
    - Оценка: 4-6 часов

33. **Notifications** - ⏳ Ожидает создания
    - Оценка: 3-4 часа

34. **Hints** - ⏳ Ожидает создания
    - Оценка: 2-3 часа

35. **Loader** - ⏳ Ожидает создания
    - Оценка: 2-3 часа

36. **Like** - ⏳ Ожидает создания (дубликат, см. Спринт 3)
    - Оценка: 2-3 часа

37. **Main Banner** - ⏳ Ожидает создания
    - Оценка: 3-4 часа

38. **View Port** - ⏳ Ожидает создания
    - Оценка: 3-4 часа

## 📈 Прогресс

**Всего компонентов**: 39  
**Готово**: 5  
**В работе**: 0  
**Запланировано**: 34  
**Прогресс**: 12.8%

### Статусы компонентов

**Статус "✅ Готов"** означает что компонент:
- Создан в `src/components/[ComponentName]/`
- Имеет все необходимые файлы (.tsx, .types.ts, README.md)
- Протестирован и работает

**Статус "⏳ Ожидает создания"** означает что компонент:
- Не создан в коде
- Требуется перенос из Figma

## 🔗 Быстрые ссылки

- [Основной файл Figma](https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS)
- [FIGMA_LINKS.md](./FIGMA_LINKS.md)
- [PROJECT_STATUS.md](./PROJECT_STATUS.md)
- [AI Rules](../.cursor/rules/ai-rules.mdc)

