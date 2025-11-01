/**
 * @fileoverview Card Component Page
 * @description Страница с компонентом Card - все типы, состояния и варианты
 */

import React, { useState } from 'react';
import { Card, Card2 } from '../../components/Card';
import { colors, spacing, typography } from '../../tokens';

export const CardPage: React.FC = () => {
  const [newsLiked, setNewsLiked] = useState(false);
  const [videoLiked, setVideoLiked] = useState(false);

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
            Card
          </h2>
          <a 
            href="https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=1-18069&t=ivM6Puywg99O5lTv-4" 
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
          Компонент карточки для отображения контента с изображением, заголовком, текстом и социальными кнопками.
          Поддерживает три типа: news, video, big-picture
        </p>
      </div>

      {/* When To Use */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, marginBottom: spacing.md, color: colors.text.primary }}>
          Когда использовать
        </h3>
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <p style={{ fontSize: typography.desktop.body.body200Long.fontSize, lineHeight: typography.desktop.body.body200Long.lineHeight, color: colors.text.secondary, marginBottom: spacing.sm }}>
            Компонент Card используется для отображения карточек контента в интерфейсе.
          </p>
          <ul style={{ margin: 0, paddingLeft: spacing.lg, color: colors.text.secondary, fontSize: typography.desktop.body.body200Long.fontSize, lineHeight: typography.desktop.body.body200Long.lineHeight }}>
            <li style={{ marginBottom: spacing.xs }}>Отображение новостей, статей и блогов</li>
            <li style={{ marginBottom: spacing.xs }}>Видео контент с кнопкой Play</li>
            <li style={{ marginBottom: spacing.xs }}>Большие изображения с наложенным текстом</li>
            <li style={{ marginBottom: spacing.xs }}>Карточки с интерактивными действиями (лайки, комментарии)</li>
          </ul>
        </div>
      </section>

      {/* API Documentation */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, marginBottom: spacing.md, color: colors.text.primary }}>
          API
        </h3>
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}`, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}>
                <th style={{ padding: spacing.sm, textAlign: 'left', fontWeight: 600, color: colors.text.primary }}>Property</th>
                <th style={{ padding: spacing.sm, textAlign: 'left', fontWeight: 600, color: colors.text.primary }}>Description</th>
                <th style={{ padding: spacing.sm, textAlign: 'left', fontWeight: 600, color: colors.text.primary }}>Type</th>
                <th style={{ padding: spacing.sm, textAlign: 'left', fontWeight: 600, color: colors.text.primary }}>Default</th>
                <th style={{ padding: spacing.sm, textAlign: 'left', fontWeight: 600, color: colors.text.primary }}>Required</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>image</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>URL изображения</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>string</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>-</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>No</td></tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>title</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>Основной заголовок</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>string</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>-</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>Yes</td></tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>text</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>Описание/текст</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>string</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>-</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>No</td></tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>date</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>Дата публикации</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>string</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>-</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>No</td></tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>mediaType</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>Тип медиа</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>'news' | 'video' | 'big-picture'</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>'news'</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>No</td></tr>
              <tr style={{ borderBottom: `1px solid ${colors.border.light}` }}><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>onClick</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>Обработчик клика</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>{`() => void`}</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>-</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>No</td></tr>
              <tr><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>likeButtons</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>Кнопки действий</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}><code>LikeButtonProps[]</code></td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>-</td><td style={{ padding: spacing.sm, color: colors.text.secondary }}>No</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Card2 Test */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Card2 - Тест отступов (из HTML/CSS)
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Тестовый компонент Card2 с правильными отступами на токенах
            </p>
            <div style={{ width: '366px' }}>
              <Card2 
                title="ТНТ на ЦИПР-2023"
                text="C 31 мая по 2 июня 2023 г. в Нижнем Новгороде прошла VIII ежегодная конференция «Цифровая индустрияпромышленной России» (ЦИПР)"
                date="06.06"
                likeCount={8}
                commentCount={8}
              />
            </div>
          </div>
        </div>
      </section>

      {/* News Card */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            News Card
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Наведите курсор и кликните для проверки состояний
            </p>
            <div style={{ width: '366px' }}>
              <Card 
                title="ТНТ на ЦИПР-2023"
                text="C 31 мая по 2 июня 2023 г. в Нижнем Новгороде прошла VIII ежегодная конференция «Цифровая индустрияпромышленной России» (ЦИПР)"
                date="06.06"
                mediaType="news"
                likeButtons={[
                  { icon: 'heart', count: 8, isActive: newsLiked, onClick: () => setNewsLiked(!newsLiked) },
                  { icon: 'comment', count: 8, onClick: () => console.log('Comment clicked') },
                ]}
                onClick={() => console.log('News card clicked')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Card */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Video Card
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Карточка видео с кнопкой Play. Наведите курсор и кликните для проверки состояний
            </p>
            <div style={{ width: '366px' }}>
              <Card 
                title="Объекты АО «Транснефть – Западная Сибирь»"
                date="06.06"
                mediaType="video"
                likeButtons={[
                  { icon: 'heart', count: 8, isActive: videoLiked, onClick: () => setVideoLiked(!videoLiked) },
                  { icon: 'comment', count: 8, onClick: () => console.log('Comment clicked') },
                ]}
                onClick={() => console.log('Video card clicked')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Big Picture Card */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Big Picture Card
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Большое изображение с наложенным текстом. Наведите курсор и кликните для проверки состояний
            </p>
            <div style={{ width: '366px' }}>
              <Card 
                title="Объекты АО «Транснефть – Западная Сибирь» Объекты АО «Транснефть – Западная "
                mediaType="big-picture"
                onClick={() => console.log('Big picture clicked')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Дополнительные варианты */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Дополнительные варианты
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <div>
              <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, marginBottom: spacing.sm, color: colors.text.secondary }}>
                News карточка с тремя кнопками
              </p>
              <div style={{ width: '366px' }}>
                <Card 
                  title="Интересная новость"
                  text="Описание новости с подробностями"
                  date="15.03.2024"
                  mediaType="news"
                  likeButtons={[
                    { icon: 'heart', count: 123, isActive: false, onClick: () => console.log('Heart clicked') },
                    { icon: 'comment', count: 45, onClick: () => console.log('Comment clicked') },
                    { icon: 'view', count: 1234, onClick: () => console.log('View clicked') },
                  ]}
                  onClick={() => console.log('Card clicked')}
                />
              </div>
            </div>

            <div>
              <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, marginBottom: spacing.sm, color: colors.text.secondary }}>
                Карточка без кнопок действий
              </p>
              <div style={{ width: '366px' }}>
                <Card 
                  title="Простая карточка"
                  text="Без социальных кнопок и даты"
                  mediaType="news"
                  onClick={() => console.log('Simple card clicked')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Cards - Size S */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Compact Cards - Text and Image
          </h3>
          <a 
            href="https://www.figma.com/design/av7iUfesQ0X3nZriSKxkVR/Untitled?node-id=1-20232&t=ivM6Puywg99O5lTv-4" 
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
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Карточка с иконкой, текстом и тегом
            </p>
            <div onClick={() => console.log('Size S clicked')}>
              <Card size="S" title="Документ.pdf" text="PDF" />
            </div>
          </div>
        </div>
      </section>

      {/* Compact Cards - Size M */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Compact Card - Size M
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Карточка с изображением и текстом
            </p>
            <div onClick={() => console.log('Size M clicked')}>
              <Card size="M" title="Название карточки" text="20.02.2024" />
            </div>
          </div>
        </div>
      </section>

      {/* Compact Cards - Size L */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Compact Card - Size L
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Квадратная карточка с изображением и тегом
            </p>
            <div style={{ width: '210px' }} onClick={() => console.log('Size L clicked')}>
              <Card size="L" title="Карточка" text="Апрель" />
            </div>
          </div>
        </div>
      </section>

      {/* Compact Cards - Size XL */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Compact Card - Size XL
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Большая карточка с бейджем и дополнительной информацией
            </p>
            <div style={{ width: '269px' }} onClick={() => console.log('Size XL clicked')}>
              <Card size="XL" title="Основной заголовок" text="Экология" additionalInfo={["Омская область", "3 050 300 ₽"]} />
            </div>
          </div>
        </div>
      </section>

      {/* Compact Cards - Mini Avatar */}
      <section style={{ marginBottom: spacing.xxxl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          <h3 style={{ fontSize: typography.desktop.header.h4.fontSize, fontWeight: 600, color: colors.text.primary }}>
            Compact Card - Mini Avatar
          </h3>
        </div>
        
        <div style={{ padding: spacing.xl, backgroundColor: colors.static.white, borderRadius: spacing.sm, border: `1px solid ${colors.border.light}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
            <p style={{ fontSize: typography.desktop.body.body200Short.fontSize, color: colors.text.secondary }}>
              Маленькая карточка с аватаром и текстом
            </p>
            <div style={{ width: '99px' }} onClick={() => console.log('Mini Avatar clicked')}>
              <Card size="Mini_Avatar" title="Name" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CardPage;
