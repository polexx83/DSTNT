/**
 * @fileoverview Overview/Introduction page for DSTNT
 * @description Обзорная страница дизайн-системы DSTNT
 */

import React from 'react';
import { colors, spacing, typography } from '../../tokens';

export const Overview: React.FC = () => {
  return (
    <div style={{ maxWidth: '900px' }}>
      {/* Главная секция */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{ 
          fontSize: typography.desktop.header.h3.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          О дизайн-системе DSTNT
        </h2>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          marginBottom: spacing.md 
        }}>
          DSTNT — это корпоративная дизайн-система, созданная для разработки согласованных 
          и высококачественных интерфейсов. Система включает в себя набор компонентов, 
          паттернов дизайна и руководящих принципов.
        </p>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          marginBottom: spacing.md 
        }}>
          Цель DSTNT — унифицировать пользовательский опыт во всех продуктах, уменьшить 
          избыточность и снизить затраты на разработку, позволяя дизайнерам и разработчикам 
          сосредоточиться на создании выдающегося пользовательского опыта.
        </p>
      </section>

      {/* Возможности */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{ 
          fontSize: typography.desktop.header.h3.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Возможности
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: spacing.lg }}>
          <div style={{
            padding: spacing.lg,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            <h3 style={{ 
              fontSize: typography.desktop.header.h6.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.sm, 
              color: colors.text.primary 
            }}>
              Компоненты
            </h3>
            <p style={{ 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary, 
              lineHeight: typography.desktop.body.body100Short.lineHeight 
            }}>
              Готовые к использованию React компоненты с полной поддержкой TypeScript
            </p>
          </div>
          
          <div style={{
            padding: spacing.lg,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            <h3 style={{ 
              fontSize: typography.desktop.header.h6.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.sm, 
              color: colors.text.primary 
            }}>
              Токены
            </h3>
            <p style={{ 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary, 
              lineHeight: typography.desktop.body.body100Short.lineHeight 
            }}>
              Единая система дизайн-токенов для цветов, типографики, отступов и теней
            </p>
          </div>

          <div style={{
            padding: spacing.lg,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            <h3 style={{ 
              fontSize: typography.desktop.header.h6.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.sm, 
              color: colors.text.primary 
            }}>
              Документация
            </h3>
            <p style={{ 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary, 
              lineHeight: typography.desktop.body.body100Short.lineHeight 
            }}>
              Подробная документация с примерами использования и API
            </p>
          </div>

          <div style={{
            padding: spacing.lg,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            border: `1px solid ${colors.border.light}`,
          }}>
            <h3 style={{ 
              fontSize: typography.desktop.header.h6.fontSize, 
              fontWeight: 600, 
              marginBottom: spacing.sm, 
              color: colors.text.primary 
            }}>
              Гайды
            </h3>
            <p style={{ 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary, 
              lineHeight: typography.desktop.body.body100Short.lineHeight 
            }}>
              Руководящие принципы и best practices для проектирования интерфейсов
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
