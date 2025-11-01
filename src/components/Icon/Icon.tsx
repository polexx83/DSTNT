/**
 * @fileoverview Icon - компонент для отображения иконок из SVG файлов
 * @module @dstnt/components/Icon
 */

import React, { useState, useEffect } from 'react';
import { IconProps, ICON_SIZES } from './Icon.types';
import { colors } from '../../tokens';
import { loadIconSVG } from './iconLoader';

/**
 * Icon компонент
 * 
 * @description Компонент для отображения иконок из локальных SVG файлов.
 * Поддерживает разные размеры, цвета и толщину линии (1px, 2px).
 * 
 * @example
 * ```tsx
 * // Базовая иконка
 * <Icon name="Add_Plus" size="M" />
 * 
 * // Иконка с цветом
 * <Icon name="Arrow_Up_LG" size="L" color={colors.primary.default} />
 * 
 * // Иконка 2px
 * <Icon name="Check" strokeWidth="2px" size="M" />
 * ```
 */
export const Icon: React.FC<IconProps> = ({
  name,
  strokeWidth = '1px',
  size = 'M',
  color,
  className,
  ...rest
}) => {
  const [svgContent, setSvgContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadIcon = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Определяем категорию иконки на основе имени и strokeWidth
        const category = getIconCategory(name, strokeWidth);
        if (!category) {
          throw new Error(`Unknown category for icon: ${name}`);
        }

        // Загружаем SVG через загрузчик иконок
        let svg = await loadIconSVG(name, strokeWidth, category);

        // Заменяем цвет fill на currentColor для поддержки кастомных цветов
        svg = svg.replace(/fill="#[^"]*"/g, 'fill="currentColor"');
        svg = svg.replace(/fill='[^']*'/g, "fill='currentColor'");
        svg = svg.replace(/fill="black"/g, 'fill="currentColor"');
        
        // Устанавливаем размер
        const iconSize = ICON_SIZES[size];
        svg = svg.replace(/width="[^"]*"/g, `width="${iconSize}"`);
        svg = svg.replace(/height="[^"]*"/g, `height="${iconSize}"`);

        setSvgContent(svg);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load icon';
        console.error(`Failed to load icon ${name}:`, errorMessage);
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    loadIcon();
  }, [name, strokeWidth, size]);

  // Обработка ошибок
  if (error) {
    console.warn(`Icon "${name}" failed to load: ${error}`);
    return (
      <div
        style={{
          width: ICON_SIZES[size],
          height: ICON_SIZES[size],
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.gray[100],
          borderRadius: '4px',
          color: colors.text.secondary,
          fontSize: '10px',
        }}
        className={className}
        title={`Icon "${name}" not found`}
        {...rest}
      >
        ?
      </div>
    );
  }

  // Обработка загрузки
  if (isLoading || !svgContent) {
    return (
      <div
        style={{
          width: ICON_SIZES[size],
          height: ICON_SIZES[size],
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        className={className}
        {...rest}
      />
    );
  }

  // Рендер SVG
  // Получаем стили из rest (если переданы через style prop)
  const restStyle = rest.style || {};
  
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: color || restStyle.color || 'currentColor', // Используем currentColor для наследования цвета от родителя
        width: ICON_SIZES[size],
        height: ICON_SIZES[size],
        lineHeight: 0,
        ...restStyle, // Позволяем переопределить стили через style prop
      }}
      className={className}
      dangerouslySetInnerHTML={{ __html: svgContent }}
      {...rest}
    />
  );
};

Icon.displayName = 'Icon';

/**
 * Определяет категорию иконки на основе имени
 * Использует более точный подход с проверкой по всем категориям
 */
