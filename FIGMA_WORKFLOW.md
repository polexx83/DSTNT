# Гайд по работе с MCP Figma в DSTNT

> Документ описывает лучшие практики работы с Figma через MCP для избежания переполнения контекста

## 🚨 Проблема

При использовании MCP Figma часто возникает ситуация, когда **контекст переполняется** большим объемом данных. Это происходит потому что:

- Figma файлы содержат огромное количество данных
- JSON структура очень подробная и многоуровневая
- Получение всего файла сразу забивает весь доступный контекст

## ✅ Решения

### 1. Используйте `simplify=true` (ОБЯЗАТЕЛЬНО)

По умолчанию `GetFileJson` возвращает сильно упрощенные данные (код-friendly):
- CSS-like property names вместо camelCase
- Удаляются пустые значения
- Дубликаты переменных удаляются
- Размер ответа уменьшается на 70%+

**Рекомендуется:**
```typescript
GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  simplify: true  // ПО УМОЛЧАНИЮ true!
})
```

### 2. Ограничивайте глубину `depth`

Не получайте весь файл целиком. Используйте параметр `depth`:

- `depth: 2` - только страницы и основные фреймы
- `depth: 3` - страницы, фреймы, компоненты
- `depth: 4+` - полная глубина (используйте только для конкретного компонента)

**Пример:**
```typescript
// Для обзора структуры
GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  depth: 2,
  simplify: true
})
```

### 3. Получайте конкретные узлы через `ids`

Вместо всего файла получайте только нужные компоненты:

**Пример:**
```typescript
// Получить только компоненты Button и Avatar
GetFileJson({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  ids: "3312:112347,4184:4301",  // node-id компонентов
  simplify: true
})
```

### 4. Используйте специализированные инструменты

Для конкретных задач используйте специальные функции:

#### Для конкретного компонента:
```typescript
// Меньше данных, только компонент
GetComponent({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  node_id: "3312:112347",
  simplify: true
})
```

#### Для токенов дизайна:
```typescript
// Только токены, без компонентов
ExtractDesignTokens({
  file_key: "N3fcmglAoURnMDKuMohx0A",
  include_variables: true,
  extract_from_nodes: false  // не получать данные из узлов
})
```

#### Для стилей:
```typescript
// Только стили
GetFileStyles({
  file_key: "a9nmr5CbQqNOoCchflDJxV"
})
```

#### Для переменных:
```typescript
// Только переменные
GetLocalVariables({
  file_key: "N3fcmglAoURnMDKuMohx0A"
})
```

### 5. Разбивайте на этапы

Вместо получения всего сразу, работайте поэтапно:

**Этап 1: Обзор**
```typescript
DiscoverFigmaResources({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  max_depth: 2
})
```

**Этап 2: Конкретный компонент**
```typescript
GetComponent({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  node_id: "3312:112347"
})
```

## 📋 Рекомендуемый workflow

### Для работы с компонентом:

1. **Получить структуру файла**
   ```typescript
   DiscoverFigmaResources({ file_key, max_depth: 2 })
   ```

2. **Найти node-id компонента**
   - Через Figma UI или через DiscoverFigmaResources

3. **Получить данные компонента**
   ```typescript
   GetComponent({
     file_key,
     node_id: "3312:112347",
     simplify: true
   })
   ```

4. **Извлечь токены (если нужно)**
   ```typescript
   ExtractDesignTokens({
     file_key,
     include_variables: true
   })
   ```

### Для работы с токенами:

1. **Получить только токены**
   ```typescript
   GetLocalVariables({
     file_key: "N3fcmglAoURnMDKuMohx0A"
   })
   ```

2. **Или извлечь токены**
   ```typescript
   ExtractDesignTokens({
     file_key,
     extract_from_nodes: false  // только стили и переменные
   })
   ```

## 🚫 Чего НЕ делать

### ❌ НЕ получайте весь файл целиком
```typescript
// ПЛОХО - получит весь файл
GetFileJson({ file_key: "a9nmr5CbQqNOoCchflDJxV" })
```

