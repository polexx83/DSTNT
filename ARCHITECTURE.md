# Архитектура DSTNT Design System

## 🎯 Обзор

DSTNT построена на основе принципов Ant Design и других ведущих дизайн-систем с акцентом на:
- Модульность и переиспользуемость
- Консистентность и масштабируемость
- Автоматизацию и инструментацию
- Подробную документацию

## 🏛 Структура системы

### Иерархия уровней

```
┌─────────────────────────────────────────┐
│         Patterns (Паттерны)              │ ← Готовые решения
│   Login, Dashboard, Data Table          │
└─────────────────────────────────────────┘
                  ▲
                  │ использует
┌─────────────────────────────────────────┐
│       Components (Компоненты)            │ ← UI компоненты
│  Button, Input, Table, Modal, etc      │
└─────────────────────────────────────────┘
                  ▲
                  │ использует
┌─────────────────────────────────────────┐
│         Tokens (Токены)                  │ ← Базовые значения
│  Colors, Typography, Spacing, Shadows  │
└─────────────────────────────────────────┘
```

## 🎨 Уровень 1: Tokens (Токены дизайна)

### Назначение

Токены - это атомарные значения дизайна, которые задают визуальный язык всей системы.

### Категории токенов

#### 1. Colors (Цвета)

```typescript
// tokens/colors.ts
export const colors = {
  // Primary palette
  primary: {
    50: '#e6f7ff',
    100: '#bae7ff',
    500: '#1890ff',
    900: '#002766',
  },
  
  // Semantic colors
  success: '#52c41a',
  warning: '#faad14',
  error: '#f5222d',
  info: '#1890ff',
  
  // Neutral
  gray: {
    50: '#fafafa',
    100: '#f5f5f5',
    500: '#8c8c8c',
    900: '#262626',
  },
  
  // Background
  background: {
    base: '#ffffff',
    secondary: '#fafafa',
    tertiary: '#f5f5f5',
  },
  
  // Text
  text: {
    primary: 'rgba(0, 0, 0, 0.85)',
    secondary: 'rgba(0, 0, 0, 0.65)',
    disabled: 'rgba(0, 0, 0, 0.25)',
  },
};
```

#### 2. Typography (Типографика)

```typescript
// tokens/typography.ts
export const typography = {
  fontFamily: {
    base: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: 'Monaco, Menlo, "Courier New", monospace',
  },
  
  fontSize: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '20px',
    xxl: '24px',
    xxxl: '30px',
  },
  
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
};
```

#### 3. Spacing (Отступы)

```typescript
// tokens/spacing.ts
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
  xxxl: '64px',
};
```

#### 4. Shadows (Тени)

```typescript
// tokens/shadows.ts
export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px rgba(0, 0, 0, 0.15)',
};
```

#### 5. Borders (Границы)

```typescript
// tokens/borders.ts
export const borders = {
  width: {
    thin: '1px',
    medium: '2px',
    thick: '4px',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    round: '50%',
  },
};
```

### Использование токенов

Токены НЕ изменяются напрямую компонентами. Они задаются глобально и передаются через провайдер:

```typescript
import { DesignTokensProvider } from '@dstnt/tokens';

function App() {
  return (
    <DesignTokensProvider theme={customTheme}>
      <YourComponents />
    </DesignTokensProvider>
  );
}
```

## 🧩 Уровень 2: Components (Компоненты)

### Структура компонента

Каждый компонент следует единой структуре:

```
button/
├── button.tsx          # Основной компонент
├── button.test.tsx     # Unit тесты
├── button.stories.tsx  # Storybook stories
├── button.types.ts     # TypeScript типы
├── button.md           # Документация
├── index.ts            # Публичный API
└── styles.ts           # Стили (опционально)
```

### Жизненный цикл компонента

1. **Исследование**
   - Анализ дизайна из Figma
   - Определение API и пропсов
   - Изучение аналогичных решений

2. **Проектирование**
   - Определение состояний
   - Проектирование API
   - Планирование тестов

3. **Разработка**
   - Реализация компонента
   - Стилизация и анимации
   - Обработка всех состояний

4. **Тестирование**
   - Unit тесты
   - Snapshot тесты
   - Accessibility тесты

5. **Документация**
   - Описание API
   - Примеры использования
   - Storybook stories

6. **Ревью и релиз**
   - Код-ревью
   - Дизайн-ревью
   - Публикация

