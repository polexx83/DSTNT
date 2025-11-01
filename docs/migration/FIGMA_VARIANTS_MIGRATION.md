# Гайд по переносу компонентов с вариантами из Figma

> Документ описывает лучшие практики для стабильного переноса сложных компонентов с вариантами из Figma в код через MCP API

## Проблема

При переносе сложных компонентов с вариантами (Component Sets) из Figma через MCP сервер возникают следующие проблемы:

- Нестабильное извлечение структуры вариантов
- Потеря связей между вариантами
- Неправильная обработка вложенных компонентов
- Переполнение контекста большими объемами данных
- Некорректное извлечение свойств (properties) вариантов

## Решение: правильная стратегия работы

### 1. Подготовка компонентов в Figma

Перед переносом компонента с вариантами убедитесь, что он правильно оформлен в Figma:

#### Правила оформления компонентов с вариантами

**1.1 Стандартизация именования**

Используйте единообразные и понятные названия:

```
Компонент: Button
Варианты:
  - Button/primary/default
  - Button/primary/hover
  - Button/secondary/default
  - Button/outline/disabled
```

**Рекомендации:**
- Используйте `/` для разделения уровней вложенности
- Называйте варианты понятно: `size/state/variant`
- Избегайте специальных символов

**1.2 Правильная структура Component Set**

В Figma компоненты с вариантами организованы как **Component Set**:

1. Создайте мастер-компонент
2. Добавьте варианты через панель Properties
3. Установите тип свойства:
   - `Variant` - для переключения между вариантами
   - `Boolean` - для включения/выключения опций
   - `Text` - для текстового контента
   - `Instance swap` - для замены вложенных компонентов

**1.3 Использование Auto Layout**

Все компоненты с вариантами должны использовать Auto Layout:
- Это обеспечивает гибкость при изменении контента
- Упрощает адаптивность
- Упрощает извлечение структуры

**1.4 Минимизация вложенности**

Старайтесь минимизировать количество вложенных слоев:
- Максимум 3-4 уровня вложенности
- Используйте группы только когда необходимо
- Избегайте лишних оберток

**1.5 Использование дизайн-токенов**

Все стили должны использовать токены:
- Цвета: переменные, не хардкод
- Типографика: Text Styles
- Отступы: через Auto Layout или токены
- Эффекты: Effect Styles

### 2. Работа через MCP Figma API

#### Шаг 1: Получить информацию о Component Set

Для компонентов с вариантами важно сначала получить информацию о Component Set:

```typescript
// 1. Найти Component Set в структуре файла
DiscoverFigmaResources({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  max_depth: 3  // Достаточно для поиска компонентов
})
```

**Что искать:**
- Узлы с типом `COMPONENT_SET`
- Имя компонента
- node_id Component Set'а

#### Шаг 2: Получить структуру Component Set

Используйте `GetComponent` для получения информации о Component Set:

```typescript
// Получить Component Set с вариантами
GetComponent({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  node_id: "3312:112347",  // node_id Component Set'а
  simplify: true
})
```

**Важно:** `GetComponent` автоматически извлекает:
- Структуру вариантов
- Свойства (properties) каждого варианта
- Все варианты компонента

#### Шаг 3: Получить каждый вариант отдельно (если нужно)

Если Component Set очень большой, получайте варианты по одному:

```typescript
// Получить конкретный вариант из Component Set
GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  ids: "3312:112347,4184:4301",  // node_id Component Set + конкретный вариант
  simplify: true
})
```

### 3. Извлечение свойств вариантов

#### Структура вариантов в Figma API

Component Set возвращает структуру вида:

```json
{
  "componentSetId": "3312:112347",
  "properties": {
    "variant": {
      "type": "VARIANT",
      "values": ["primary", "secondary", "outline"]
    },
    "size": {
      "type": "VARIANT",
      "values": ["small", "medium", "large"]
    },
    "disabled": {
      "type": "BOOLEAN",
      "values": [true, false]
    }
  },
  "variants": [
    {
      "id": "4184:4301",
      "properties": {
        "variant": "primary",
        "size": "medium",
        "disabled": false
      }
    },
    // ... другие варианты
  ]
}
```

#### Как обработать эту структуру

1. **Извлечь все варианты** из Component Set
2. **Создать маппинг** свойств в пропсы React компонента
3. **Обработать каждый вариант** отдельно если нужно

### 4. Workflow для стабильного переноса

#### Полный процесс миграции компонента с вариантами

**Этап 1: Анализ в Figma**

1. Откройте компонент в Figma
2. Проверьте структуру Component Set:
   - Сколько вариантов?
   - Какие свойства (properties)?
   - Есть ли вложенные компоненты?
