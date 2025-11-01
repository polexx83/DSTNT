# Шаблоны компонентов DSTNT

Эта директория содержит шаблоны для быстрого создания новых компонентов.

## Использование шаблонов

При создании нового компонента:

1. Скопируйте файлы из `templates/`
2. Переименуйте файлы и замените плейсхолдеры
3. Заполните документацию

## Плейсхолдеры

- `{ComponentName}` - PascalCase имя компонента (например: `Button`)
- `{componentName}` - camelCase имя компонента (например: `button`)
- `{component-name}` - kebab-case имя компонента (например: `button`)

## Структура компонента

```
component-name/
├── component-name.tsx          # Основной компонент
├── component-name.types.ts     # TypeScript типы
├── component-name.test.tsx     # Unit тесты
├── component-name.stories.tsx  # Storybook stories
├── component-name.md           # Документация
├── component-name.styles.css   # Стили (опционально)
└── index.ts                    # Экспорт
```

## Команды для создания компонента

```bash
# Создаем директорию
mkdir src/components/your-component

# Копируем шаблоны
cp templates/component.tsx.template src/components/your-component/your-component.tsx
cp templates/component.types.ts.template src/components/your-component/your-component.types.ts

# Заменяем плейсхолдеры (Unix)
sed -i '' 's/{ComponentName}/YourComponent/g' src/components/your-component/*.tsx
sed -i '' 's/{componentName}/yourComponent/g' src/components/your-component/*.tsx
sed -i '' 's/{component-name}/your-component/g' src/components/your-component/*.tsx
```

## Чеклист нового компонента

После создания компонента:

- [ ] Файлы созданы из шаблонов
- [ ] Плейсхолдеры заменены
- [ ] Пропсы определены
- [ ] Состояния реализованы
- [ ] Стили добавлены
- [ ] Unit тесты написаны
- [ ] Storybook stories созданы
- [ ] Документация заполнена
- [ ] Примеры добавлены в playground
- [ ] Ченджлог обновлен