### Состояния компонентов

Каждый компонент должен поддерживать:

```typescript
interface ComponentStates {
  default: string;    // Стандартное состояние
  hover: string;      // Наведение курсора
  active: string;     // Активное нажатие
  focused: string;    // Получение фокуса
  disabled: string;   // Отключенное состояние
  loading?: string;   // Состояние загрузки
}
```

### Принципы компонентов

1. **Единая ответственность** - один компонент решает одну задачу
2. **Композиция** - сложные компоненты собираются из простых
3. **Контролируемость** - компоненты должны быть управляемыми
4. **Доступность** - соответствие WCAG стандартам
5. **Производительность** - оптимизация рендеринга

## 🏗 Уровень 3: Patterns (Паттерны)

### Назначение

Паттерны - это готовые решения типовых задач, собранные из компонентов.

### Примеры паттернов

#### Login Form Pattern

```typescript
import { Form, Input, Button } from '@dstnt/components';

export const LoginForm = () => {
  return (
    <Form>
      <Form.Item label="Email">
        <Input type="email" />
      </Form.Item>
      <Form.Item label="Password">
        <Input type="password" />
      </Form.Item>
      <Button type="primary" block>Войти</Button>
    </Form>
  );
};
```

#### Data Table Pattern

```typescript
import { Table, Input, Button } from '@dstnt/components';

export const DataTablePattern = ({ data }) => {
  return (
    <div>
      <div>
        <Input.Search placeholder="Поиск..." />
        <Button>Добавить</Button>
      </div>
      <Table dataSource={data} columns={columns} />
    </div>
  );
};
```

## 🛠 Инструменты и инфраструктура

### Разработка

- **TypeScript** - типизация
- **React** - UI фреймворк
- **Storybook** - компонентная песочница
- **Jest** - тестирование
- **Playwright** - E2E тесты

### Документация

- **Docusaurus / VitePress** - документация сайт
- **Storybook** - компонентные примеры
- **JSDoc** - автодокументация кода

### Автоматизация

- **MCP Server** - генерация UI
- **Code Generator** - автогенерация кода из токенов
- **Linter** - проверка стандартов
- **Prettier** - форматирование

## 🔧 MCP Server

### Назначение

MCP (Model Context Protocol) Server позволяет:
- Генерировать UI из описания
- Собирать интерфейсы из компонентов
- Валидировать соответствие дизайн-системе
- Предлагать альтернативы

### Пример использования

```
User: "Создай форму логина"

MCP Server:
1. Определяет нужные компоненты (Form, Input, Button)
2. Генерирует код паттерна LoginForm
3. Предоставляет пример с токенами
4. Добавляет комментарии и документацию
```

### Архитектура MCP Server

```
mcp-server/
├── handlers/        # Обработчики запросов
├── generators/      # Генераторы кода
├── validators/      # Валидаторы
├── templates/       # Шаблоны
└── index.ts         # Точка входа
```

## 📊 Метрики и качество

### Код

- Покрытие тестами > 80%
- TypeScript strict mode
- Zero критических уязвимостей
- Линтер без ошибок

### Производительность

- First Contentful Paint < 1s
- Time to Interactive < 3s
- Bundle size оптимизация

### Доступность

- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support

## 🔄 Версионирование

Используется [Semantic Versioning](https://semver.org/):

- **MAJOR** - несовместимые изменения API
- **MINOR** - новая функциональность (обратно совместимая)
- **PATCH** - исправления багов

### Правила

- Tokens изменения = MAJOR или MINOR
- Новый компонент = MINOR
- Breaking change в API = MAJOR
- Bug fix = PATCH

## 🎯 Дорожная карта

### Phase 1: Foundation (Текущая)
- [x] Концепция и архитектура
- [x] Структура проекта
- [ ] Система токенов
- [ ] Базовые компоненты

### Phase 2: Components (Следующая)
- [ ] Form компоненты
- [ ] Navigation компоненты
- [ ] Data display компоненты
- [ ] Feedback компоненты

### Phase 3: Patterns
- [ ] Распространенные паттерны
- [ ] Templates
- [ ] Best practices гайды

### Phase 4: Automation
- [ ] MCP Server
- [ ] Code generators
- [ ] CI/CD pipeline

### Phase 5: Ecosystem
- [ ] React Native версия
- [ ] Vue версия (опционально)
- [ ] Design tool plugin