3. Убедитесь что все токены используются правильно
4. Запишите node_id Component Set'а

**Этап 2: Получение данных через MCP**

1. Получить структуру файла:
```typescript
DiscoverFigmaResources({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  max_depth: 3
})
```

2. Получить Component Set:
```typescript
GetComponent({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  node_id: "3312:112347",  // node_id Component Set
  simplify: true
})
```

3. Если Component Set очень большой, получить варианты по одному:
```typescript
GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  ids: "3312:112347,4184:4301",  // Component Set + конкретный вариант
  simplify: true
})
```

**Этап 3: Извлечение токенов (если нужно)**

Если компонент использует токены, которые еще не извлечены:

```typescript
ExtractDesignTokens({
  file_key: "N3fcmglAoURnMDKuMohx0A",
  include_variables: true,
  extract_from_nodes: true  // Извлечь токены из конкретных узлов
})
```

**Этап 4: Создание React компонента**

1. Анализируйте структуру вариантов из ответа API
2. Создайте TypeScript типы для пропсов
3. Реализуйте компонент с поддержкой всех вариантов
4. Используйте токены вместо хардкодных значений

**Пример структуры для Button с вариантами:**

```typescript
// Button.types.ts
export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}
```

## Решения конкретных проблем

### Проблема 1: Компонент Set не найден

**Симптомы:**
- `GetComponent` возвращает ошибку
- Не найден node_id Component Set'а

**Решения:**

1. Убедитесь что используете правильный node_id:
   - node_id Component Set'а отличается от node_id варианта
   - В Figma: правый клик на компонент → Copy link → node-id в URL это ID Component Set'а

2. Используйте `DiscoverFigmaResources` для поиска:
```typescript
DiscoverFigmaResources({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  max_depth: 3
})
```

3. Проверьте что компонент действительно Component Set (не обычный компонент)

### Проблема 2: Варианты не извлекаются полностью

**Симптомы:**
- Получены не все варианты
- Структура вариантов неполная

**Решения:**

1. Используйте `GetComponent` вместо `GetFileJson`:
   - `GetComponent` специально для Component Set'ов
   - Автоматически извлекает все варианты

2. Если вариантов очень много, получайте порциями:
```typescript
// Получить первые 10 вариантов
GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  ids: "3312:112347,4184:4301,4184:4302,...",  // Список ID
  simplify: true
})
```

3. Проверьте структуру в Figma:
   - Все ли варианты правильно созданы?
   - Нет ли ошибок в настройке свойств?

### Проблема 3: Свойства (properties) не извлекаются

**Симптомы:**
- Не получены properties вариантов
- Неизвестны типы свойств

**Решения:**

1. Используйте `GetComponent` с `simplify: true`:
   - Упрощенный ответ содержит структуру properties
   - Легче обрабатывать

2. Проверьте настройки свойств в Figma:
   - Все ли свойства правильно названы?
   - Правильно ли установлены типы (Variant, Boolean, Text)?

3. Если properties не извлекаются, получите Component Set напрямую через API:
```typescript
GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  ids: "3312:112347",  // ID Component Set'а
  simplify: true
})
```

### Проблема 4: Вложенные компоненты не извлекаются

**Симптомы:**
- В компоненте есть вложенные компоненты
- Они не получаются через API

**Решения:**

1. Получите вложенные компоненты отдельно:
```typescript
// После получения основного компонента, найдите вложенные
GetComponent({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  node_id: "4184:4301",  // ID вложенного компонента
  simplify: true
})
```

2. Используйте `GetFileJson` с несколькими ID:
```typescript
GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  ids: "3312:112347,4184:4301,4184:4302",  // Основной + вложенные
  simplify: true
})
```

### Проблема 5: Переполнение контекста

**Симптомы:**
- Ответ слишком большой
- Контекст переполняется

**Решения:**

1. **НИКОГДА** не получайте весь файл целиком:
```typescript
// ❌ НЕПРАВИЛЬНО
GetFileJson({ file_key: "a9nmr5CbQqNOoCchflDJxV" })

// ✅ ПРАВИЛЬНО
GetComponent({ file_key: "a9nmr5CbQqNOoCchflDJxV", node_id: "3312:112347" })
```

2. Всегда используйте `simplify: true`

3. Получайте компоненты порциями, по одному

4. Для Component Set с большим количеством вариантов:
   - Получите структуру Component Set (без всех вариантов)
   - Затем получайте конкретные варианты по мере необходимости

## Плагины Figma для упрощения процесса

### Рекомендуемые плагины

