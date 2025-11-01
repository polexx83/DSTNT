# Card

Компонент карточки для отображения контента с изображением, заголовком, текстом и социальными кнопками. Поддерживает классические типы: news, video, big-picture и компактные размеры: S, M, L, XL, Profile, Mini_Avatar.

## Когда использовать

- Отображение новостей, статей, блогов
- Видео контент с кнопкой Play
- Изображения с наложенным текстом (Big Picture)
- Любые карточки с интерактивными действиями (лайки, комментарии, просмотры)

## API

### CardProps

| Property | Description | Type | Default | Required |
|----------|-------------|------|---------|----------|
| `image` | URL изображения для карточки | `string` | - | No |
| `title` | Основной заголовок карточки | `string` | - | Yes |
| `text` | Описание/текст карточки (для news и video) | `string` | - | No |
| `date` | Дата публикации | `string` | - | No |
| `mediaType` | Тип медиа-контента | `'news' \| 'video' \| 'big-picture'` | `'news'` | No |
| `size` | Размер карточки (для компактных вариантов) | `'S' \| 'M' \| 'L' \| 'XL' \| 'Profile' \| 'Mini_Avatar'` | - | No |
| `additionalInfo` | Дополнительная информация (для size XL) | `string[]` | - | No |
| `onClick` | Обработчик клика на карточку | `() => void` | - | No |
| `likeButtons` | Кнопки действий (Like компонент) для футера | `LikeButtonProps[]` | - | No |
| `className` | Дополнительный CSS класс | `string` | - | No |
| `interactive` | Состояние карточки (для интерактивности) | `boolean` | `true` | No |

## Примеры

### News карточка

```tsx
<Card 
  image="/path/to/image.jpg"
  title="Заголовок новости"
  text="Описание новости"
  date="06.06"
  mediaType="news"
  likeButtons={[
    { icon: 'heart', count: 8, onClick: () => {} },
    { icon: 'comment', count: 8, onClick: () => {} }
  ]}
/>
```

### Video карточка

```tsx
<Card 
  image="/path/to/video.jpg"
  title="Видео заголовок"
  text="Описание видео"
  date="06.06"
  mediaType="video"
  likeButtons={[{ icon: 'heart', count: 8 }]}
/>
```

### Big Picture карточка

```tsx
<Card 
  image="/path/to/image.jpg"
  title="Большое изображение"
  mediaType="big-picture"
/>
```

### Компактные карточки (Compact Cards)

#### Size S - Иконка + текст + тег

```tsx
<Card 
  size="S"
  title="Название"
  text="Тег"
  image="/path/to/icon.svg"
  onClick={() => {}}
/>
```

#### Size M - Изображение + текст

```tsx
<Card 
  size="M"
  title="Название карточки"
  image="/path/to/image.jpg"
  onClick={() => {}}
/>
```

#### Size L - Квадратная с изображением и тегом

```tsx
<Card 
  size="L"
  title="Карточка"
  text="Категория"
  image="/path/to/image.jpg"
  onClick={() => {}}
/>
```

#### Size XL - Большая с бейджем и дополнительной информацией

```tsx
<Card 
  size="XL"
  title="Основной заголовок"
  text="Экология"
  additionalInfo={["Омская область", "3 050 300 ₽"]}
  onClick={() => {}}
/>
```

#### Mini Avatar - Аватар + текст

```tsx
<Card 
  size="Mini_Avatar"
  title="Имя пользователя"
  image="/path/to/avatar.jpg"
  onClick={() => {}}
/>
```

## Design Tokens

### Цвета
- **Background**: `colors.light.cardPrimary` (#f6f6f6)
- **Text Primary**: `colors.text.primary` (#161617)
- **Text Secondary**: `colors.text.secondary` (#8d939d)
- **Text Tertiary**: `colors.text.tertiary` (#7f7f7f)
- **Border**: `colors.border.light` (#dde3ea)
- **Primary**: `colors.primary.default` (#0062ff)

### Размеры
- **Border Radius**: `spacing.md` (16px)
- **Padding**: `spacing.md` (16px)
- **Image Height (news/video)**: 200px
- **Image Height (big-picture)**: 366px
- **Image Border Radius**: 8px

### Шрифты
- **Title**: 16px, fontWeight 600, lineHeight 24px
- **Text**: 14px, fontWeight 400, lineHeight 20px
- **Date**: 12px, fontWeight 400, lineHeight 18px

### Эффекты
- **Shadow (hover)**: `shadows.medium`
- **Border (click)**: `2px solid ${colors.primary.default}`
- **Transition**: `all 0.2s ease`

## Semantic DOM

- **Container**: основная обертка карточки (border-radius, background)
- **Image**: контейнер изображения с возможным Play overlay
- **Play Overlay**: кнопка Play для видео (абсолютное позиционирование)
- **Content**: контейнер текстового контента (title, text, date, buttons)
- **Title**: заголовок карточки
- **Text**: описание/текст карточки
- **Footer**: контейнер с датой и социальными кнопками
- **Date**: дата публикации
- **Like Buttons**: социальная панель (лайки, комментарии, просмотры)

## Figma

- [View News/Video/Big Picture Cards](https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=1-18069&t=ivM6Puywg99O5lTv-4)
- [View Compact Cards (Text_And_Image)](https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=1-20232&t=ivM6Puywg99O5lTv-4)

## Related Components

- **Like** - компонент социальных кнопок
- **Button** - для дополнительных действий в карточке
- **Tag** - для дополнительной информации в карточке
- **Avatar** - для аватаров в карточках
