# Полный список начертаний шрифта для DSTNT Design System

## Источник

Документ на основе Figma файла **04.MKVP--Fonts**: https://www.figma.com/design/NK0LCUXAV3P1MsZHLxYl1Q/04.MKVP--Fonts?node-id=484-670

## Доступные начертания шрифта Noto Sans

В Figma доступны следующие начертания шрифта (font weights):

### Основные начертания (Regular версии)

| Начертание | Font Weight | Значение | Описание |
|------------|-------------|----------|----------|
| **Thin** | 100 | `100` | Самый тонкий вариант шрифта |
| **ExtraLight** | 200 | `200` | Очень легкий вариант |
| **Light** | 300 | `300` | Легкий вариант |
| **Regular** | 400 | `400` | Обычное начертание (по умолчанию) |
| **Medium** | 500 | `500` | Среднее начертание |
| **SemiBold** | 600 | `600` | Полужирное начертание |
| **Bold** | 700 | `700` | Жирное начертание |
| **ExtraBold** | 800 | `800` | Очень жирное начертание |
| **Black** | 900 | `900` | Самый жирный вариант |

### Display начертания

Для больших заголовков и display текста используются специальные Display версии каждого начертания:

| Начертание | Font Weight | Значение | Описание |
|------------|-------------|----------|----------|
| **Display Thin** | 100 | `100` | Display версия Thin |
| **Display ExtraLight** | 200 | `200` | Display версия ExtraLight |
| **Display Light** | 300 | `300` | Display версия Light |
| **Display Regular** | 400 | `400` | Display версия Regular |
| **Display Medium** | 500 | `500` | Display версия Medium |
| **Display SemiBold** | 600 | `600` | Display версия SemiBold |
| **Display Bold** | 700 | `700` | Display версия Bold |
| **Display ExtraBold** | 800 | `800` | Display версия ExtraBold |
| **Display Black** | 900 | `900` | Display версия Black |

## Текущее состояние

### Подключенные веса (index.html)

**ТЕКУЩЕ:** Подключены только:
- `400` - Regular
- `500` - Medium
- `600` - SemiBold
- `700` - Bold

**ПРОБЛЕМА:** Отсутствуют веса:
- `100` - Thin
- `200` - ExtraLight
- `300` - Light
- `800` - ExtraBold
- `900` - Black

### Используемые веса в токенах (typography.ts)

**ТЕКУЩЕ:** Используются только:
- `400` - Regular (для body, text, mobile)
- `500` - Medium (для body, button, caption)
- `600` - SemiBold (для subtitle)
- `700` - Bold (для headers)

## Требуемые изменения

### 1. Обновить index.html

Добавить все необходимые веса в Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet">
```

### 2. Проверить typography.ts

Убедиться, что все используемые веса описаны правильно. Если появятся стили с весами 100, 200, 300, 800, 900 - их нужно будет добавить.

### 3. Создать маппинг font-weight

Для удобства использования создать маппинг названий начертаний на числовые значения:

```typescript
export const fontWeights = {
  thin: 100,
  extraLight: 200,
  light: 300,
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
  extraBold: 800,
  black: 900,
} as const;
```

## Рекомендации по использованию

### Для заголовков (Headers)
- **HL1, HL2, HL3**: Bold (700) или Display Bold (700)
- **H1, H2**: Bold (700)
- **H3, H4, H5, H6**: Bold (700) или SemiBold (600)

### Для подзаголовков (Subtitles)
- **Subtitle 0, Subtitle 1**: SemiBold (600) или Bold (700)
- **Subtitle 2, Subtitle 3**: SemiBold (600)

### Для основного текста (Body)
- **Body 300**: Medium (500)
- **Body 200**: Medium (500) или Regular (400)
- **Body 100**: Medium (500) или Regular (400)

### Для кнопок (Buttons)
- **Button L, M**: Medium (500) или SemiBold (600)
- **Button S**: Medium (500)

### Для текстовых элементов (Text)
- **Text L, M**: Regular (400)

### Для подписей (Captions)
- **Caption 1**: Medium (500) или Regular (400)

## Примечания

1. **Display версии** обычно оптимизированы для больших размеров (заголовки, лендинги) и имеют более широкие пропорции
2. **Regular версии** оптимизированы для чтения обычного текста
3. В некоторых случаях Figma может использовать Display версии для заголовков, но в CSS мы используем обычные веса - браузер применит правильный вариант автоматически при наличии соответствующих файлов шрифтов

## Следующие шаги

1. ✅ Создать этот документ со списком всех начертаний
2. ✅ Обновить index.html - добавить все веса (100, 200, 300, 400, 500, 600, 700, 800, 900)
3. ✅ Проверить typography.ts - убедиться что все используемые веса корректны
4. ✅ Добавить fontWeights маппинг в tokens для удобства использования

## Выполнено

1. ✅ Создан документ `docs/typography-weights.md` со списком всех начертаний
2. ✅ Обновлен `index.html` - подключены все веса (100, 200, 300, 400, 500, 600, 700, 800, 900)
3. ✅ Обновлен `src/tokens/typography.ts`:
   - Добавлен маппинг `fontWeights` для удобного доступа к весам
   - Обновлены комментарии с описанием всех доступных весов
   - Добавлен тип `FontWeight`
4. ✅ Все изменения экспортируются через `src/tokens/index.ts`

## Использование

### Через маппинг fontWeights

```typescript
import { fontWeights } from '@dstnt/tokens';

const style = {
  fontWeight: fontWeights.bold, // 700
  // или
  fontWeight: fontWeights.semiBold, // 600
  fontWeight: fontWeights.light, // 300
};
```

### Через типы

```typescript
import { FontWeight } from '@dstnt/tokens';

const weight: FontWeight = 700; // валидно
```

