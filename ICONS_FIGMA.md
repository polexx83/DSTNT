# Файл иконок TNT в Figma

## Общая информация

**Название файла**: `-TNT--Icon-pack`  
**File Key**: `dXjrLWZXtCBZr9jnqJkOGq`  
**Полная ссылка**: https://www.figma.com/design/dXjrLWZXtCBZr9jnqJkOGq/-TNT--Icon-pack

**Описание**: Центральный файл со всеми иконками дизайн-системы TNT. Содержит более 2000 компонентов иконок в различных размерах и стилях.

## Структура файла

### Страницы и секции

- **1 px** - иконки в разрешении 1px
  - **Main** - основная коллекция иконок 1px
- **2px** - иконки в разрешении 2px  
  - **Main** - основная коллекция иконок 2px
  - **Special** - специальные иконки
  - **Editor** - редакторские иконки
- **Главные Иконки(Не трогать)** - мастер-иконки (не редактировать)

## Категории иконок

### Основные категории:

1. **Arrow** - стрелки и навигационные указатели
2. **Calendar** - иконки календаря и времени
3. **Communication** - коммуникационные иконки (звонок, чат, уведомления)
4. **Edit** - иконки редактирования
5. **File** - иконки файлов и документов
6. **Interface** - интерфейсные иконки (чекбоксы, радиокнопки, чекбоксы)
7. **Live** - живые иконки (еда, природа и т.д.)
8. **Media** - медиа иконки (плеер, аудио, видео)
9. **Menu** - иконки меню и навигации
10. **Navigation** - навигационные иконки
11. **System** - системные иконки
12. **Toolbar** - иконки панели инструментов
13. **User** - иконки пользователя и профиля
14. **Warning** - иконки предупреждений и статусов

## Как использовать

### Получение иконки через Figma MCP

```typescript
// 1. Найти нужную иконку через DiscoverFigmaResources
mcp_figma_FIGMA_DISCOVER_FIGMA_RESOURCES({
  file_key: "dXjrLWZXtCBZr9jnqJkOGq",
  max_depth: 3
})

// 2. Получить конкретную иконку через GetComponent
mcp_figma_FIGMA_GET_COMPONENT({
  file_key: "dXjrLWZXtCBZr9jnqJkOGq",
  node_id: "65:xxx", // node_id нужной иконки
  simplify: true
})
```

### Добавление иконки в проект

1. Получить иконку из Figma через MCP
2. Извлечь SVG код
3. Создать компонент в `src/components/Icons/`
4. Добавить ссылку на иконку в `FIGMA_LINKS.md`

## Формат именования

Иконки следуют паттерну: `[Категория] / [Название]`

Примеры:
- `Arrow / Chevron_Down` - стрелка вниз категории Arrow
- `Communication / Bell` - иконка колокольчика категории Communication
- `Interface / Check` - галочка категории Interface

## Размеры

Иконки доступны в следующих размерах:
- **1 px** - тонкие иконки (1px stroke)
- **2 px** - средние иконки (2px stroke)

## Важные примечания

- Используй `simplify: true` для уменьшения объема данных
- Используй `GetComponent` для получения конкретных иконок
- НЕ получай весь файл целиком - это может привести к переполнению контекста
- Иконки в "Главные Иконки(Не трогать)" - это мастер-версии, не редактируются
- Каждая иконка имеет уникальный node_id для быстрого доступа

## Как добавить новую иконку

### Шаг 1: Найти иконку в Figma
1. Открой файл иконок через `DiscoverFigmaResources` с `figma_url`
2. Найди нужную иконку по названию или категории
3. Получи node_id иконки

### Шаг 2: Получить SVG код
```typescript
// Используй DownloadFigmaImages для получения SVG
DownloadFigmaImages({
  file_key: "dXjrLWZXtCBZr9jnqJkOGq",
  images: [{
    node_id: "65:2215", // замени на нужный node_id
    file_name: "icon-name.svg",
    format: "svg"
  }]
})
```

### Шаг 3: Создать компонент иконки
1. Создай файл `src/components/Icons/IconNameIcon.tsx`
2. Используй шаблон:
```tsx
export const IconNameIcon: React.FC<IconProps> = ({
  color = 'currentColor',
  size = 24,
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {/* Вставь полученный path */}
    </svg>
  );
};
```
3. Добавь экспорт в `src/components/Icons/index.ts`
4. Добавь ссылку в `FIGMA_LINKS.md`

### Шаг 4: Использовать в компоненте
```tsx
import { IconNameIcon } from '../Icons';

<IconNameIcon color={colors.text.secondary} size={16} />
```

## Примеры

### Существующие иконки

#### Navigation (Навигация)
- **ChevronDownIcon** - стрелка вниз
  - Компонент: `src/components/Icons/ChevronDownIcon.tsx`
  - Используется в: Accordion
  - Figma: node-id=65-2215

- **MenuIcon** - иконка меню (гамбургер)
  - Компонент: `src/components/Icons/MenuIcon.tsx`
  - Используется в: навигация, мобильные меню
  - Figma: node-id=65-2421

- **StarIcon** - звезда
  - Компонент: `src/components/Icons/StarIcon.tsx`
  - Используется в: рейтинги, избранное
  - Figma: node-id=65-2559

- **FilterIcon** - фильтр
  - Компонент: `src/components/Icons/FilterIcon.tsx`
  - Используется в: фильтры, сортировка
  - Figma: node-id=65-2371

#### Actions (Действия)
- **CloseIcon** - иконка закрытия
  - Компонент: `src/components/Icons/CloseIcon.tsx`
  - Используется в: модальные окна, карточки
  - Figma: node-id=65-1915

- **CheckIcon** - иконка галочки
  - Компонент: `src/components/Icons/CheckIcon.tsx`
  - Используется в: чекбоксы, подтверждения
  - Figma: node-id=65-2621

#### Search (Поиск)
- **SearchIcon** - иконка поиска
  - Компонент: `src/components/Icons/SearchIcon.tsx`
  - Используется в: поисковые поля
  - Figma: node-id=65-2507

#### Notifications (Уведомления)
- **BellIcon** - иконка уведомлений
  - Компонент: `src/components/Icons/BellIcon.tsx`
  - Используется в: уведомления, alerts
  - Figma: node-id=65-2457

## Связанные файлы

- `FIGMA_LINKS.md` - ссылки на компоненты в Figma
- `.cursor/rules/figma-mcp.mdc` - правила работы с Figma MCP
- `.cursor/rules/ai-rules.mdc` - правила работы над проектом

