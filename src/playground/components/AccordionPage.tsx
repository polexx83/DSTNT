/**
 * @fileoverview Accordion Component Page
 * @description Отдельная страница для компонента Accordion со всеми примерами, состояниями и API
 */

import React from 'react';
// TODO: Раскомментировать когда компонент Accordion будет создан
// import { Accordion } from '../../components/Accordion';
import { colors, spacing, typography } from '../../tokens';

export const AccordionPage: React.FC = () => {

  return (
    <div style={{ maxWidth: '1000px' }}>
      {/* Заголовок страницы */}
      <div style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h2 style={{ 
            fontSize: typography.desktop.header.h3.fontSize, 
            fontWeight: 600, 
            color: colors.text.primary 
          }}>
            Accordion
          </h2>
          <a 
            href="https://www.figma.com/design/a9nmr5CbQqNOoCchflDJxV/01.MKVP--Main-DS?node-id=3628-18408&m=dev" 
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
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary 
        }}>
          Компонент аккордеона для отображения контента с возможностью раскрытия и сворачивания секций.
        </p>
      </div>

      {/* Информация о статусе */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{
          padding: spacing.xl,
          backgroundColor: colors.info.light,
          borderRadius: spacing.sm,
          border: `1px solid ${colors.primary.default}`,
        }}>
          <h3 style={{ 
            fontSize: typography.desktop.header.h5.fontSize, 
            fontWeight: 600, 
            marginBottom: spacing.sm, 
            color: colors.text.primary 
          }}>
            Статус компонента
          </h3>
          <p style={{ 
            fontSize: typography.desktop.body.body200Long.fontSize, 
            lineHeight: typography.desktop.body.body200Long.lineHeight, 
            color: colors.text.secondary 
          }}>
            Компонент Accordion еще не реализован. Когда он будет создан в `src/components/Accordion/`, 
            здесь будут показаны все его варианты, состояния и примеры использования.
          </p>
        </div>
      </section>

      {/* TODO: Добавить примеры когда компонент будет реализован */}
      {/* 
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ fontSize: typography.desktop.header.h5.fontSize, fontWeight: 600, marginBottom: spacing.md, color: colors.text.primary }}>
          Basic Accordion
        </h3>
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <Accordion items={[...]} />
        </div>
      </section>
      */}
    </div>
  );
};
