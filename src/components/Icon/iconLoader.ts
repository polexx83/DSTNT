/**
 * @fileoverview Загрузчик иконок
 * @module @dstnt/components/Icon
 */

/**
 * Используем import.meta.glob для предварительной загрузки всех SVG файлов
 * Это более надежный способ работы с динамическими импортами в Vite
 */
const iconModules = import.meta.glob(
  './icons/**/*.svg',
  { as: 'raw', eager: false }
);

/**
 * Получает ключ модуля для иконки
 */
function getIconModuleKey(
  name: string,
  strokeWidth: '1px' | '2px',
  category: string
): string {
  return `./icons/${strokeWidth}/${category}/${name}.svg`;
}

/**
 * Получает путь к SVG файлу иконки
 */
export function getIconPath(
  name: string,
  strokeWidth: '1px' | '2px',
  category: string
): string {
  return getIconModuleKey(name, strokeWidth, category);
}

/**
 * Загружает SVG содержимое иконки
 */
export async function loadIconSVG(
  name: string,
  strokeWidth: '1px' | '2px',
  category: string
): Promise<string> {
  const moduleKey = getIconModuleKey(name, strokeWidth, category);
  
  try {
    // Проверяем, существует ли модуль в glob
    if (iconModules[moduleKey]) {
      const module = await iconModules[moduleKey]();
      if (typeof module === 'string') {
        return module;
      }
      if (module && typeof module === 'object' && 'default' in module) {
        const defaultValue = (module as { default?: unknown }).default;
        return typeof defaultValue === 'string'
          ? defaultValue
          : String(defaultValue || '');
      }
      throw new Error(`Invalid icon module format for: ${name}`);
    }
    
    // Если модуль не найден в glob, пробуем альтернативные варианты
    // Например, иконка может быть в другой категории или иметь другой strokeWidth
    const alternatives = [
      `./icons/${strokeWidth}/${category}/${name}.svg`,
      `./icons/1px/${category}/${name}.svg`,
      `./icons/2px/${category}/${name}.svg`,
    ];
    
    for (const altKey of alternatives) {
      if (iconModules[altKey]) {
        const module = await iconModules[altKey]();
        if (typeof module === 'string') {
          return module;
        }
        if (module && typeof module === 'object' && 'default' in module) {
          const defaultValue = (module as { default?: unknown }).default;
          return typeof defaultValue === 'string'
            ? defaultValue
            : String(defaultValue || '');
        }
      }
    }
    
    throw new Error(`Icon not found: ${name} (${strokeWidth}, ${category})`);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to load icon';
    console.error(`Failed to load icon ${name}:`, errorMessage);
    throw error;
  }
}