function getIconCategory(name: string, _strokeWidth: '1px' | '2px'): string | null {
  // Параметр strokeWidth может быть использован в будущем для более точной категоризации

  // Сначала пробуем точные совпадения по префиксам
  const prefixMap: Record<string, string> = {
    // Arrow
    'Arrow': 'Arrow',
    'Caret': 'Arrow',
    'Chevron': 'Arrow',
    'Expand': 'Arrow',
    'Shrink': 'Arrow',
    'Unfold': 'Arrow',
    'Arrows': 'Arrow',
    
    // Edit
    'Add': 'Edit',
    'Remove': 'Edit',
    'Delete': 'Edit',
    'Edit': 'Edit',
    'Copy': 'Edit',
    'Crop': 'Edit',
    'Bold': 'Edit',
    'Italic': 'Edit',
    'Underline': 'Edit',
    'Strikethrough': 'Edit',
    'Heading': 'Edit',
    'Text': 'Edit',
    'Font': 'Edit',
    'List': 'Edit',
    'Table': 'Edit',
    'Columns': 'Edit',
    'Rows': 'Edit',
    'Layer': 'Edit',
    'Layers': 'Edit',
    'Move': 'Edit',
    'Select': 'Edit',
    'Show': 'Edit',
    'Hide': 'Edit',
    'Path': 'Edit',
    'Ruler': 'Edit',
    'Paragraph': 'Edit',
    'Quotes': 'Edit',
    'Mention': 'Edit',
    'Paperclip': 'Edit',
    'Sort': 'Edit',
    'Redo': 'Edit',
    'Undo': 'Edit',
    'Close': 'Edit',
    'Combine': 'Edit',
    'Swatches': 'Edit',
    'Pin': 'Edit',
    'Points': 'Edit',
    'Share': 'Edit',
    'Grid_windows': 'Edit',
    'Line': 'Edit',
    'Corner': 'Edit',
    'Dash': 'Edit',
    'Cap': 'Edit',
    'Join': 'Edit',
    'Double': 'Edit',
    'Single': 'Edit',
    'Distribute': 'Edit',
    'objects': 'Edit',
    
    // Interface
    'Command': 'Interface',
    'Settings': 'Interface',
    'Shopping': 'Interface',
    'Check': 'Interface',
    'Checkbox': 'Interface',
    'Radio': 'Interface',
    'Filter': 'Interface',
    'Search': 'Interface',
    'Magnifying': 'Interface',
    'Book': 'Interface',
    'Bookmark': 'Interface',
    'Chart': 'Interface',
    'Circle': 'Interface',
    'Credit': 'Interface',
    'Door': 'Interface',
    'Dot': 'Interface',
    'Download': 'Interface',
    'Drag': 'Interface',
    'Dummy': 'Interface',
    'Exit': 'Interface',
    'External': 'Interface',
    'Gift': 'Interface',
    'Graduation': 'Interface',
    'Handbag': 'Interface',
    'Heart': 'Interface',
    'Instance': 'Interface',
    'Label': 'Interface',
    'Line_': 'Interface',
    'Link': 'Interface',
    'Loading': 'Interface',
    'Lock': 'Interface',
    'Log': 'Interface',
    'NFC': 'Interface',
    'NPS': 'Interface',
    'Option': 'Interface',
    'Pin_Full': 'Interface',
    'Slider': 'Interface',
    'Suitcase': 'Interface',
    'Swicht': 'Interface',
    'Tag': 'Interface',
    'Ticket': 'Interface',
    'Trash': 'Interface',
    'Trending': 'Interface',
    'Unpin': 'Interface',
    'Upload': 'Interface',
    'Main': 'Interface',
    
    // Live
    'Puzzle': 'Live',
    'Basketball': 'Live',
    'Bulb': 'Live',
    'Cake': 'Live',
    'Coffe': 'Live',
    'Coffee': 'Live',
    'Coins': 'Live',
    'Cook': 'Live',
    'Cookie': 'Live',
    'Cup': 'Live',
    'Cupcake': 'Live',
    'Diamond': 'Live',
    'First': 'Live',
    'Football': 'Live',
    'Holiday': 'Live',
    'Hourglass': 'Live',
    'Leaf': 'Live',
    'Medal': 'Live',
    'Moon': 'Live',
    'Planet': 'Live',
    'Rainbow': 'Live',
    'Religion': 'Live',
    'Smile': 'Live',
    'Sun': 'Live',
    'Wallet': 'Live',
    'Water': 'Live',
    'Сleaning': 'Live',
    'Сulture': 'Live',
    
    // User
    'User': 'User',
    'Users': 'User',
    'Family': 'User',
    'Hierarchy': 'User',
    'SearchUser': 'User',
    'Structure': 'User',
    'UserCircle': 'User',
    
    // Warning
    'Shield': 'Warning',
    'Warning': 'Warning',
    'Error': 'Warning',
    'Info': 'Warning',
    'Circle_': 'Warning',
    'Octagon': 'Warning',
    'Question': 'Warning',
    'Square': 'Warning',
    'Triangle': 'Warning',
    'Wavy': 'Warning',
    
    // Calendar
    'Calendar': 'Calendar',
    'Clock': 'Calendar',
    'Timer': 'Calendar',
    'Alarm': 'Calendar',
    
    // Communication
    'Bell': 'Communication',
    'Chat': 'Communication',
    'Mail': 'Communication',
    'phone': 'Communication',
    'Paper': 'Communication',
    'Share_Android': 'Communication',
    'Share_iOS': 'Communication',
    
    // File
    'File': 'File',
    'Folder': 'File',
    'Files': 'File',
    'Folders': 'File',
    'Document': 'File',
    'Doc': 'File',
    'CSV': 'File',
    'Download_Package': 'File',
    'Note': 'File',
    'Notebook': 'File',
    
    // Media
    'Play': 'Media',
    'Pause': 'Media',
    'Camera': 'Media',
    'Image': 'Media',
    'Video': 'Media',
    'Airplay': 'Media',
    'Chromecast': 'Media',
    'DisLike': 'Media',
    'Dislike': 'Media',
    'Like': 'Media',
    'Forward': 'Media',
    'Headphones': 'Media',
    'MicroPhone': 'Media',
    'Rewind': 'Media',
    'Shuffle': 'Media',
    'Skip': 'Media',
    'Stop': 'Media',
    
    // Menu
    'Menu': 'Menu',
    'Hamburger': 'Menu',
    'Close_LG': 'Menu',
    'Close_MD': 'Menu',
    'Close_SM': 'Menu',
    'More': 'Menu',
    
    // Navigation
    'House': 'Navigation',
    'Building': 'Navigation',
    'Map': 'Navigation',
    'Compass': 'Navigation',
    'Globe': 'Navigation',
    'Flag': 'Navigation',
    'Bus': 'Navigation',
    'Car': 'Navigation',
    'Pass': 'Navigation',
    
    // System
    'Desktop': 'System',
    'Laptop': 'System',
    'Mobile': 'System',
    'Tablet': 'System',
    'Monitor': 'System',
    'Archive': 'System',
    'Cloud': 'System',
    'Settings_Future': 'System',
    'Bar': 'System',
    'Code': 'System',
    'Cylinder': 'System',
    'Data': 'System',
    'Devices': 'System',
    'Keyboard': 'System',
    'Mouse': 'System',
    'Moving': 'System',
    'Printer': 'System',
    'Qr': 'System',
    'Save': 'System',
    'Tags': 'System',
    'Terminal': 'System',
    'Wifi': 'System',
    'Window': 'System',
    
    // Toolbar
    'Bend': 'Toolbar',
    'BringFront': 'Toolbar',
    'Exclude': 'Toolbar',
    'Hand': 'Toolbar',
    'Intersect': 'Toolbar',
    'LineTool': 'Toolbar',
    'MoveBackward': 'Toolbar',
    'MoveForward': 'Toolbar',
    'Paintroller': 'Toolbar',
    'PathTool': 'Toolbar',
    'Pointer': 'Toolbar',
    'SendBack': 'Toolbar',
    'Substract': 'Toolbar',
    'Union': 'Toolbar',
  };

  // Проверяем префиксы в порядке длины (более длинные первыми)
  const sortedPrefixes = Object.keys(prefixMap).sort((a, b) => b.length - a.length);
  for (const prefix of sortedPrefixes) {
    if (name.startsWith(prefix)) {
      return prefixMap[prefix];
    }
  }

  // Если не найдено, пробуем по первой части имени
  const firstPart = name.split('_')[0];
  if (prefixMap[firstPart]) {
    return prefixMap[firstPart];
  }

  // Последняя попытка - проверяем все категории в порядке приоритета
  const fallbackMap: Record<string, string> = {
    'Arrow': 'Arrow',
    'Add': 'Edit',
    'Edit': 'Edit',
    'User': 'User',
    'Shield': 'Warning',
    'Calendar': 'Calendar',
    'Bell': 'Communication',
    'File': 'File',
    'Play': 'Media',
    'Menu': 'Menu',
    'House': 'Navigation',
    'Desktop': 'System',
  };

  return fallbackMap[firstPart] || null;
}

export default Icon;

