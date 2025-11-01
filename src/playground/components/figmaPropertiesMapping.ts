/**
 * @fileoverview Маппинг React пропсов на Figma Properties
 * @description Маппинг позволяет плагину Figma автоматически устанавливать свойства компонентов
 */

/**
 * Маппинг для Button компонента
 * React props → Figma Properties
 */
export const buttonFigmaMapping = {
  componentSetId: '3305:112107',
  properties: {
    type: {
      figmaPropertyName: 'Type',
      mapping: {
        'Primary': 'Primary',
        'Secondary': 'Secondary',
        'Ghost': 'Ghost',
        'Text': 'Text',
      },
    },
    size: {
      figmaPropertyName: 'Size',
      mapping: {
        'S': 'S',
        'M': 'M',
        'L': 'L',
      },
    },
    disabled: {
      figmaPropertyName: 'State',
      mapping: {
        false: 'Default', // Если disabled=false, state=Default
        true: 'Disable',  // Если disabled=true, state=Disable
      },
    },
  },
};

/**
 * Маппинг для Avatar компонента
 * React props → Figma Properties
 */
export const avatarFigmaMapping = {
  componentSetId: '4184:4305',
  properties: {
    size: {
      figmaPropertyName: 'Size',
      mapping: {
        '284': '284',
        '48': '48',
        '44': '44',
        '36': '36',
        '32': '32',
        '24': '24',
        '16': '16',
      },
    },
  },
};

/**
 * Типы для маппинга Figma
 */
export interface FigmaPropertyMapping {
  figmaPropertyName: string;
  mapping: Record<string, string>;
}

export interface FigmaComponentMapping {
  componentSetId: string;
  properties: Record<string, FigmaPropertyMapping>;
}

/**
 * Получить маппинг для компонента
 */
export const getFigmaMapping = (componentId: string): FigmaComponentMapping | null => {
  switch (componentId) {
    case 'button':
      return buttonFigmaMapping;
    case 'avatar':
      return avatarFigmaMapping;
    default:
      return null;
  }
};

/**
 * Преобразовать React пропсы в Figma properties
 */
export const convertPropsToFigmaProperties = (
  componentId: string,
  props: Record<string, any>
): Record<string, string> | null => {
  const mapping = getFigmaMapping(componentId);
  if (!mapping) return null;

  const figmaProperties: Record<string, string> = {};

  Object.entries(mapping.properties).forEach(([reactProp, propertyMapping]) => {
    const reactValue = props[reactProp];
    if (reactValue !== undefined) {
      const figmaValue = propertyMapping.mapping[String(reactValue)];
      if (figmaValue) {
        figmaProperties[propertyMapping.figmaPropertyName] = figmaValue;
      }
    }
  });

  return Object.keys(figmaProperties).length > 0 ? figmaProperties : null;
};

/**
 * Генерировать JSON конфигурацию для Figma плагина
 */
export const generateFigmaConfig = (
  componentId: string,
  props: Record<string, any>
): string | null => {
  const mapping = getFigmaMapping(componentId);
  if (!mapping) return null;

  const figmaProperties = convertPropsToFigmaProperties(componentId, props);
  if (!figmaProperties) return null;

  const config = {
    componentSetId: mapping.componentSetId,
    properties: figmaProperties,
  };

  return JSON.stringify(config, null, 2);
};

/**
 * Генерировать JSX с метаданными Figma в комментариях
 */
export const generateCodeWithFigmaMetadata = (
  componentId: string,
  _componentName: string,
  props: Record<string, any>,
  jsxCode: string
): string => {
  const figmaConfig = generateFigmaConfig(componentId, props);
  const mapping = getFigmaMapping(componentId);

  if (!figmaConfig || !mapping) {
    return jsxCode;
  }

  return `{/* Figma Properties Configuration
${figmaConfig}
*/}
${jsxCode}`;
};


