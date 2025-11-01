# Проверка структуры Playground

## Текущее состояние

### ✅ Соответствуют правилам (используют токены):

- `src/playground/components/Components.tsx` - использует токены правильно
- `src/playground/components/AccordionPage.tsx` - использует токены правильно  
- `src/playground/components/CardPage.tsx` - использует токены правильно

### ❌ Требуют исправления (используют хардкод):

1. **`src/playground/components/Layout.tsx`**
   - Хардкодные цвета: `#f6f6f6`, `#161617`, `#ffffff`, `#0062ff`, `#8d939d`, `#2b313b`, `#dde3ea`
   - Хардкодные отступы: `24px`, `32px`, `12px`, `16px`, `40px`, `4px`
   - Хардкодные размеры: `280px`, `70px`, `32px`

2. **`src/playground/components/Guidelines.tsx`**
   - Хардкодные цвета: `#f6f6f6`, `#161617`, `#5e6d83`, `#0062ff`, `#ffffff`, `#dde3ea`, `#00a153`, `#8d939d`
   - Хардкодные отступы: `24px`, `32px`, `16px`, `40px`, `8px`, `12px`, `20px`, `4px`

3. **`src/playground/components/GettingStarted.tsx`**
   - Хардкодные цвета: `#161617`, `#5e6d83`, `#ffffff`, `#0062ff`
   - Хардкодные отступы: `24px`, `16px`, `20px`, `8px`

4. **`src/playground/components/NewCardPage.tsx`**
   - Хардкодные цвета: `#0132b0`, `#0062ff`, `#D6D8DD`, `#A7B0BE`
   - Хардкодные отступы: `6px`, `12px`, `15px`, `28px`, `2px`
   - Комментарии "хардкод" в коде

5. **`src/playground/components/Layout1920Demo.tsx`**
   - Хардкодные цвета: `#161617`, `#ffffff`, `#ffecf3`, `#8c292f`
   - Хардкодные отступы: `24px`, `16px`, `40px`, `48px`, `12px`
   - Хардкодные размеры: `10px`, `14px`, `16px`, `18px`, `24px`, `32px`

6. **`src/playground/components/Tokens.tsx`**
   - Хардкодные цвета: `#161617`, `#ffffff`
   - Хардкодные отступы: `12px`, `16px`

## Соответствие токенам

### Цвета которые должны быть заменены:

| Хардкод | Токен | Файл |
|---------|-------|------|
| `#f6f6f6` | `colors.light.cardPrimary` | Layout, Guidelines |
| `#161617` | `colors.text.primary` или `colors.dark.pagePrimary` | Все файлы |
| `#ffffff` | `colors.light.pagePrimary` | Layout, Guidelines |
| `#0062ff` | `colors.primary.default` | Layout, Guidelines, GettingStarted |
| `#8d939d` | `colors.gray[600]` или `colors.gray[500]` | Layout, Guidelines |
| `#2b313b` | `colors.gray[900]` | Layout |
| `#dde3ea` | `colors.border.light` | Layout, Guidelines |
| `#5e6d83` | `colors.text.secondary` или `colors.gray[700]` | Guidelines, GettingStarted |
| `#00a153` | `colors.success.default` | Guidelines |

### Отступы которые должны быть заменены:

| Хардкод | Токен | Файл |
|---------|-------|------|
| `4px` | `spacing.xs` | Layout, Guidelines |
| `8px` | `spacing.sm` | Guidelines, GettingStarted |
| `12px` | `spacing.sm` (или создать `spacing.sm2`) | Layout, Guidelines, NewCardPage |
| `16px` | `spacing.md` | Layout, Guidelines, GettingStarted |
| `20px` | `spacing.md` (близко) | Guidelines, GettingStarted |
| `24px` | `spacing.lg` | Layout, Guidelines, GettingStarted |
| `32px` | `spacing.xl` | Layout, Guidelines |
| `40px` | `spacing.xxl` (близко) | Layout, Guidelines |

### Размеры шрифтов которые должны быть заменены:

