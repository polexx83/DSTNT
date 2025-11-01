/**
 * @fileoverview Typography Page
 * @description Страница демонстрации шрифтов и типографики DSTNT
 */

import React from 'react';
import { typography, colors, spacing } from '../../tokens';

export const TypographyPage: React.FC = () => {
  return (
    <div style={{ maxWidth: '1200px', padding: `${spacing.xl} ${spacing.xxl}` }}>
      {/* Заголовок страницы */}
      <div style={{ marginBottom: spacing.xxxl }}>
        <h1 style={{ 
          fontSize: typography.desktop.header.h1.fontSize,
          fontWeight: typography.desktop.header.h1.fontWeight,
          lineHeight: typography.desktop.header.h1.lineHeight,
          color: colors.text.primary,
          marginBottom: spacing.md,
        }}>
          Typography
        </h1>
        <p style={{
          fontSize: typography.desktop.body.body200Long.fontSize,
          fontWeight: typography.desktop.body.body200Long.fontWeight,
          lineHeight: typography.desktop.body.body200Long.lineHeight,
          color: colors.text.secondary,
        }}>
          Демонстрация всех шрифтовых стилей и размеров дизайн-системы DSTNT
        </p>
      </div>

      {/* Headers Section */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{
          fontSize: typography.desktop.header.h3.fontSize,
          fontWeight: typography.desktop.header.h3.fontWeight,
          lineHeight: typography.desktop.header.h3.lineHeight,
          color: colors.text.primary,
          marginBottom: spacing.xl,
        }}>
          Headers
        </h2>
        
        <div style={{ 
          backgroundColor: colors.light.pagePrimary,
          borderRadius: spacing.md,
          border: `1px solid ${colors.border.light}`,
          padding: spacing.xl,
        }}>
          {/* HL1 */}
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/HL1
            </div>
            <div style={{
              fontSize: typography.desktop.header.hL1.fontSize,
              fontWeight: typography.desktop.header.hL1.fontWeight,
              lineHeight: typography.desktop.header.hL1.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          {/* HL2 */}
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/HL2
            </div>
            <div style={{
              fontSize: typography.desktop.header.hL2.fontSize,
              fontWeight: typography.desktop.header.hL2.fontWeight,
              lineHeight: typography.desktop.header.hL2.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          {/* HL3 */}
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/HL3
            </div>
            <div style={{
              fontSize: typography.desktop.header.hL3.fontSize,
              fontWeight: typography.desktop.header.hL3.fontWeight,
              lineHeight: typography.desktop.header.hL3.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          {/* H1 */}
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/H1
            </div>
            <div style={{
              fontSize: typography.desktop.header.h1.fontSize,
              fontWeight: typography.desktop.header.h1.fontWeight,
              lineHeight: typography.desktop.header.h1.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          {/* H2 */}
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/H2
            </div>
            <div style={{
              fontSize: typography.desktop.header.h2.fontSize,
              fontWeight: typography.desktop.header.h2.fontWeight,
              lineHeight: typography.desktop.header.h2.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          {/* H3 */}
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/H3
            </div>
            <div style={{
              fontSize: typography.desktop.header.h3.fontSize,
              fontWeight: typography.desktop.header.h3.fontWeight,
              lineHeight: typography.desktop.header.h3.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          {/* H4 */}
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/H4
            </div>
            <div style={{
              fontSize: typography.desktop.header.h4.fontSize,
              fontWeight: typography.desktop.header.h4.fontWeight,
              lineHeight: typography.desktop.header.h4.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          {/* H5 */}
          <div style={{ marginBottom: spacing.lg }}>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/H5
            </div>
            <div style={{
              fontSize: typography.desktop.header.h5.fontSize,
              fontWeight: typography.desktop.header.h5.fontWeight,
              lineHeight: typography.desktop.header.h5.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          {/* H6 */}
          <div>
            <div style={{
              fontSize: typography.desktop.caption.caption1.fontSize,
              color: colors.text.tertiary,
              marginBottom: spacing.xs,
              fontFamily: typography.fontFamily.mono,
            }}>
              Desktop/Header/H6
            </div>
            <div style={{
              fontSize: typography.desktop.header.h6.fontSize,
              fontWeight: typography.desktop.header.h6.fontWeight,
              lineHeight: typography.desktop.header.h6.lineHeight,
              color: colors.text.primary,
            }}>
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>
        </div>
      </section>

      {/* Body Section */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{
          fontSize: typography.desktop.header.h3.fontSize,
          fontWeight: typography.desktop.header.h3.fontWeight,
          lineHeight: typography.desktop.header.h3.lineHeight,
          color: colors.text.primary,
          marginBottom: spacing.xl,
        }}>
          Body Text
        </h2>
        
        <div style={{ 
          backgroundColor: colors.light.pagePrimary,
          borderRadius: spacing.md,
          border: `1px solid ${colors.border.light}`,
          padding: spacing.xl,
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing.lg }}>
            {/* Body 300 Long */}
            <div>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Body/Body 300 Long
              </div>
              <div style={{
                fontSize: typography.desktop.body.body300Long.fontSize,
                fontWeight: typography.desktop.body.body300Long.fontWeight,
                lineHeight: typography.desktop.body.body300Long.lineHeight,
                color: colors.text.primary,
              }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </div>
            </div>

            {/* Body 300 Short */}
            <div>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Body/Body 300 Short
              </div>
              <div style={{
                fontSize: typography.desktop.body.body300Short.fontSize,
                fontWeight: typography.desktop.body.body300Short.fontWeight,
                lineHeight: typography.desktop.body.body300Short.lineHeight,
                color: colors.text.primary,
              }}>
                The quick brown fox jumps over the lazy dog.
              </div>
            </div>

            {/* Body 200 Long */}
            <div>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Body/Body 200 Long
              </div>
              <div style={{
                fontSize: typography.desktop.body.body200Long.fontSize,
                fontWeight: typography.desktop.body.body200Long.fontWeight,
                lineHeight: typography.desktop.body.body200Long.lineHeight,
                color: colors.text.primary,
              }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
              </div>
            </div>

            {/* Body 200 Short */}
            <div>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Body/Body 200 Short
              </div>
              <div style={{
                fontSize: typography.desktop.body.body200Short.fontSize,
                fontWeight: typography.desktop.body.body200Short.fontWeight,
                lineHeight: typography.desktop.body.body200Short.lineHeight,
                color: colors.text.primary,
              }}>
                The quick brown fox jumps over the lazy dog.
              </div>
            </div>

            {/* Body 100 Long */}
            <div>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Body/Body 100 Long
              </div>
              <div style={{
                fontSize: typography.desktop.body.body100Long.fontSize,
                fontWeight: typography.desktop.body.body100Long.fontWeight,
                lineHeight: typography.desktop.body.body100Long.lineHeight,
                color: colors.text.primary,
              }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </div>
            </div>

            {/* Body 100 Short */}
            <div>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Body/Body 100 Short
              </div>
              <div style={{
                fontSize: typography.desktop.body.body100Short.fontSize,
                fontWeight: typography.desktop.body.body100Short.fontWeight,
                lineHeight: typography.desktop.body.body100Short.lineHeight,
                color: colors.text.primary,
              }}>
                The quick brown fox jumps over the lazy dog.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Buttons Section */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{
          fontSize: typography.desktop.header.h3.fontSize,
          fontWeight: typography.desktop.header.h3.fontWeight,
          lineHeight: typography.desktop.header.h3.lineHeight,
          color: colors.text.primary,
          marginBottom: spacing.xl,
        }}>
          Buttons
        </h2>
        
        <div style={{ 
          backgroundColor: colors.light.pagePrimary,
          borderRadius: spacing.md,
          border: `1px solid ${colors.border.light}`,
          padding: spacing.xl,
        }}>
          <div style={{ display: 'flex', gap: spacing.lg, flexWrap: 'wrap' }}>
            <div style={{ minWidth: '200px' }}>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Button/Button L
              </div>
              <div style={{
                fontSize: typography.desktop.button.buttonL.fontSize,
                fontWeight: typography.desktop.button.buttonL.fontWeight,
                lineHeight: typography.desktop.button.buttonL.lineHeight,
                color: colors.text.primary,
              }}>
                Button Text
              </div>
            </div>

            <div style={{ minWidth: '200px' }}>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Button/Button M
              </div>
              <div style={{
                fontSize: typography.desktop.button.buttonM.fontSize,
                fontWeight: typography.desktop.button.buttonM.fontWeight,
                lineHeight: typography.desktop.button.buttonM.lineHeight,
                color: colors.text.primary,
              }}>
                Button Text
              </div>
            </div>

            <div style={{ minWidth: '200px' }}>
              <div style={{
                fontSize: typography.desktop.caption.caption1.fontSize,
                color: colors.text.tertiary,
                marginBottom: spacing.xs,
                fontFamily: typography.fontFamily.mono,
              }}>
                Desktop/Button/Button S
              </div>
              <div style={{
                fontSize: typography.desktop.button.buttonS.fontSize,
                fontWeight: typography.desktop.button.buttonS.fontWeight,
                lineHeight: typography.desktop.button.buttonS.lineHeight,
                color: colors.text.primary,
              }}>
                Button Text
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Caption */}
      <section>
        <h2 style={{
          fontSize: typography.desktop.header.h3.fontSize,
          fontWeight: typography.desktop.header.h3.fontWeight,
          lineHeight: typography.desktop.header.h3.lineHeight,
          color: colors.text.primary,
          marginBottom: spacing.xl,
        }}>
          Caption
        </h2>
        
        <div style={{ 
          backgroundColor: colors.light.pagePrimary,
          borderRadius: spacing.md,
          border: `1px solid ${colors.border.light}`,
          padding: spacing.xl,
        }}>
          <div style={{
            fontSize: typography.desktop.caption.caption1.fontSize,
            fontWeight: typography.desktop.caption.caption1.fontWeight,
            lineHeight: typography.desktop.caption.caption1.lineHeight,
            color: colors.text.secondary,
            fontFamily: typography.fontFamily.mono,
            marginBottom: spacing.xs,
            }}>
              Desktop/Caption/Caption 1
          </div>
          <div style={{
            fontSize: typography.desktop.caption.caption1.fontSize,
            fontWeight: typography.desktop.caption.caption1.fontWeight,
            lineHeight: typography.desktop.caption.caption1.lineHeight,
            color: colors.text.secondary,
          }}>
            The quick brown fox jumps over the lazy dog. Самый маленький шрифт системы.
          </div>
        </div>
      </section>
    </div>
  );
};