### ❌ НЕ используйте высокую глубину без необходимости
```typescript
// ПЛОХО - слишком много данных
GetFileJson({ file_key, depth: 10 })
```

### ❌ НЕ получайте сырые данные, если не нужно
```typescript
// ПЛОХО - получит сырые данные без обработки
GetFileJson({ file_key, simplify: false })
```

## 📊 Сравнение размеров ответов

| Метод | Размер ответа | Использование |
|-------|--------------|---------------|
| `GetFileJson` (полный, simplify=false) | 50-100 KB+ | ❌ Избегать |
| `GetFileJson` (полный, simplify=true) | 15-30 KB | ⚠️ Только для обзора |
| `GetFileJson` (depth=2, simplify=true) | 5-10 KB | ✅ Для обзора структуры |
| `GetFileJson` (ids, simplify=true) | 2-5 KB | ✅ Для конкретных компонентов |
| `GetComponent` | 1-3 KB | ✅ ✅ Рекомендуется |
| `ExtractDesignTokens` | 5-15 KB | ✅ Для токенов |
| `GetFileStyles` | 2-5 KB | ✅ Для стилей |
| `GetLocalVariables` | 3-8 KB | ✅ Для переменных |

## 🎯 Быстрая справка

### Для компонентов:
```typescript
// ✅ ИСПОЛЬЗУЙ
GetComponent({ file_key, node_id, simplify: true })

// ❌ НЕ ИСПОЛЬЗУЙ
GetFileJson({ file_key })
```

### Для токенов:
```typescript
// ✅ ИСПОЛЬЗУЙ
ExtractDesignTokens({ file_key, include_variables: true })

// ❌ НЕ ИСПОЛЬЗУЙ
GetFileJson({ file_key, simplify: true })
```

### Для обзора структуры:
```typescript
// ✅ ИСПОЛЬЗУЙ
DiscoverFigmaResources({ file_key, max_depth: 2 })

// или
GetFileJson({ file_key, depth: 2, simplify: true })

// ❌ НЕ ИСПОЛЬЗУЙ
GetFileJson({ file_key })
```

## 📝 Примеры для проекта DSTNT

### Получить компонент Button:
```typescript
GetComponent({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  node_id: "3312:112347",
  simplify: true
})
```

### Получить токены дизайна:
```typescript
ExtractDesignTokens({
  file_key: "N3fcmglAoURnMDKuMohx0A",
  include_variables: true,
  include_local_styles: true,
  extract_from_nodes: false
})
```

### Получить структуру страниц:
```typescript
DiscoverFigmaResources({
  file_key: "a9nmr5CbQqNOoCchflDJxV",
  max_depth: 2
})
```

## ⚙️ Параметры по умолчанию

При использовании инструментов рекомендуется следующие параметры:

- **simplify**: `true` (всегда)
- **depth**: `2-3` (для обзора), не указывать для конкретных компонентов
- **include_variables**: `true` (для токенов)
- **extract_from_nodes**: `false` (только если нужны токены из узлов)

## 🔗 Связанные документы

- [FIGMA_CONFIG.md](./FIGMA_CONFIG.md) - конфигурация и токены доступа
- [FIGMA_LINKS.md](./FIGMA_LINKS.md) - ссылки на компоненты
- [FIGMA_VARIANTS_MIGRATION.md](./FIGMA_VARIANTS_MIGRATION.md) - **гайд по переносу компонентов с вариантами**
- [COMPONENT_MIGRATION_PLAN.md](./COMPONENT_MIGRATION_PLAN.md) - план миграции компонентов

## 💡 Советы

1. **Всегда начинайте с малого** - получайте структуру через `DiscoverFigmaResources`
2. **Работайте по одному компоненту** - используйте `GetComponent` для конкретных задач
3. **Не получайте сырые данные** - используйте `simplify=true`
4. **Ограничивайте глубину** - используйте `depth` для обзора
5. **Используйте специализированные инструменты** - для токенов, стилей, компонентов