| Хардкод | Токен | Файл |
|---------|-------|------|
| `10px` | `typography.desktop.caption.caption2.fontSize` | Layout1920Demo |
| `12px` | `typography.desktop.caption.caption1.fontSize` | Tokens |
| `14px` | `typography.desktop.body.body100Short.fontSize` | Layout, Guidelines, GettingStarted |
| `16px` | `typography.desktop.body.body200Long.fontSize` | Guidelines, GettingStarted |
| `18px` | `typography.desktop.body.body300Long.fontSize` | Guidelines |
| `20px` | `typography.desktop.header.h5.fontSize` | Guidelines, GettingStarted |
| `24px` | `typography.desktop.header.h4.fontSize` | Layout, Guidelines, GettingStarted |
| `28px` | `typography.desktop.header.h3.fontSize` | Guidelines |
| `32px` | `typography.desktop.header.h2.fontSize` | Layout |

## План исправления

### Приоритет 1: Критичные файлы

1. **`Layout.tsx`** - главный файл layout, должен использовать токены
2. **`Components.tsx`** - уже использует токены ✅

### Приоритет 2: Страницы документации

3. **`Guidelines.tsx`** - страница с гайдами
4. **`GettingStarted.tsx`** - страница быстрого старта
5. **`Tokens.tsx`** - страница с токенами (ирония - должна использовать токены!)

### Приоритет 3: Демо страницы

6. **`NewCardPage.tsx`** - демо компонента (много хардкода)
7. **`Layout1920Demo.tsx`** - демо layout (много хардкода)

## Рекомендации

### 1. Создать недостающие токены

Некоторые часто используемые значения отсутствуют в токенах:
- `12px` - промежуточное значение между `sm` (8px) и `md` (16px)
- `20px` - промежуточное значение между `md` (16px) и `lg` (24px)
- `40px` - промежуточное значение между `xl` (32px) и `xxl` (48px)

**Вариант 1:** Использовать ближайшие токены
- `12px` → `spacing.md` (16px) или `spacing.sm` (8px)
- `20px` → `spacing.md` (16px) или `spacing.lg` (24px)
- `40px` → `spacing.xxl` (48px) или `spacing.xl` (32px)

**Вариант 2:** Добавить недостающие токены в `src/tokens/spacing.ts`

### 2. Структура файлов

Текущая структура корректна:
```
src/playground/
├── App.tsx                    # ✅ Роутинг
└── components/
    ├── Layout.tsx             # ❌ Требует исправления
    ├── Components.tsx          # ✅ Соответствует правилам
    ├── AccordionPage.tsx      # ✅ Соответствует правилам
    ├── CardPage.tsx           # ✅ Соответствует правилам
    ├── Guidelines.tsx         # ❌ Требует исправления
    ├── GettingStarted.tsx     # ❌ Требует исправления
    ├── NewCardPage.tsx        # ❌ Требует исправления
    ├── Layout1920Demo.tsx     # ❌ Требует исправления
    └── Tokens.tsx             # ❌ Требует исправления
```

## Чеклист проверки структуры

- [ ] Все файлы используют токены вместо хардкода
- [ ] Layout.tsx использует токены для всех стилей
- [ ] Guidelines.tsx использует токены для всех стилей
- [ ] GettingStarted.tsx использует токены для всех стилей
- [ ] NewCardPage.tsx использует токены для всех стилей
- [ ] Layout1920Demo.tsx использует токены для всех стилей
- [ ] Tokens.tsx использует токены для всех стилей
- [ ] Все секции компонентов следуют шаблону из `templates/playground-section.template.tsx`
- [ ] Все секции обернуты в `<section>` с `marginBottom: spacing.xxxl`
- [ ] Все заголовки используют типографику из токенов
- [ ] Все ссылки на Figma используют правильный стиль через токены

## Следующие шаги

1. Исправить `Layout.tsx` - заменить все хардкодные значения на токены
2. Исправить `Guidelines.tsx` - заменить все хардкодные значения на токены
3. Исправить `GettingStarted.tsx` - заменить все хардкодные значения на токены
4. Исправить `NewCardPage.tsx` - заменить все хардкодные значения на токены
5. Исправить `Layout1920Demo.tsx` - заменить все хардкодные значения на токены
6. Исправить `Tokens.tsx` - заменить все хардкодные значения на токены

---

**Примечание:** Этот документ создан для отслеживания прогресса исправления структуры playground. После исправления всех файлов, документ можно удалить или архивировать.

