/**
 * @fileoverview Tokens page for DSTNT
 * @description Страница с дизайн-токенами DSTNT Design System
 */

import React from 'react';
import { colors, spacing, typography } from '../../tokens';

export const Tokens: React.FC = () => {
  const ColorPalette = ({ title, colorsData }: { title: string; colorsData: Record<string, string> }) => (
    <section style={{ marginBottom: spacing.xxxl }}>
      <h3 style={{ 
        fontSize: typography.desktop.header.h5.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.md, 
        color: colors.text.primary 
      }}>
        {title}
      </h3>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
        gap: spacing.md 
      }}>
        {Object.entries(colorsData).map(([key, value]) => (
          <div
            key={key}
            style={{
              backgroundColor: value,
              borderRadius: spacing.sm,
              padding: `${spacing.md} ${spacing.md}`,
              textAlign: 'center',
              border: `1px solid ${colors.border.light}`,
              minHeight: '100px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ 
              fontSize: typography.desktop.caption.caption1.fontSize, 
              fontWeight: 600, 
              color: colors.text.inverse 
            }}>
              {key}
            </div>
            <div style={{ 
              fontSize: typography.desktop.caption.caption1.fontSize, 
              color: colors.text.inverse, 
              opacity: 0.9 
            }}>
              {value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div style={{ maxWidth: '1200px' }}>
      {/* Главная секция */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{ 
          fontSize: typography.desktop.header.h3.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Дизайн-токены
        </h2>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary 
        }}>
          Дизайн-токены — это атомарные значения дизайна: цвета, отступы, тени, типографика. 
          Они обеспечивают консистентность визуального языка во всех продуктах.
        </p>
      </section>

      {/* Primary Colors */}
      <ColorPalette title="Primary Colors" colorsData={colors.primary} />

      {/* Semantic Colors */}
      <ColorPalette title="Semantic Colors" colorsData={{
        success: colors.success.default,
        warning: colors.warning.default,
        error: colors.error.default,
        info: colors.info.default,
      }} />

      {/* Gray Scale */}
      <ColorPalette title="Gray Scale" colorsData={colors.gray} />

      {/* Typography */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Typography
        </h3>
        <div style={{ 
          padding: spacing.lg,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
        }}>
          <div style={{ marginBottom: spacing.md }}>
            <h4 style={{ 
              fontSize: typography.desktop.subtitle.subtitle2.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.sm, 
              color: colors.text.primary 
            }}>
              Основной шрифт: <strong>Noto Sans</strong>
            </h4>
            <p style={{ 
              fontSize: typography.desktop.body.body200Long.fontSize, 
              lineHeight: typography.desktop.body.body200Long.lineHeight, 
              color: colors.text.secondary,
              marginBottom: spacing.sm,
            }}>
              Используйте <code style={{ 
                backgroundColor: colors.gray[100], 
                padding: `${spacing.xs} ${spacing.sm}`, 
                borderRadius: spacing.xs,
                fontFamily: typography.fontFamily.mono,
                fontSize: typography.desktop.body.body100Short.fontSize,
              }}>typography.fontFamily.base</code> для получения правильного шрифта.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
            <div style={{ 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary,
              fontFamily: typography.fontFamily.mono,
            }}>
              base: {typography.fontFamily.base}
            </div>
            <div style={{ 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary,
              fontFamily: typography.fontFamily.mono,
            }}>
              mono: {typography.fontFamily.mono}
            </div>
          </div>
        </div>
      </section>

      {/* Spacing */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Spacing
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
          {Object.entries(spacing).filter(([key]) => key !== 'semantic').map(([key, value]) => {
            const spacingValue = typeof value === 'string' ? value : '';
            return (
              <div key={key} style={{
                display: 'flex',
                alignItems: 'center',
                gap: spacing.md,
                padding: spacing.md,
                backgroundColor: colors.static.white,
                borderRadius: spacing.sm,
                border: `1px solid ${colors.border.light}`,
              }}>
                <div style={{ 
                  width: spacingValue, 
                  height: spacing.md, 
                  backgroundColor: colors.primary.default,
                  borderRadius: spacing.xs,
                }} />
                <div style={{ 
                  fontSize: typography.desktop.body.body100Short.fontSize, 
                  color: colors.text.secondary 
                }}>
                  {key}: {spacingValue}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
