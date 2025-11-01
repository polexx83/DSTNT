# Руководство по внесению вклада в DSTNT

## 📖 Содержание

1. [Правила работы](#правила-работы)
2. [Процесс разработки](#процесс-разработки)
3. [Стандарты кода](#стандарты-кода)
4. [Структура коммитов](#структура-коммитов)
5. [Создание компонента](#создание-компонента)
6. [Документация](#документация)

## 📝 Правила работы

### Общие принципы

1. **Любое изменение должно быть согласовано** перед началом работы
2. **Код проходит код-ревью** перед мерджем в основную ветку
3. **Тесты обязательны** для всех новых компонентов
4. **Документация обновляется** синхронно с кодом
5. **Примеры добавляются** в песочницу

### Workflow

```
Feature → Review → Testing → Documentation → Merge
```

### Ветки

- `main` - стабильная версия (production-ready)
- `develop` - основная ветка разработки
- `feature/component-name` - новая фича/компонент
- `fix/bug-name` - исправление бага
- `docs/update-name` - обновление документации

## 🔄 Процесс разработки

### 1. Планирование

Перед началом работы:
- [ ] Обсудить задачу и получить согласование
- [ ] Проверить существующие решения
- [ ] Создать issue с описанием задачи
- [ ] Определить API компонента и состояния

### 2. Разработка

Во время разработки:
- [ ] Следовать стандартам кода
- [ ] Писать тесты
- [ ] Обновлять документацию
- [ ] Добавлять примеры в песочницу

### 3. Завершение

Перед PR:
- [ ] Все тесты проходят
- [ ] Документация обновлена
- [ ] Примеры работают
- [ ] Линтер не выдает ошибок
- [ ] Создан CHANGELOG entry

## 💻 Стандарты кода

### TypeScript

```typescript
// ✅ Правильно
interface ButtonProps {
  type?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  onClick?: (event: React.MouseEvent) => void;
}

// ❌ Неправильно
interface ButtonProps {
  type: string;
  size: string;
}
```

### Именование

- **Components**: PascalCase - `Button`, `DataTable`
- **Files**: kebab-case - `button.tsx`, `data-table.tsx`
- **Props**: camelCase - `isLoading`, `onClick`
- **Constants**: UPPER_SNAKE_CASE - `MAX_SIZE`, `DEFAULT_COLOR`

### Структура компонента

```typescript
// 1. Imports
import React from 'react';
import { ButtonProps } from './types';

// 2. Types
export interface ButtonProps {
  // ...
}

// 3. Constants
const SIZES = {
  small: '12px',
  medium: '16px',
  large: '20px',
} as const;

// 4. Component
export const Button: React.FC<ButtonProps> = ({
  type = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  onClick,
  children,
}) => {
  // Component logic
  
  return (
    <button
      type="button"
      className={getClassName()}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
};

// 5. Export
export default Button;
```

## 📝 Структура коммитов

Используем [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Типы

- `feat` - новая функциональность
- `fix` - исправление бага
- `docs` - изменения в документации
- `style` - форматирование, пропущенные точки с запятой и т.д.
- `refactor` - рефакторинг кода
- `test` - добавление или изменение тестов
- `chore` - изменение в процессе сборки или вспомогательных инструментах

### Примеры

```bash
feat(button): add loading state
fix(table): resolve pagination issue
docs(readme): update installation instructions
refactor(input): simplify validation logic
test(button): add accessibility tests
```

## 🧩 Создание компонента

### Шаг 1: Структура файлов

```
components/
└── button/
    ├── button.tsx           # Компонент
    ├── button.test.tsx      # Тесты
    ├── button.types.ts      # Типы
    ├── button.stories.tsx   # Storybook stories
    ├── button.md            # Документация
    └── index.ts             # Экспорт
```

### Шаг 2: Определение состояний

Для каждого компонента определяем:

1. **Состояния:**
   - default (обычное)
   - hover (наведение)
   - active (активное)
   - focused (фокус)
   - disabled (отключено)
   - loading (загрузка)

2. **Варианты:**
   - sizes (small, medium, large)
   - types (primary, secondary, danger)
   - shapes (default, round, square)

### Шаг 3: Пример

```typescript
import React from 'react';
import { Button } from '@dstnt/components';

export default function Example() {
  return (
    <div>
      <Button type="primary">Основная</Button>
      <Button type="secondary">Вторичная</Button>
      <Button disabled>Отключена</Button>
      <Button loading>Загрузка</Button>
    </div>
  );
}
```

## 📚 Документация

### Структура документации компонента

```markdown
# ComponentName

Краткое описание назначения компонента.

## Когда использовать

- Когда нужно...
- Когда требуется...
- ⚠️ Не используйте когда...

## API

### Props

| Параметр | Описание | Тип | По умолчанию |
|----------|----------|-----|--------------|
| prop     | описание | type | default      |

## Примеры

### Базовое использование

[Пример кода]

### С дополнительными параметрами

[Пример кода]

## Состояния

[Описание состояний компонента]

## Accessibility

[Рекомендации по доступности]
```

## 🔍 Процесс ревью

### Код-ревью

Проверяем:
- [ ] Соответствие стандартам кода
- [ ] Качество и читаемость
- [ ] Производительность
- [ ] Безопасность
- [ ] Типизация

172. Дизайн-ревью

Проверяем:
- [ ] Соответствие дизайн-гайдам
- [ ] Корректность всех состояний
- [ ] Responsive поведение
- [ ] Accessibility

## ❓ Часто задаваемые вопросы

### Когда создавать новый компонент?

Создавайте новый компонент, когда:
- Решение переиспользуется 3+ раза
- Есть явная потребность в изоляции логики
- Компонент имеет собственную область ответственности

### Как называть компонент?

Используйте конкретное, описательное имя:
- ✅ `UserProfileCard`
- ✅ `SearchInput`
- ❌ `Wrapper`
- ❌ `Component1`

### Нужны ли тесты?

Да, тесты обязательны. Минимум:
- Unit тесты основной логики
- Accessibility тесты
- Snapshot тесты для стабильности

## 🤝 Получение помощи

Если у вас есть вопросы:
1. Проверьте документацию
2. Изучите существующие компоненты
3. Создайте issue с вопросом
4. Свяжитесь с командой

