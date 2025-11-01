/**
 * @fileoverview ComponentSection - переиспользуемый компонент для секций компонентов
 * @description Универсальная секция для демонстрации компонента в playground
 */

import React, { useState } from 'react';
import { colors, spacing, typography } from '../../tokens';

interface ComponentSectionProps {
  title: string;
  figmaUrl: string;
  children: React.ReactNode;
  description?: string;
  parameters?: Array<{
    name: string;
    description: string;
    type: string;
    default?: string;
  }>;
  codeExample?: string;
}

/**
 * Универсальная секция компонента
 * Используется для всех компонентов в Components.tsx
 */
export const ComponentSection: React.FC<ComponentSectionProps> = ({ 
  title, 
  figmaUrl, 
  children,
  description,
  parameters,
  codeExample
}) => {
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  
  return (
    <section style={{ marginBottom: spacing.xxxl }}>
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
        {title}
      </h3>
      <a 
        href={figmaUrl}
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
    
    {description && (
      <p style={{
        fontSize: typography.desktop.body.body200Long.fontSize,
        lineHeight: typography.desktop.body.body200Long.lineHeight,
        color: colors.text.secondary,
        marginBottom: spacing.md,
      }}>
        {description}
      </p>
    )}
    
    {parameters && parameters.length > 0 && (
      <div style={{ marginBottom: spacing.lg }}>
        <h4 style={{
          fontSize: typography.desktop.header.h6.fontSize,
          fontWeight: 600,
          color: colors.text.primary,
          marginBottom: spacing.sm,
        }}>
          Параметры
        </h4>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: typography.desktop.body.body100Short.fontSize,
        }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
              <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Параметр</th>
              <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Описание</th>
              <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>Тип</th>
              <th style={{ textAlign: 'left', padding: spacing.sm, color: colors.text.primary, fontWeight: 600 }}>По умолчанию</th>
            </tr>
          </thead>
          <tbody>
            {parameters.map((param, index) => (
              <tr key={index} style={{ borderBottom: index < parameters.length - 1 ? `1px solid ${colors.border.light}` : 'none' }}>
                <td style={{ padding: spacing.sm, color: colors.text.primary }}><code>{param.name}</code></td>
                <td style={{ padding: spacing.sm, color: colors.text.secondary }}>{param.description}</td>
                <td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>{param.type}</code></td>
                <td style={{ padding: spacing.sm, color: colors.text.secondary }}>{param.default || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
    
    <div style={{
      padding: spacing.xl,
      backgroundColor: colors.static.white,
      borderRadius: spacing.sm,
      border: `1px solid ${colors.border.light}`,
    }}>
      {children}
    </div>
    
    {codeExample && (
      <div style={{ marginTop: spacing.md }}>
        <button
          onClick={() => setIsCodeOpen(!isCodeOpen)}
          style={{
            width: '100%',
            padding: spacing.md,
            backgroundColor: colors.gray[50],
            border: `1px solid ${colors.border.light}`,
            borderRadius: spacing.sm,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: typography.desktop.body.body100Short.fontSize,
            color: colors.text.primary,
            fontWeight: 500,
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = colors.gray[100];
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = colors.gray[50];
          }}
        >
          <span>Показать код</span>
          <span style={{
            transform: isCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s',
          }}>▼</span>
        </button>
        
        {isCodeOpen && (
          <div style={{
            marginTop: spacing.sm,
            padding: spacing.lg,
            backgroundColor: colors.dark.pagePrimary,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
            overflowX: 'auto',
          }}>
            <pre style={{
              margin: 0,
              color: colors.text.inverse,
              fontSize: typography.desktop.body.body100Short.fontSize,
              lineHeight: '1.5',
              fontFamily: 'Monaco, "Courier New", monospace',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
            }}>
              <code>{codeExample}</code>
            </pre>
          </div>
        )}
      </div>
    )}
  </section>
  );
};

