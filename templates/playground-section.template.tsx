/**
 * Шаблон страницы компонента для Playground
 * 
 * ВАЖНО: Этот шаблон устарел! Используй ComponentPage.tsx как референс.
 * 
 * НОВЫЙ ФОРМАТ страницы компонента:
 * 1. Заголовок (H1) + ссылка на Figma
 * 2. Описание
 * 3. Варианты
 * 4. Конструктор (без сворачивания)
 * 5. Параметры
 * 6. Показать код
 * 
 * Смотри src/playground/components/ComponentPage.tsx для актуального примера
 */

/**
 * СТАРЫЙ ФОРМАТ (для справки, НЕ использовать)
 */

{/* [ComponentName] - [Description] */}
<section style={{ marginBottom: spacing.xxxl }}>
  {/* Заголовок с Figma */}
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    gap: spacing.sm, 
    marginBottom: spacing.md 
  }}>
    <h3 style={{ 
      fontSize: typography.desktop.header.h5.fontSize, 
      fontWeight: 600, 
      color: colors.text.primary 
    }}>
      [ComponentName] - [Description]
    </h3>
    <a 
      href="[Figma-URL]" 
      target="_blank"
      rel="noopener noreferrer"
      style={{
        fontSize: typography.desktop.body.body100Short.fontSize,
        color: colors.primary.default,
        textDecoration: 'none',
        padding: `${spacing.xs} ${spacing.sm}`,
        borderRadius: spacing.xs,
        backgroundColor: colors.info.light,
      }}
    >
      View in Figma
    </a>
  </div>

  {/* Контейнер с примерами */}
  <div style={{
    padding: spacing.xl,
    backgroundColor: colors.light.cardPrimary,
    borderRadius: spacing.sm,
    border: `1px solid ${colors.border.light}`,
  }}>
    {/* Примеры компонента - заменить на реальные примеры */}
    <div style={{ display: 'flex', gap: spacing.md, flexWrap: 'wrap' }}>
      <[ComponentName] variant="primary" size="M">Primary</[ComponentName]>
      <[ComponentName] variant="secondary" size="M">Secondary</[ComponentName]>
      <[ComponentName] variant="outline" size="M">Outline</[ComponentName]>
    </div>
  </div>
</section>

/**
 * ПРИМЕРЫ ГРУППИРОВКИ:
 * 
 * По размерам:
 * <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.lg }}>
 *   {['S', 'M', 'L'].map(size => (
 *     <div key={size} style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, alignItems: 'center' }}>
 *       <ComponentName size={size} />
 *       <span style={{ fontSize: typography.desktop.caption.caption1.fontSize, color: colors.gray[700] }}>
 *         Size {size}
 *       </span>
 *     </div>
 *   ))}
 * </div>
 * 
 * По вариантам:
 * <div style={{ display: 'flex', gap: spacing.md, flexWrap: 'wrap' }}>
 *   {['primary', 'secondary', 'outline'].map(variant => (
 *     <ComponentName key={variant} variant={variant} size="M">
 *       {variant}
 *     </ComponentName>
 *   ))}
 * </div>
 * 
 * По состояниям:
 * <div style={{ display: 'flex', gap: spacing.md, flexWrap: 'wrap' }}>
 *   <ComponentName state="default">Default</ComponentName>
 *   <ComponentName state="hover">Hover</ComponentName>
 *   <ComponentName state="active">Active</ComponentName>
 *   <ComponentName state="disabled" disabled>Disabled</ComponentName>
 * </div>
 */
