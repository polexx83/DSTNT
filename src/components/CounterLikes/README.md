# CounterLikes

Компонент для отображения счетчика лайков и дизлайков с визуальной индикацией активного состояния. Используется для оценки контента (статьи, комментарии и т.д.).

## Когда использовать

- Оценка контента (статьи, комментарии, посты)
- Системы лайков/дизлайков
- Рейтинги и обратная связь
- Интерактивные элементы оценки

## API

### CounterLikesProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `likes` | Количество лайков | `number` | - | Yes |
| `dislikes` | Количество дизлайков | `number` | - | Yes |
| `active` | Активное состояние (какая сторона выделена) | `'like' \| 'dislike' \| null` | `null` | No |
| `onLike` | Обработчик клика на лайк | `() => void` | - | No |
| `onDislike` | Обработчик клика на дизлайк | `() => void` | - | No |
| `disabled` | Отключено ли взаимодействие | `boolean` | `false` | No |
| `className` | Дополнительный CSS класс | `string` | - | No |

## Примеры

### Базовое использование

```tsx
import { CounterLikes } from '@dstnt/components/CounterLikes';

<CounterLikes likes={10} dislikes={3} />
```

### С активным состоянием

```tsx
<CounterLikes 
  likes={10} 
  dislikes={3} 
  active="like"
  onLike={() => console.log('liked')}
  onDislike={() => console.log('disliked')}
/>
```

### Отключенный счетчик

```tsx
<CounterLikes likes={5} dislikes={2} disabled />
```

### Управляемый счетчик

```tsx
const [likes, setLikes] = useState(10);
const [dislikes, setDislikes] = useState(3);
const [active, setActive] = useState<'like' | 'dislike' | null>(null);

<CounterLikes 
  likes={likes}
  dislikes={dislikes}
  active={active}
  onLike={() => {
    if (active === 'like') {
      setLikes(likes - 1);
      setActive(null);
    } else {
      if (active === 'dislike') {
        setDislikes(dislikes - 1);
      }
      setLikes(likes + 1);
      setActive('like');
    }
  }}
  onDislike={() => {
    if (active === 'dislike') {
      setDislikes(dislikes - 1);
      setActive(null);
    } else {
      if (active === 'like') {
        setLikes(likes - 1);
      }
      setDislikes(dislikes + 1);
      setActive('dislike');
    }
  }}
/>
```

### Без обработчиков (только отображение)

```tsx
<CounterLikes likes={42} dislikes={7} />
```

## Структура токенов

Компонент использует следующие токены из дизайн-системы:

- **Цвета**: 
  - `colors.gray[900]` для текста по умолчанию (#2b313b)
  - `colors.primary.default` для активного лайка (#0062ff)
  - `colors.error.default` для активного дизлайка (#f64e4e)
  - `colors.border.light` для рамки и разделителя (#d6d8dd)
  - `colors.light.tertiary` для фона контейнера (#f9f9f9)
- **Типографика**: `typography.desktop.text.textM` (16px, 400, 1.45)
- **Отступы**: 
  - Padding контейнера: 8px 12px
  - Padding активных состояний: 8px 10px
  - Gap между элементами: 12px
  - Gap внутри left/right: 4px
- **Радиусы**: 
  - Контейнер: 20px
  - Внешний контейнер: 5px (не используется в текущей реализации)

## Особенности

### Активные состояния

- `'like'` - выделена левая сторона (лайк), текст и иконка синего цвета
- `'dislike'` - выделена правая сторона (дизлайк), текст и иконка красного цвета
- `null` - обе стороны неактивны, стандартный цвет

### Разделитель

Между лайками и дизлайками отображается вертикальный разделитель высотой 18px.

## Best Practices

1. Всегда указывайте обработчики `onLike` и `onDislike` для интерактивных элементов
2. Используйте `active` для отображения текущего выбора пользователя
3. Используйте `disabled` для неактивных состояний
4. Управляйте состоянием `active` вместе с обработчиками для правильной работы

## Figma

Ссылка на компонент в Figma: https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=7330-219&t=aTDk8QIecfocFmp3-4

## Технические детали

- **Временные иконки**: Компонент использует `Arrow_Up_LG` и `Arrow_Down_LG` как временные иконки
  - Нужно заменить на правильные Like/Dislike иконки когда будут доступны
- Все токены берутся из централизованного источника
- Использует inline стили для изоляции компонента
- Поддерживает accessibility через aria-label
- Автоматически управляет цветами текста и иконок в зависимости от активного состояния

## Замена иконок

После получения правильных иконок из Figma, замените в `CounterLikes.tsx`:

```typescript
// Заменить:
<Icon name="Arrow_Up_LG" ... />  // на Like иконку
<Icon name="Arrow_Down_LG" ... />  // на Dislike иконку
```

