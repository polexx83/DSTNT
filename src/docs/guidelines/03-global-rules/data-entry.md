# Правила ввода данных

> Глобальные правила и рекомендации для работы с компонентами ввода данных в DSTNT Design System.

**Статус**: ⚠️ Адаптировано под компонент DSTNT Input (частично)  
**Компоненты**: [Input](../../../components/Input/)  
**Figma**: [Input Component](https://www.figma.com/design/N3fcmglAoURnMDKuMohx0A/03.MKVP--Token?node-id=1474-8141)

## Когда использовать компоненты ввода

Компоненты ввода данных используются для сбора информации от пользователя через формы и интерактивные элементы.

### ✅ Используйте компоненты ввода для

- Сбора пользовательской информации
- Поиска и фильтрации данных
- Настройки параметров
- Заполнения форм (профиль, настройки, заказы)
- Взаимодействия с данными (редактирование, создание)

### ⚠️ НЕ используйте компоненты ввода для

- Отображения данных (используйте компоненты отображения)
- Навигации (используйте компоненты навигации)
- Только для чтения (используйте обычный текст)

## Категории компонентов ввода

В DSTNT Design System компоненты ввода разделены на категории:

### 1. Текстовый ввод
- **Input** - базовое поле ввода текста
- **Textarea** - многострочный ввод (пока не реализовано)
- **Search** - поле поиска (пока не реализовано)

### 2. Выбор значения
- **Select** - выпадающий список (пока не реализовано)
- **DatePicker** - выбор даты (пока не реализовано)
- **TimePicker** - выбор времени (пока не реализовано)
- **ColorPicker** - выбор цвета (пока не реализовано)

### 3. Выбор варианта
- **Radio** - выбор одного варианта (пока не реализовано)
- **Checkbox** - выбор нескольких вариантов (пока не реализовано)
- **Switch** - переключатель да/нет (пока не реализовано)

### 4. Загрузка
- **Upload** - загрузка файлов (пока не реализовано)
- **DragDrop** - перетаскивание файлов (пока не реализовано)

### 5. Вспомогательные
- **Rate** - рейтинг (пока не реализовано)
- **Slider** - числовой слайдер (пока не реализовано)

## Общие принципы для всех компонентов ввода

### 1. Связь label и input

Всегда связывайте label с input через `htmlFor` и `id`:

```tsx
<div>
  <label htmlFor="email-input">Email</label>
  <Input id="email-input" placeholder="example@email.com" />
</div>
```

### 2. Валидация в реальном времени

Показывайте ошибки валидации сразу после ввода:

```tsx
const [error, setError] = useState('');

<Input
  state={error ? 'Error' : 'Default'}
  placeholder="Email"
  onChange={(e) => {
    const isValid = validateEmail(e.target.value);
    setError(isValid ? '' : 'Неверный email');
  }}
/>
```

### 3. Обязательные поля

Помечайте обязательные поля визуально (обычно звездочкой):

```tsx
<label htmlFor="name">
  Имя <span style={{ color: 'red' }}>*</span>
</label>
<Input id="name" placeholder="Введите имя" required />
```

### 4. Подсказки и помощь

Помогайте пользователю понять, что вводить:

```tsx
<Input
  placeholder="Введите имя"
  helpText="Минимум 2 символа"
  iconLeft={<Icon.Info />}
/>
```

### 5. Состояния

Все компоненты ввода должны поддерживать стандартные состояния:
- **Default** - обычное состояние
- **Hover** - наведение
- **Active/Focus** - фокус
- **Filled** - заполнено
- **Error** - ошибка
- **Disabled** - отключен

## Компонент Input

### API компонента

```typescript
interface InputProps {
  placeholder?: string;           // Подсказка
  value?: string;                 // Текущее значение
  defaultValue?: string;          // Значение по умолчанию
  state?: InputState;            // Состояние
  iconLeft?: React.ReactNode;    // Иконка слева
  iconRight?: React.ReactNode;   // Иконка справа
  allowClear?: boolean;          // Кнопка очистки
  block?: boolean;               // Ширина 100%
  disabled?: boolean;            // Отключен
  onChange?: (event) => void;    // При изменении
  onClear?: () => void;          // При очистке
  onFocus?: (event) => void;     // При фокусе
  onBlur?: (event) => void;      // При потере фокуса
}
```

### Состояния Input

#### Default
Обычное состояние с серой рамкой.

```tsx
<Input placeholder="Введите текст" />
```

**Визуальные характеристики:**
- Цвет рамки: `colors.gray[400]`
- Фон: `colors.background.base`
- Текст: `colors.text.primary`

#### Hover
Состояние при наведении курсора.

```tsx
<Input placeholder="Введите текст" />
// Автоматически при наведении
```

**Визуальные характеристики:**
- Цвет рамки: темнее на 100 (`colors.gray[500]`)
- Переход: `0.2s ease`

#### Active (Focus)
Активное состояние с синей рамкой.

```tsx
<Input placeholder="Введите текст" />
// Автоматически при фокусе
```

**Визуальные характеристики:**
- Цвет рамки: `colors.primary[500]`
- Свечение: `shadow: 0 0 0 2px rgba(primary, 0.2)`

#### Filled
Поле с заполненным значением.

```tsx
<Input value="example@email.com" />
```

**Визуальные характеристики:**
- Текст виден и отображается
- Не отличается от Active

#### Error
Состояние ошибки с красной рамкой.

```tsx
<Input state="Error" placeholder="Email" />
```

**Визуальные характеристики:**
- Цвет рамки: `colors.error[500]`
- Сообщение об ошибке показывается ниже

#### Disable Empty
Отключенное пустое поле.

```tsx
<Input disabled placeholder="Недоступно" />
```

**Визуальные характеристики:**
- Opacity: 0.5
- cursor: not-allowed
- Не реагирует на события

#### Disable Filled
Отключенное поле с значением.

```tsx
<Input disabled value="Недоступно для редактирования" />
```

**Визуальные характеристики:**
- Как Disable Empty, но с видимым текстом

### Иконки в Input

#### Иконка слева (iconLeft)

**Используется для:**
- Указания типа вводимых данных (поиск, email, календарь)
- Визуального разделения полей

```tsx
<Input iconLeft={<Icon.Search />} placeholder="Поиск..." />
<Input iconLeft={<Icon.Email />} placeholder="Email" />
```

#### Иконка справа (iconRight)

**Используется для:**
- Дополнительных действий (показать пароль, информация)
- Статуса (валидация, ошибка)

```tsx
<Input 
  iconRight={<Icon.Info />} 
  placeholder="Номер телефона"
  helpText="Формат: +7 (XXX) XXX-XX-XX"
/>
```

#### Кнопка очистки (allowClear)

Автоматически показывается при наличии текста:

```tsx
<Input allowClear placeholder="Поиск..." />
```

**Правила:**
- Появляется только когда есть текст
- Находится справа от текста
- При клике очищает поле

### Правила использования Input

#### 1. Label всегда нужен

```tsx
// ❌ Плохо - нет label
<Input placeholder="Email" />

// ✅ Хорошо - есть label
<label htmlFor="email">Email</label>
<Input id="email" placeholder="example@email.com" />
```

#### 2. Placeholder для примера

Placeholder показывает формат или пример:

```tsx
<Input placeholder="example@email.com" />
<Input placeholder="+7 (XXX) XXX-XX-XX" />
<Input placeholder="Поиск..." />
```

#### 3. Валидация и ошибки

```tsx
const validateEmail = (email: string) => {
  return email.includes('@');
};

const [value, setValue] = useState('');
const [error, setError] = useState('');

<Input
  value={value}
  state={error ? 'Error' : undefined}
  placeholder="Email"
  onChange={(e) => {
    setValue(e.target.value);
    if (e.target.value && !validateEmail(e.target.value)) {
      setError('Неверный формат email');
    } else {
      setError('');
    }
  }}
/>
{error && <div className="error-text">{error}</div>}
```

#### 4. Типы input

Используйте правильный `type` для валидации:

```tsx
<Input type="email" placeholder="Email" />
<Input type="password" placeholder="Пароль" />
<Input type="tel" placeholder="Телефон" />
<Input type="number" placeholder="Количество" />
```

#### 5. Автозаполнение

Поддерживайте автозаполнение браузера:

```tsx
<Input
  type="email"
  autoComplete="email"
  placeholder="Email"
/>

<Input
  type="password"
  autoComplete="current-password"
  placeholder="Пароль"
/>
```

### Группировка полей ввода

#### Вертикальная компоновка

Стандартная компоновка для форм:

```tsx
<form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
  <div>
    <label htmlFor="email">Email</label>
    <Input id="email" type="email" />
  </div>
  
  <div>
    <label htmlFor="password">Пароль</label>
    <Input id="password" type="password" />
  </div>
  
  <Button type="Primary">Войти</Button>
</form>
```

#### Горизонтальная компоновка

Для компактных форм:

```tsx
<div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
  <div style={{ flex: 1 }}>
    <label htmlFor="search">Поиск</label>
    <Input id="search" placeholder="Поиск..." />
  </div>
  <Button type="Primary">Найти</Button>
</div>
```

### Примеры использования Input

#### Поиск

```tsx
<Input 
  iconLeft={<Icon.Search />}
  placeholder="Поиск по названию..."
  allowClear
/>
```

#### Email

```tsx
<label htmlFor="email">Email</label>
<Input 
  id="email"
  type="email"
  placeholder="example@email.com"
  iconLeft={<Icon.Email />}
/>
```

#### Пароль с показом

```tsx
const [showPassword, setShowPassword] = useState(false);

<Input
  type={showPassword ? 'text' : 'password'}
  placeholder="Пароль"
  iconRight={
    <Icon onClick={() => setShowPassword(!showPassword)}>
      {showPassword ? <Icon.EyeOff /> : <Icon.Eye />}
    </Icon>
  }
/>
```

#### С валидацией

```tsx
const [phone, setPhone] = useState('');
const [error, setError] = useState('');

const validatePhone = (value: string) => {
  const phoneRegex = /^\+7 \d{3} \d{3}-\d{2}-\d{2}$/;
  return phoneRegex.test(value);
};

<Input
  value={phone}
  state={error ? 'Error' : undefined}
  placeholder="+7 (XXX) XXX-XX-XX"
  iconLeft={<Icon.Phone />}
  allowClear
  onChange={(e) => {
    const value = e.target.value;
    setPhone(value);
    if (value && !validatePhone(value)) {
      setError('Неверный формат телефона');
    } else {
      setError('');
    }
  }}
/>
{error && <div className="error-message">{error}</div>}
```

#### Disabled состояния

```tsx
{/* Пустое отключенное поле */}
<Input 
  disabled 
  placeholder="Недоступно" 
/>

{/* Отключенное поле с значением */}
<Input 
  disabled 
  value="Заблокировано для редактирования" 
/>
```

## Доступность (a11y)

### Keyboard Navigation

- **Tab**: Переход к полю
- **Enter**: Отправка формы (в форме)
- **Escape**: Очистка поля (если allowClear)

### ARIA атрибуты

```tsx
<Input
  id="email-input"
  aria-label="Email address"
  aria-describedby="email-error"
  aria-invalid={!!error}
  aria-required="true"
/>
{error && (
  <div id="email-error" role="alert">
    {error}
  </div>
)}
```

### Screen Readers

Для лучшей поддержки:

```tsx
<label htmlFor="search">
  Поиск по каталогу
</label>
<Input
  id="search"
  aria-label="Введите поисковый запрос"
  placeholder="Поиск..."
/>
```

## Правила использования токенов

### Цвета

```typescript
// Default состояние
border: `1px solid ${colors.gray[400]}`
backgroundColor: colors.background.base
color: colors.text.primary

// Hover состояние
border: `1px solid ${colors.gray[500]}`

// Active/Focus состояние
border: `1px solid ${colors.primary[500]}`
boxShadow: `0 0 0 2px ${colors.primary[200]}`

// Error состояние
border: `1px solid ${colors.error[500]}`
boxShadow: `0 0 0 2px ${colors.error[100]}`

// Disabled состояние
opacity: 0.5
```

### Типографика

```typescript
fontSize: typography.desktop.body.body200Short.fontSize // 16px
lineHeight: typography.desktop.body.body200Short.lineHeight // 20px
fontWeight: typography.desktop.body.body200Short.fontWeight // 400
```

### Размеры

```typescript
height: 40px
padding: '0 12px' (базовый)
padding: '0 12px 0 40px' (с иконкой слева)
padding: '0 40px 0 12px' (с иконкой справа)
borderRadius: borders.radius.md // 8px
transition: animations.duration.normal // 0.3s
```

## Паттерны использования

### Форма входа

```tsx
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email) setErrors({...errors, email: 'Email обязателен'});
    if (!password) setErrors({...errors, password: 'Пароль обязателен'});
    
    if (email && password) {
      // Отправить форму
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">Email</label>
        <Input
          id="email"
          type="email"
          value={email}
          state={errors.email ? 'Error' : undefined}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <div className="error">{errors.email}</div>}
      </div>
      
      <div>
        <label htmlFor="password">Пароль</label>
        <Input
          id="password"
          type="password"
          value={password}
          state={errors.password ? 'Error' : undefined}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <div className="error">{errors.password}</div>}
      </div>
      
      <Button type="Primary" htmlType="submit">Войти</Button>
    </form>
  );
}
```

### Поиск с автодополнением

```tsx
function SearchInput() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (query.length > 2) {
      // Загрузить подсказки
      fetchSuggestions(query);
    }
  }, [query]);

  return (
    <div>
      <Input
        iconLeft={<Icon.Search />}
        placeholder="Поиск..."
        value={query}
        allowClear
        onChange={(e) => setQuery(e.target.value)}
      />
      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map(item => (
            <div key={item.id} onClick={() => setQuery(item.name)}>
              {item.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

## Частые ошибки

### ❌ Не делайте так

```tsx
// Нет label
<Input placeholder="Email" />

// Неправильная валидация
<Input value={value} onChange={() => {/* нет проверки */}} />

// Дублирование placeholder и label
<label>Email</label>
<Input placeholder="Email" />

// Смешение метафор
<Input iconLeft={<Icon.Money />} placeholder="Введите количество" />
```

### ✅ Делайте так

```tsx
// Есть label
<label htmlFor="email">Email</label>
<Input id="email" type="email" placeholder="example@email.com" />

// Правильная валидация
<Input
  value={value}
  onChange={(e) => validateAndUpdate(e.target.value)}
  state={isValid ? 'Default' : 'Error'}
/>

// Правильные placeholder
<label>Количество</label>
<Input placeholder="Число от 1 до 100" type="number" />

// Понятные иконки
<Input iconLeft={<Icon.Search />} placeholder="Поиск..." />
```

## Чек-лист при создании поля ввода

- [ ] Есть label с `htmlFor` и `id` на input
- [ ] Правильный `type` для валидации
- [ ] Placeholder показывает пример
- [ ] Есть валидация и обработка ошибок
- [ ] Состояние error показывается
- [ ] Disabled состояние если нужно
- [ ] Автозаполнение настроено (autoComplete)
- [ ] Доступность (keyboard navigation, aria-label)
- [ ] Тестирование (data-testid)

## Связанные компоненты

- **Button** - для отправки формы
- **Select** - выбор из списка (пока не реализован)
- **Checkbox** - выбор нескольких вариантов (пока не реализован)
- **Radio** - выбор одного варианта (пока не реализован)

## Ссылки

- [Input Component](../../../components/Input/)
- [Input README](../../../components/Input/README.md)
- [Input in Figma](https://www.figma.com/design/N3fcmglAoURnMDKuMohx0A/03.MKVP--Token?node-id=1474-8141)
- [DSTNT Colors](../../../tokens/colors.ts)
- [DSTNT Typography](../../../tokens/typography.ts)
- [DSTNT Design Values](../01-design-values.md)
- [DSTNT Principles](../02-principles.md)

---

**Авторы**: DSTNT Design Team  
**Дата последнего обновления**: 2024  
**Статус**: Актуально (адаптировано под Input компонент DSTNT)
