/**
 * @fileoverview Icon - типы компонента
 * @module @dstnt/components/Icon
 */

/**
 * Толщина линии иконки
 */
export type IconStrokeWidth = '1px' | '2px';

/**
 * Размер иконки
 */
export type IconSize = 'S' | 'M' | 'L' | 'XL';

/**
 * Категория иконки
 */
export type IconCategory =
  | 'Arrow'
  | 'Edit'
  | 'Interface'
  | 'Live'
  | 'User'
  | 'Warning'
  | 'Calendar'
  | 'Communication'
  | 'File'
  | 'Media'
  | 'Menu'
  | 'Navigation'
  | 'System'
  | 'Toolbar';

/**
 * Все доступные имена иконок (автогенерируется из файлов)
 * 
 * Для добавления новых иконок:
 * 1. Добавьте SVG файл в соответствующую папку (icons/{strokeWidth}/{category}/)
 * 2. Имя файла (без расширения) будет доступно как значение типа IconName
 */
export type IconName =
  // Arrow
  | 'Arrow_Circle_Down'
  | 'Arrow_Circle_Down_Left'
  | 'Arrow_Circle_Down_Right'
  | 'Arrow_Circle_Left'
  | 'Arrow_Circle_Right'
  | 'Arrow_Circle_Up'
  | 'Arrow_Circle_Up_Left'
  | 'Arrow_Circle_Up_Right'
  | 'Arrow_Down_LG'
  | 'Arrow_Down_Left_LG'
  | 'Arrow_Down_Left_MD'
  | 'Arrow_Down_Left_SM'
  | 'Arrow_Down_MD'
  | 'Arrow_Down_Right_LG'
  | 'Arrow_Down_Right_MD'
  | 'Arrow_Down_Right_SM'
  | 'Arrow_Down_SM'
  | 'Arrow_Down_Up'
  | 'Arrow_Left_LG'
  | 'Arrow_Left_MD'
  | 'Arrow_Left_Right'
  | 'Arrow_Left_SM'
  | 'Arrow_Reload_02'
  | 'Arrow_Right_LG'
  | 'Arrow_Right_MD'
  | 'Arrow_Right_SM'
  | 'Arrow_Sub_Down_Left'
  | 'Arrow_Sub_Down_Right'
  | 'Arrow_Sub_Left_Down'
  | 'Arrow_Sub_Left_Up'
  | 'Arrow_Sub_Right_Down'
  | 'Arrow_Sub_Right_Up'
  | 'Arrow_Sub_Up_Left'
  | 'Arrow_Sub_Up_Right'
  | 'Arrow_Undo_Down_Left'
  | 'Arrow_Undo_Down_Right'
  | 'Arrow_Undo_Up_Left'
  | 'Arrow_Undo_Up_Right'
  | 'Arrow_Up_LG'
  | 'Arrow_Up_Left_LG'
  | 'Arrow_Up_Left_MD'
  | 'Arrow_Up_Left_SM'
  | 'Arrow_Up_MD'
  | 'Arrow_Up_Right_LG'
  | 'Arrow_Up_Right_MD'
  | 'Arrow_Up_Right_SM'
  | 'Arrow_Up_SM'
  | 'Arrows_Reload_01'
  | 'Caret_Circle_Down'
  | 'Caret_Circle_Left'
  | 'Caret_Circle_Right'
  | 'Caret_Circle_Up'
  | 'Caret_Down_MD'
  | 'Caret_Down_SM'
  | 'Caret_Left_SM'
  | 'Caret_Right_SM'
  | 'Caret_Up_MD'
  | 'Caret_Up_SM'
  | 'Chevron_Down'
  | 'Chevron_Down_Duo'
  | 'Chevron_Left'
  | 'Chevron_Left_Duo'
  | 'Chevron_Left_MD'
  | 'Chevron_Right'
  | 'Chevron_Right_Duo'
  | 'Chevron_Right_MD'
  | 'Chevron_Up'
  | 'Chevron_Up_Duo'
  | 'Expand'
  | 'Shrink'
  | 'Unfold_Less'
  | 'Unfold_More'
  // Edit
  | 'Add_Column'
  | 'Add_Minus_Square'
  | 'Add_Plus'
  | 'Add_Plus_Circle'
  | 'Add_Plus_Square'
  | 'Add_Row'
  | 'Add_To_Queue'
  | 'Bold'
  | 'Close_Circle'
  | 'Close_Square'
  | 'Columns'
  | 'Combine_Cells'
  | 'Copy'
  | 'Crop'
  | 'Delete_Column'
  | 'Delete_Row'
  | 'Double_Quotes_L'
  | 'Double_Quotes_R'
  | 'Edit_Pencil_01'
  | 'Edit_Pencil_02'
  | 'Edit_Pencil_Line_01'
  | 'Edit_Pencil_Line_02'
  | 'Font'
  | 'Heading'
  | 'Heading_H1'
  | 'Heading_H2'
  | 'Heading_H3'
  | 'Heading_H4'
  | 'Heading_H5'
  | 'Heading_H6'
  | 'Hide'
  | 'Italic'
  | 'Layer'
  | 'Layers'
  | 'List_Add'
  | 'List_Check'
  | 'List_Checklist'
  | 'List_Ordered'
  | 'List_Remove'
  | 'List_Unordered'
  | 'Mention'
  | 'Move'
  | 'Move_Horizontal'
  | 'Move_Vertical'
  | 'Paperclip_Attechment_Horizontal'
  | 'Paperclip_Attechment_Tilt'
  | 'Paragraph'
  | 'Path'
  | 'Redo'
  | 'Remove_Minus'
  | 'Remove_Minus_Circle'
  | 'Rows'
  | 'Ruler'
  | 'Select_Multiple'
  | 'Show'
  | 'Single_Quotes_L'
  | 'Single_Quotes_R'
  | 'Sort_Ascending'
  | 'Sort_Descending'
  | 'Strikethrough'
  | 'Swatches_Palette'
  | 'Table'
  | 'Table_Add'
  | 'Table_Remove'
  | 'Text'
  | 'Text_Align_Center'
  | 'Text_Align_Justify'
  | 'Text_Align_Left'
  | 'Text_Align_Right'
  | 'Underline'
  | 'Undo'
  // Interface
  | 'Check'
  | 'Check_All'
  | 'Check_All_Big'
  | 'Check_Big'
  | 'Checkbox'
  | 'Checkbox_Check'
  | 'Checkbox_Fill'
  | 'Checkbox_Unchecked'
  | 'Command'
  | 'Settings'
  | 'Shopping_Cart_01'
  | 'Magnifying'
  // Live
  | 'Puzzle'
  // User
  | 'User_01'
  | 'Users_Group'
  // Warning
  | 'Shield_Check'
  // Calendar (2px only)
  | 'Alarm'
  | 'Calendar'
  | 'Calendar_Add'
  | 'Calendar_Check'
  | 'Calendar_Close'
  | 'Calendar_Days'
  | 'Calendar_Event'
  | 'Calendar_Remove'
  | 'Calendar_Week'
  | 'Clock'
  | 'Timer'
  | 'Timer_Add'
  | 'Timer_Close'
  | 'Timer_Remove'
  // Communication (2px only)
  | 'Bell'
  | 'Bell_Add'
  | 'Bell_Close'
  | 'Bell_Notification'
  | 'Bell_Off'
  | 'Bell_Remove'
  | 'Bell_Ring'
  | 'Chat'
  | 'Chat_Add'
  | 'Chat_Check'
  | 'Chat_Close'
  | 'Chat_Conversation'
  | 'Chat_Conversation_Circle'
  | 'Chat_Dots'
  | 'Chat_Remove'
  | 'Mail'
  | 'Mail_Open'
  | 'Paper_Plane'
  | 'phone'
  | 'Share_Android'
  | 'Share_iOS_Export'
  // File (2px only)
  | 'File_Add'
  | 'File_Blank'
  | 'File_Check'
  | 'File_Close'
  | 'File_Code'
  | 'File_Document'
  | 'File_Download'
  | 'File_Edit'
  | 'File_Remove'
  | 'File_Search'
  | 'File_Upload'
  // Media (2px only)
  | 'Airplay'
  | 'Camera'
  | 'Image_01'
  | 'Image_02'
  | 'Play'
  | 'Play_Circle'
  | 'Pause'
  | 'Pause_Circle'
  // Menu (2px only)
  | 'Close_LG'
  | 'Close_MD'
  | 'Close_SM'
  | 'Hamburger_LG'
  | 'Hamburger_MD'
  | 'Menu_Alt_01'
  | 'Menu_Alt_02'
  | 'Menu_Alt_03'
  | 'Menu_Alt_04'
  | 'Menu_Alt_05'
  | 'Menu_Duo_LG'
  | 'Menu_Duo_MD'
  | 'More_Grid_Big'
  | 'More_Grid_Small'
  | 'More_Horizontal'
  | 'More_Vertical'
  // Navigation (2px only)
  | 'House_01'
  | 'House_02'
  | 'House_03'
  | 'House_Add'
  | 'House_Check'
  | 'House_Close'
  | 'House_Remove'
  // System (2px only)
  | 'Archive'
  | 'Cloud'
  | 'Desktop'
  | 'Laptop'
  | 'Mobile'
  | 'Settings_Future'
  // Toolbar (2px only)
  | 'Grid_windows'
  | 'Layers'
  // Warning (2px only)
  | 'Warning'
  | 'Error'
  | 'Info';

/**
 * Маппинг размеров на пиксели
 */
export const ICON_SIZES: Record<IconSize, number> = {
  S: 16,
  M: 24,
  L: 32,
  XL: 48,
};

/**
 * Пропсы компонента Icon
 */
export interface IconProps {
  /** Имя иконки (без расширения .svg) */
  name: IconName;
  /** Толщина линии иконки */
  strokeWidth?: IconStrokeWidth;
  /** Размер иконки */
  size?: IconSize;
  /** Цвет иконки (используется через токены) */
  color?: string;
  /** Дополнительный CSS класс */
  className?: string;
  /** HTML атрибуты */
  [key: string]: any;
}

