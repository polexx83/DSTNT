# Правила использования кнопок

> Глобальные правила и рекомендации для работы с кнопками в DSTNT Design System.

**Статус**: ✅ Адаптировано под компонент DSTNT Button  
**Компоненты**: [Button](../../../components/Button/)  
**Figma**: [Button Component](https://www.figma.com/ advertising/N3fcmglAoURnMDKuMohx0A/03.MKVP--Token?node-id=1449-8371)

## Когда использовать кнопки

Кнопки используются для триггеринга действий. В DSTNT кнопки - основной способ взаимодействия пользователя с интерфейсом.

### ✅ Используйте кнопки для

- Отправки форм
- Подтверждения действий
- Навигации между defined steps
- Инициации действий (сохранить, удалить, создать)
- Вызова модальных окон
- Активации функций

### ⚠️ НЕ используйте кнопки для

- Навигации к другим страницам (используйте ссылки)
- Вторичных действий в списках/таблицах (используйте иконки и меню)
- Декоративных элементов

## API компонента Button

### Основные пропсы

```typescript
interface ButtonProps {
  children: React.ReactNode;           // Текст или контент кнопки
  size?: 'S' | 'M' | 'L';             // Размер (по умолчанию 'M')
  type?: 'Primary' | 'Secondary' | 'Ghost' | 'Text';  // Тип (по умолчанию 'Primary')
  state?: 'Default' | 'Hover' | 'Pressed' | 'Disable';  // Состояние
  iconLeft?: React.ReactNode;          // Иконка слева
  iconRight?: React.ReactNode;         // Иконка справа
  loading?: boolean;                   // Состояние загрузки
  block?: boolean;                     // Ширина 100%
  htmlType?: 'button' | 'submit' | 'reset';
  disabled?: boolean;                  // Отключена
  onClick?: (event: MouseEvent) => void;
}
```

## Размеры кнопок

### Small (S)

**Используется когда:**
- Ограниченное пространство
- Вторичные действия
- Плотные интерфейсы (таблицы, списки)
- Мобильные устройства

**Спецификация:**
- Высота: `32px`
- Шрифт: `14px` (Roboto Medium)
- Padding: `0 16px` (без иконок), `0 12px` (с иконками)

**Пример:**
```tsx
<Button size="S" type="Secondary">Отмена</Button>
```

### Medium (M) - По умолчанию

**Используется когда:**
- Основные действия на странице
- Формы
- Модальные окна

**Спецификация:**
- Высота: `40px`
- Шрифт: `16px` (Roboto Medium)
- Padding: `0 24px` (без иконок), `0 16px` (с иконками)

**Пример:**
```tsx
<Button size="M" type="Primary">Сохранить</Button>
```

### Large (L)

**Используется когда:**
- Главное действие на странице
- Hero секции
- Landing pages
- Нужно привлечь внимание

**Спецификация:**
- Высота: `48px`
- Шрифт: `18px` (Roboto Medium)
- Padding: `0 32px` (без иконок), `0 20px` (с иконками)

**Пример:**
```tsx
<Button size="L" type="Primary">Начать работу</Button>
```

## Типы кнопок

### Primary (Основная)

**Визуальные характеристики:**
- Синий фон `colors.primary[500]`
- Белый текст
- Самый заметный вариант

**Когда использовать:**
- Главное действие на странице/в секции
- Подтверждающие действия (сохранить, создать, отправить)
- Call-to-action

**Ограничения:**
- ✅ **Максимум одна** Primary кнопка на экране/секции
- ✅ Размер обычно M или L

**Пример:**
```tsx
<Button type="Primary" size="L">Сохранить изменения</Button>
```

### Secondary (Вторичная)

**Визуальные характеристики:**
- Белый/светлый фон
- Синяя рамка `colors.primary[500]`
- Синий текст

**Когда использовать:**
- Альтернативные действия (отмена, возврат)
- Дополнительные опции
- Группы действий

**Пример:**
```tsx
<Button type="Secondary">Отмена</Button>
```

### Ghost (Прозрачная)

**Визуальные характеристики:**
- Прозрачный фон
- Цветной текст `colors.primary[500]`
- Видимая при hover

**Когда использовать:**
- Третичные действия
- В списках и таблицах
- Действия, которые не должны привлекать много внимания

**Пример:**
```tsx
<Button type="Ghost" size="S">Редактировать</Button>
```

### Text (Текстовая)

**Визуальные характеристики:**
- Без фона и рамки
- Цветной текст `colors.primary[500]`
- Минималистичный вид

**Когда использовать:**
- Ссылочные действия
- Подписи к формам
- Реже используемые опции

**Пример:**
```tsx
<Button type="Text" size="S">Забыли пароль?</Button>
```

## Состояния кнопок

### Default
Обычное состояние кнопки. Всегда видима и готова к взаимодействию.

```tsx
<Button>Кнопка</Button>
```

### Hover
Состояние при наведении курсора. Показывает интерактивность.

**Особенности:**
- Плавный переход (0.2s ease)
- Изменение цвета/прозрачности
- Указатель курсора (cursor: pointer)

### Pressed (Active)
Состояние при нажатии/удержании.

**Особенности:**
- Более темный оттенок цвета
- Может немного уменьшиться import (scale)
- Мгновенная визуальная обратная связь

### Disable
Отключенное состояние кнопки.

**Применяется когда:**
- `disabled={true}`
- `loading={true}`
- Условие не выполнено (валидация формы)

**Визуальные характеристики:**
- Opacity: 0.5
- cursor: not-allowed
- Не реагирует на события

```tsx
<Button disabled>Недоступно</Button>
<Button loading>Загрузка...</Button>
```

### Loading
Специальное состояние для асинхронных операций.

**Особенности:**
- Показывает spinner вместо иконок
- Автоматически делает кнопку disabled
- Предотвращает повторные клики

```tsx
<Button loading={isLoading}>Сохранить</Button>
```

## Иконки в кнопках

### Иконка слева (iconLeft)

**Используется для:**
- Действий (добавить, сохранить, загрузить)
- Уточнения действия (поиск, фильтр)

**Пример:**
```tsx
<Button iconLeft={<Icon.Save />}>Сохранить</Button>
```

### Иконка справа (iconRight)

**Используется для:**
- Навигации (далее, продолжить)
- Раскрытия (показать больше, открыть)

**Пример:**
```tsx
<Button iconRight={<Icon.ArrowRight />}>Далее</Button>
```

### Правила размещения иконок

1. **Размер иконки** должен соответствовать размеру кнопки:
   - S: 16px
   - M: 20px
   - L: 24px

2. **Отступ от текста**: 8px

3. **Не дублируйте смысл** - если иконка ясно передает действие, текст необязателен

4. **Консистентность** - используйте одинаковые иконки для одинаковых действий

## Группировка кнопок

### Горизонтальное размещение

**Правило**: Главное действие справа, отмены - слева.

```tsx
<div style={{ display: 'flex', gap: '12px' }}>
  <Button type="Secondary">Отмена</Button>
  <Button type="Primary">Сохранить</Button>
</div>
```

**Отступ между кнопками**: 12px

### Вертикальное размещение

Для мобильных устройств или узких контейнеров:

```tsx
<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <Button type="Primary" block>Основное действие</Button>
  <Button type="Secondary" block>Вторичное действие</Button>
</div>
```

### Множественные действия

Если действий больше двух, используйте кнопку-меню:

```tsx
<Dropdown.Button>
  <Button>Действие 1</Button>
  <Dropdown.Menu>
    <MenuItem>Действие 2</MenuItem>
    <MenuItem>Действие 3</MenuItem>
  </Dropdown.Menu>
</Dropdown.Button>
```

## Кнопка на всю ширину (block)

**Когда использовать:**
- Мобильные версии
- Футеры форм
- Модальные окна
- Важные call-to-action

```tsx
<Button type="Primary" block>Начать</Button>
```

## Текст на кнопках

### Правила написания

1. **Краткость**: 1-3 слова максимум
2. **Действие**: Глагол в повелительном наклонении
3. **Ясность**: Понятно, что произойдет после клика

### ✅ Хорошие примеры

- "Сохранить"
- "Отправить заявку"
- "Начать работу"
- "Создать проект"

### ❌ Плохие примеры

- "Нажмите здесь"
- "Кнопка отправки формы"
- "OK"
- "..."

### Иконки vs Текст

Используйте текст когда:
- Действие не очевидно из иконки
- Это важное действие
- Есть место

Используйте только иконку когда:
- Действие очевидно (поиск, закрыть)
- Ограничено пространство
- Вторичное действие

## Дополнительные варианты

### Кнопки в формах

Используйте правильный `htmlType`:

```tsx
<form onSubmit={handleSubmit}>
  <Input name="email" />
  <Input name="password" type="password" />
  <Button htmlType="submit" type="Primary">Войти</Button>
</form>
```

### Кнопки с подтверждением

Для деструктивных действий показывайте подтверждение:

```tsx
const handleDelete = () => {
  Modal.confirm({
    title: 'Удалить проект?',
    content: 'Это действие нельзя отменить.',
    onOk: () => deleteProject(),
  });
};

<Button type="Secondary" onClick={handleDelete}>Удалить</Button>
```

### Кнопки с уведомлениями

Показывайте результат действия:

```tsx
const handleSave = async () => {
  try {
    await saveData();
    message.success('Сохранено!');
  } catch (error) {
    message.error('Ошибка сохранения');
  }
};

<Button type="Primary" loading={loading} onClick={handleSave}>
  Сохранить
</Button>
```

## Доступность (a11y)

### Keyboard Navigation

- **Tab**: Переход к кнопке
- **Enter / Space**: Активация
- **Focus visible**: Видимый индикатор фокуса

### ARIA атрибуты

Компонент Button автоматически добавляет необходимые атрибуты:
- `role="button"` (или используется native `<button>`)
- `aria-disabled` для disabled состояния
- `aria-busy` для loading состояния

### Screen Readers

Для кнопок с только иконкой добавляйте текст:

```tsx
<Button iconLeft={<Icon.Close />} aria-label="Закрыть">
  <span className="sr-only">Закрыть</span>
</Button>
```

## Правила использования токенов

### Цвета

```typescript
// Primary кнопка
backgroundColor: colors.primary[500]
color: colors.text.white

// Secondary кнопка
backgroundColor: colors.background.base
border: `1px solid ${colors.primary[500]}`
color: colors.primary[500]

// Hover состояния
backgroundColor: colors.primary[600] // темнее на 100
```

### Типографика

```typescript
// Размер S
fontSize: typography.desktop.button.buttonS.fontSize // 14px
fontWeight: typography.desktop.button.buttonS.fontWeight // 500

// Размер M
fontSize: typography.desktop.button.buttonM.fontSize // 16px
fontWeight: typography.desktop.button.buttonM.fontWeight // 500

// Размер L
fontSize: typography.desktop.button.buttonL.fontSize // 18px
fontWeight: typography.desktop.button.buttonL.fontWeight // 500
```

### Отступы и размеры

```typescript
borderRadius: borders.radius.md // 8px
transition: animations.duration.normal // 0.3s
gap: spacing.sm // 8px для расстояния между иконкой и текстом
```

## Производительность

### Оптимизация рендеринга

```tsx
// ✅ Используйте React.memo для часто перерисовываемых кнопок
const MemoizedButton = React.memo(Button);

// ✅ Callback с useCallback
const handleClick = useCallback(() => {
  // ...
}, [dependency]);
```

## Связанные компоненты

- **Button Group**: Группа связанных кнопок
- **Dropdown Button**: Кнопка с выпадающим меню
- **Split Button**: Кнопка с разделенным действием
- **Icon Button**: Только иконка (для toolbar)

## Частые ошибки

### ❌ Не делайте так

```tsx
// Losst_ one действие на странице
<Button type="Primary">Сохранить</Button>
<Button type="Primary">Удалить</Button> // ❌ Вторая Primary кнопка!

// Неясное действие
<Button>Нажмите</Button> // ❌ Что произойдет?

// Too much text
<Button>Если вы хотите сохранить свои изменения, нажмите сюда</Button> // ❌

// Wrong order
<Button type="Primary">Да</Button>
<Button type="Secondary">Нет</Button> // ❌ Primary слева
```

### ✅ Делайте так

```tsx
// One primary
<Button type="Secondary">Удалить</Button>
<Button type="Primary">Сохранить</Button>

// Clear action
<Button type="Primary">Сохранить изменения</Button>

// Concise text
<Button type="Primary">Сохранить</Button>

// Correct order
<Button type="Secondary">Нет</Button>
<Button type="Primary">Да</Button>
```

## Чек-лист при создании кнопки

- [ ] Правильный тип (Primary для главного действия)
- [ ] Только одна Primary кнопка на экране/секции
- [ ] Понятный текст (глагол в повелительном наклонении)
- [ ] Правильный размер (M по умолчанию, L для CTA)
- [ ] Иконки размещены корректно
- [ ] Loading состояние для асинхронных операций
- [ ] Правильный htmlType для форм
- [ ] Доступность (keyboard navigation, aria-label)
- [ ] Идентификации (data-testid для тестов)

## Ссылки

- [Button Component](../../../components/Button/)
- [Button README](../../../components/Button/README.md)
- [Button in Figma](https://www.figma.com/design/N3fcmglAoURnMDKuMohx0A/03.MKVP--Token?node-id=1449-8371)
- [DSTNT Colors](../../../tokens/colors.ts)
- [DSTNT Typography](../../../tokens/typography.ts)
- [DSTNT Design Values](../01-design-values.md)
- [DSTNT Principles](../02-principles.md)

---

**Авторы**: DSTNT Design Team  
**Дата последнего обновления**: 2024  
**Статус**: Актуально (адаптировано под Button компонент DSTNT)
