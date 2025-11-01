/**
 * @fileoverview Design Values page for DSTNT
 * @description Страница с ценностями дизайна DSTNT Design System
 */

import React from 'react';
import { colors, spacing, typography } from '../../tokens';

export const DesignValues: React.FC = () => {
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
          Ценности дизайна DSTNT
        </h2>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary 
        }}>
          DSTNT построен на четырех ключевых ценностях дизайна: Естественность, Определенность, 
          Смысловость и Развитие. Эти принципы направляют создание каждого компонента и паттерна.
        </p>
      </section>

      {/* Ценности */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h4.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.sm, 
            color: colors.primary.default 
          }}>
            Естественность
          </h3>
          <p style={{ 
            fontSize: typography.desktop.body.body200Long.fontSize, 
            lineHeight: typography.desktop.body.body200Long.lineHeight, 
            color: colors.text.secondary 
          }}>
            Интерфейсы должны быть интуитивными и естественными в использовании. 
            Пользователь не должен тратить время на изучение интерфейса — он должен 
            работать так, как он ожидает.
          </p>
        </div>

        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h4.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.sm, 
            color: colors.primary.default 
          }}>
            Определенность
          </h3>
          <p style={{ 
            fontSize: typography.desktop.body.body200Long.fontSize, 
            lineHeight: typography.desktop.body.body200Long.lineHeight, 
            color: colors.text.secondary 
          }}>
            Каждое действие должно иметь четкий результат и понятную обратную связь. 
            Пользователь всегда должен понимать, что произошло и что произойдет дальше.
          </p>
        </div>

        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h4.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.sm, 
            color: colors.primary.default 
          }}>
            Смысловость
          </h3>
          <p style={{ 
            fontSize: typography.desktop.body.body200Long.fontSize, 
            lineHeight: typography.desktop.body.body200Long.lineHeight, 
            color: colors.text.secondary 
          }}>
            Каждый элемент интерфейса должен иметь четкую цель и смысл. Дизайн должен 
            помогать пользователю достигать своих целей, а не мешать ему.
          </p>
        </div>

        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.static.white,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.border.light}`,
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h4.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.sm, 
            color: colors.primary.default 
          }}>
            Развитие
          </h3>
          <p style={{ 
            fontSize: typography.desktop.body.body200Long.fontSize, 
            lineHeight: typography.desktop.body.body200Long.lineHeight, 
            color: colors.text.secondary 
          }}>
            По мере того как продукты меняются, дизайн-система должна развиваться вместе с ними. 
            DSTNT постоянно улучшается на основе обратной связи и требований разработчиков.
          </p>
        </div>
      </div>
    </div>
  );
};
