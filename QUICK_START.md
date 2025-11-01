# Быстрый старт DSTNT Design System

## 📚 Где что находится

### Документация и правила
- **`.cursor/rules/ai-rules.mdc`** - Полные правила работы для ИИ
- **`PROJECT_STATUS.md`** - Текущий прогресс и задачи
- **`CONTRIBUTING.md`** - Правила для разработчиков
- **`ARCHITECTURE.md`** - Архитектурные принципы

### Конфигурация
- **`FIGMA_CONFIG.md`** - Конфигурация доступа к Figma
- **`FIGMA_LINKS.md`** - Ссылки на компоненты и элементы в Figma
- **`src/tokens/`** - Все дизайн-токены (цвета, тени, границы и т.д.)

### Шаблоны
- **`templates/`** - Шаблоны для создания новых компонентов

## ⚡ Начало работы

### 1. Создание компонента
```bash
# Используй шаблон
cp templates/component.tsx.template src/components/Button/Button.tsx
```

### 2. Добавление ссылки на Figma
1. Открой `FIGMA_LINKS.md`
2. Добавь ссылку в соответствующий раздел

### 3. Использование токенов
```typescript
import { colors, shadows, borders } from '@dstnt/tokens';

// Используй токены дизайна
const Button = styled.button`
  color: ${colors.primary.default};
  box-shadow: ${shadows.light.clickableDefault};
  border-radius: ${borders.radius.base};
`;
```

### 4. Обновление статуса
После завершения задачи обнови `PROJECT_STATUS.md`

### 5. Создание changeset
```bash
npm run changeset
```

## 🔑 Ключевые принципы

1. **Токены вместо хардкода** - всегда используй `src/tokens/`
2. **Документация обязательна** - README.md + JSDoc + Stories
3. **Тесты для компонентов** - минимум для happy path
4. **Ссылка на Figma** - обязательно в FIGMA_LINKS.md
5. **TypeScript без any** - строгая типизация
6. **Доступность** - ARIA атрибуты, keyboard navigation

## 📝 Структура компонента

```
src/components/Button/
├── Button.tsx           # Компонент
├── Button.types.ts      # TypeScript типы
├── Button.test.tsx      # Тесты
├── Button.stories.tsx   # Storybook
└── README.md            # Документация
```

## 🎯 Обязательные элементы компонента

- [ ] TypeScript типы с JSDoc
- [ ] Все пропсы с дефолтами
- [ ] Все состояния (default, hover, active, disabled, loading, error)
- [ ] ARIA атрибуты
- [ ] Тесты (основные сценарии)
- [ ] Storybook stories (все состояния)
- [ ] README с примерами
- [ ] Ссылка на Figma в FIGMA_LINKS.md

## 🆘 Помощь

Полные правила: `.cursor/rules/ai-rules.mdc`
Текущий статус: `PROJECT_STATUS.md`
Архитектура: `ARCHITECTURE.md`

