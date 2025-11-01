/**
 * @fileoverview Getting Started page for DSTNT
 * @description Страница быстрого старта DSTNT Design System
 */

import React from 'react';
import { colors, spacing, typography } from '../../tokens';

export const GettingStarted: React.FC = () => {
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
          Быстрый старт
        </h2>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary 
        }}>
          Начните использовать DSTNT в своем проекте за несколько минут.
        </p>
      </section>

      {/* Установка */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Установка
        </h3>
        <div style={{
          padding: spacing.lg,
          backgroundColor: colors.dark.pagePrimary,
          borderRadius: spacing.sm,
          fontFamily: typography.fontFamily.mono,
          fontSize: typography.desktop.body.body100Short.fontSize,
          color: colors.text.inverse,
          marginBottom: spacing.md,
        }}>
          <code>npm install @dstnt/components</code>
        </div>
      </section>

      {/* Использование */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Использование
        </h3>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          marginBottom: spacing.md 
        }}>
          Импортируйте нужные компоненты в ваш проект:
        </p>
        <div style={{
          padding: spacing.lg,
          backgroundColor: colors.dark.pagePrimary,
          borderRadius: spacing.sm,
          fontFamily: typography.fontFamily.mono,
          fontSize: typography.desktop.body.body100Short.fontSize,
          color: colors.text.inverse,
          marginBottom: spacing.md,
        }}>
          <pre>{`import { Avatar, Accordion } from '@dstnt/components';

function App() {
  return (
    <>
      <Avatar size={48} initials="JD" />
      <Accordion items={items} />
    </>
  );
}`}</pre>
        </div>
      </section>

      {/* TypeScript */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          TypeScript
        </h3>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          marginBottom: spacing.md 
        }}>
          Все компоненты типизированы. Вы получите полную поддержку автодополнения в IDE.
        </p>
        <div style={{
          padding: spacing.lg,
          backgroundColor: colors.dark.pagePrimary,
          borderRadius: spacing.sm,
          fontFamily: typography.fontFamily.mono,
          fontSize: typography.desktop.body.body100Short.fontSize,
          color: colors.text.inverse,
          marginBottom: spacing.md,
        }}>
          <pre>{`import type { AvatarProps } from '@dstnt/components';

const avatarProps: AvatarProps = {
  size: 48,
  initials: 'JD',
};`}</pre>
        </div>
      </section>

      {/* Следующие шаги */}
      <section>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Следующие шаги
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
          <div style={{
            padding: spacing.md,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            borderLeft: `4px solid ${colors.primary.default}`,
          }}>
            <strong style={{ color: colors.text.primary }}>Изучите компоненты</strong>
            <p style={{ 
              margin: `${spacing.sm} 0 0 0`, 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary 
            }}>
              Ознакомьтесь с доступными компонентами в разделе Components
            </p>
          </div>
          <div style={{
            padding: spacing.md,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            borderLeft: `4px solid ${colors.primary.default}`,
          }}>
            <strong style={{ color: colors.text.primary }}>Используйте токены</strong>
            <p style={{ 
              margin: `${spacing.sm} 0 0 0`, 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary 
            }}>
              Применяйте дизайн-токены из системы для консистентности
            </p>
          </div>
          <div style={{
            padding: spacing.md,
            backgroundColor: colors.static.white,
            borderRadius: spacing.sm,
            borderLeft: `4px solid ${colors.primary.default}`,
          }}>
            <strong style={{ color: colors.text.primary }}>Следуйте принципам</strong>
            <p style={{ 
              margin: `${spacing.sm} 0 0 0`, 
              fontSize: typography.desktop.body.body100Short.fontSize, 
              color: colors.text.secondary 
            }}>
              Ознакомьтесь с принципами дизайна в разделе Guidelines
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
