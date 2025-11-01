# Конфигурация Figma для DSTNT

## Доступ к Figma

### Токены доступа

#### Основной токен (для компонентов)
- **Token**: `YOUR_FIGMA_ACCESS_TOKEN` (хранится в `.env` файле, не коммитится в репозиторий)
- **Используется для**: Guidelines, компоненты
- **Новый файл Avatar**: https://www.figma.com/design/HguV00A07gFvkBDpjm7iOr/Untitled?node-id=0-1
- **File Key**: `HguV00A07gFvkBDpjm7iOr`

#### Токен для токенов дизайна
- **Token**: `YOUR_FIGMA_ACCESS_TOKEN` (хранится в `.env` файле, не коммитится в репозиторий)
- **File Key**: `N3fcmglAoURnMDKuMohx0A`
- **Используется для**: Токены дизайна (03.MKVP--Token, 04.MKVP--Fonts)

### Ссылки на проект
- **Figma файл**: https://www.figma.com/design/N3fcmglAoURnMDKuMohx0A/03.MKVP--Token

## Настроенный MCP сервер

Figma MCP сервер уже настроен в Cursor и доступен через MCP интерфейс.
Дополнительная конфигурация не требуется.

## Использование

### Извлечение токенов

```bash
# Через MCP API (автоматически)
# Токен хранится в .env файле
```

### Синхронизация с Figma

При работе с дизайн-токенами используется файл из Figma:
- **Файл**: `03.MKVP--Token`
- **Разделы**: Colors, Shadows, Typography и др.

## Безопасность

⚠️ **Важно**: 
- Файл `.env` находится в `.gitignore`
- Не коммитить токен доступа в репозиторий
- Использовать `.env.example` для шаблона

## Структура токенов в Figma

Файл содержит разделы:
- 🎨 **Colors** - цветовая палитра (Light/Dark темы)
- **Shadow** - тени
- **Typography** - типографика
- **Components** - компоненты для тестирования

## Быстрый доступ

Команды для работы с Figma:

```bash
# Проверка токена
echo $FIGMA_ACCESS_TOKEN

# Просмотр конфигурации
cat .env
```