**1. Figma Variants**
- Упрощает управление вариантами
- Помогает правильно настроить Component Set
- Ссылка: [Figma Community](https://www.figma.com/community/plugins)

**2. Design System Organizer**
- Автоматически структурирует элементы
- Помогает поддерживать порядок в библиотеке
- Упрощает поиск компонентов

**3. Auto Layout Helper**
- Упрощает работу с Auto Layout
- Проверяет правильность настроек
- Помогает создавать адаптивные компоненты

**4. Component Analyzer**
- Анализирует структуру компонентов
- Проверяет использование токенов
- Находит проблемы в структуре

### Использование плагинов для подготовки

**Перед переносом компонента:**

1. Запустите **Component Analyzer** - проверьте структуру
2. Используйте **Figma Variants** - убедитесь что варианты правильно настроены
3. Проверьте через **Auto Layout Helper** - все ли правильно с Auto Layout
4. Только после проверки - переносите через MCP API

## Пример: миграция Button с вариантами

### Шаг 1: Подготовка в Figma

1. Убедитесь что Button - это Component Set
2. Проверьте варианты:
   - `variant`: primary, secondary, outline
   - `size`: small, medium, large
   - `disabled`: true, false
3. Запишите node_id Component Set'а: `3312:112347`

### Шаг 2: Получение через MCP

```typescript
// 1. Получить Component Set
const componentSet = await GetComponent({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  node_id: "3312:112347",
  simplify: true
})

// 2. Извлечь структуру вариантов
const { properties, variants } = componentSet

// 3. Получить примеры вариантов (если нужно)
const exampleVariants = await GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  ids: "3312:112347,4184:4301,4184:4302",  // Component Set + 2 варианта
  simplify: true
})
```

### Шаг 3: Создание компонента

На основе полученной структуры создайте React компонент:

```typescript
// Button.types.ts
export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  children: React.ReactNode;
}

// Button.tsx
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  disabled = false,
  children
}) => {
  // Реализация на основе токенов
}
```

## Чек-лист перед переносом компонента с вариантами

- [ ] Компонент правильно оформлен в Figma (Component Set)
- [ ] Все варианты правильно настроены
- [ ] Используются дизайн-токены (не хардкод)
- [ ] Применен Auto Layout
- [ ] Минимизирована вложенность (максимум 3-4 уровня)
- [ ] Стандартизированы названия
- [ ] Записан node_id Component Set'а
- [ ] Проверен через плагины (Component Analyzer, Figma Variants)
- [ ] Подготовлен план переноса (какие варианты, какие свойства)

## Чек-лист после получения данных

- [ ] Получена структура Component Set
- [ ] Извлечены все properties
- [ ] Получены все варианты (или план получения)
- [ ] Извлечены токены (если нужно)
- [ ] Проверена структура вложенных компонентов
- [ ] Нет переполнения контекста

## Лучшие практики

### 1. Работайте по одному компоненту

Не пытайтесь получить несколько Component Set'ов одновременно:
- Получите структуру файла
- Выберите один Component Set
- Получите его через `GetComponent`
- Только после завершения - следующий

### 2. Используйте специализированные инструменты

- Для Component Set: `GetComponent`
- Для обзора: `DiscoverFigmaResources`
- Для токенов: `ExtractDesignTokens`
- Для конкретных узлов: `GetFileJson` с `ids`

### 3. Всегда используйте simplify: true

Упрощенный ответ:
- На 70% меньше размер
- Легче обрабатывать
- Содержит все необходимое

### 4. Получайте варианты по мере необходимости

Если Component Set содержит 50+ вариантов:
1. Получите структуру Component Set (без всех вариантов)
2. Определите какие варианты нужны
3. Получайте конкретные варианты по ID по мере необходимости

### 5. Документируйте процесс

После каждого переноса:
- Запишите node_id Component Set'а в `FIGMA_LINKS.md`
- Отметьте какие свойства были извлечены
- Запишите особенности компонента
- Сохраните структуру вариантов

## Связанные документы

- `FIGMA_WORKFLOW.md` - общий workflow работы с Figma MCP
- `FIGMA_CONFIG.md` - конфигурация и токены доступа
- `FIGMA_LINKS.md` - ссылки на компоненты
- `COMPONENT_MIGRATION_WORKFLOW.md` - **подробный workflow переноса компонентов с вариантами**
- `.cursor/rules/figma-mcp.mdc` - правила для ИИ при работе с Figma

## Полезные ссылки

- [Figma API: Component Sets](https://www.figma.com/developers/api#component-sets)
- [Figma: Component Properties](https://help.figma.com/hc/en-us/articles/5579474821399-Use-component-properties)
- [Figma: Variants](https://help.figma.com/hc/en-us/articles/5579474821399-Use-component-properties)

