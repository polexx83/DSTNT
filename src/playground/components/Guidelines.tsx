/**
 * @fileoverview Guidelines page for DSTNT
 * @description Страница с гайдлайнами и принципами DSTNT Design System
 */

import React, { useState } from 'react';
import { colors, spacing, typography } from '../../tokens';

export const Guidelines: React.FC = () => {
  const [activeGuideline, setActiveGuideline] = useState<string>('overview');

  const guidelines = [
    { id: 'overview', title: 'Обзор', description: 'Навигация по гайдам' },
    { id: 'design-values', title: 'Ценности', description: 'Основные ценности дизайн-системы' },
    { id: 'principles', title: 'Принципы', description: '10 принципов проектирования' },
    { id: 'button', title: 'Кнопки', description: 'Глобальные правила для кнопок' },
    { id: 'data-entry', title: 'Ввод данных', description: 'Правила ввода данных' },
    { id: 'copywriting', title: 'Копирайтинг', description: 'Правила копирайтинга' },
    { id: 'data-format', title: 'Формат данных', description: 'Правила форматирования данных' },
  ];

  const renderContent = () => {
    switch (activeGuideline) {
      case 'overview':
        return <OverviewContent />;
      case 'design-values':
        return <DesignValuesContent />;
      case 'principles':
        return <PrinciplesContent />;
      case 'button':
        return <ButtonContent />;
      case 'data-entry':
        return <DataEntryContent />;
      case 'copywriting':
        return <CopywritingContent />;
      case 'data-format':
        return <DataFormatContent />;
      default:
        return <OverviewContent />;
    }
  };

  return (
    <div style={{ display: 'flex', gap: spacing.xl, maxWidth: '1400px' }}>
      {/* Navigation */}
      <aside style={{
        width: '280px',
        flexShrink: 0,
        backgroundColor: colors.static.white,
        borderRadius: spacing.sm,
        padding: spacing.lg,
        height: 'fit-content',
        position: 'sticky',
        top: '100px',
      }}>
        <h3 style={{ 
          fontSize: typography.desktop.header.h6.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Гайды DSTNT
        </h3>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: spacing.xs }}>
          {guidelines.map(guideline => {
            const isActive = activeGuideline === guideline.id;
            return (
              <button
                key={guideline.id}
                onClick={() => setActiveGuideline(guideline.id)}
                style={{
                  padding: `${spacing.md} ${spacing.md}`,
                  textAlign: 'left',
                  border: 'none',
                  borderRadius: spacing.sm,
                  cursor: 'pointer',
                  backgroundColor: isActive ? colors.primary.default : 'transparent',
                  color: isActive ? colors.text.inverse : colors.text.secondary,
                  fontWeight: isActive ? 600 : 400,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = colors.gray[200];
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <div style={{ 
                  fontSize: typography.desktop.body.body100Short.fontSize, 
                  fontWeight: 600 
                }}>
                  {guideline.title}
                </div>
                {isActive && (
                  <div style={{ 
                    fontSize: typography.desktop.caption.caption1.fontSize, 
                    opacity: 0.9, 
                    marginTop: spacing.xs 
                  }}>
                    {guideline.description}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Content */}
      <div style={{ flex: 1, maxWidth: '900px' }}>
        {renderContent()}
      </div>
    </div>
  );
};

// Overview Content
const OverviewContent: React.FC = () => {
  return (
    <div>
      <h2 style={{ 
        fontSize: typography.desktop.header.h3.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.lg, 
        color: colors.text.primary 
      }}>
        Гайды дизайн-системы DSTNT
      </h2>
      
      <p style={{ 
        fontSize: typography.desktop.body.body200Long.fontSize, 
        lineHeight: typography.desktop.body.body200Long.lineHeight, 
        color: colors.text.secondary, 
        marginBottom: spacing.xl 
      }}>
        Добро пожаловать в раздел гайдов дизайн-системы DSTNT. Здесь вы найдете подробное описание 
        принципов, ценностей и правил, которые лежат в основе наших продуктов.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md, marginBottom: spacing.xxl }}>
        <SectionCard
          title="Ценности дизайн-системы"
          description="Что такое DSTNT Design System, основные ценности (Определенность, Человечность, Смысл, Рост, Консистентность), целевая аудитория."
        />
        <SectionCard
          title="Принципы проектирования"
          description="10 фундаментальных принципов (Близость, Выравнивание, Контраст, Повторение, Прямое взаимодействие, Оставаться на странице, Легкость, Приглашение к действию, Использование переходов, Немедленная реакция)."
        />
      </div>

      <h3 style={{ 
        fontSize: typography.desktop.header.h5.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.md, 
        color: colors.text.primary 
      }}>
        Глобальные правила
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
        <SectionCard
          title="Кнопки (Button)"
          description="Размеры, типы, состояния, иконки, API и best practices для кнопок."
          status="completed"
        />
        <SectionCard
          title="Ввод данных (Data Entry)"
          description="Правила для компонентов ввода (Input, Select, Checkbox и т.д.)."
          status="completed"
        />
        <SectionCard
          title="Копирайтинг (Copywriting)"
          description="Принципы написания текстов в интерфейсе, тональность, длина текстов, сообщения об ошибках."
          status="completed"
        />
        <SectionCard
          title="Формат данных (Data Format)"
          description="Правила форматирования дат, времени, чисел, валют, телефонов и других данных."
          status="completed"
        />
        <SectionCard
          title="Обратная связь (Feedback)"
          description="Уведомления, сообщения об ошибках, подтверждения."
          status="pending"
        />
        <SectionCard
          title="Отображение данных (Data Display)"
          description="Таблицы, списки, карточки, аватары, теги."
          status="pending"
        />
        <SectionCard
          title="Навигация (Navigation)"
          description="Меню, хлебные крошки, табы, пагинация."
          status="pending"
        />
      </div>
    </div>
  );
};

// Design Values Content
const DesignValuesContent: React.FC = () => {
  return (
    <div>
      <h2 style={{ 
        fontSize: typography.desktop.header.h3.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.sm, 
        color: colors.text.primary 
      }}>
        Ценности дизайн-системы DSTNT
      </h2>
      <p style={{ 
        fontSize: typography.desktop.body.body100Short.fontSize, 
        color: colors.text.secondary, 
        marginBottom: spacing.xl 
      }}>
        Design Values определяют фундаментальные принципы, на которых построена вся дизайн-система DSTNT.
      </p>

      <Section>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Что такое DSTNT Design System
        </h3>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          marginBottom: spacing.md 
        }}>
          DSTNT Design System - это корпоративная система дизайна компонентов, созданная для ускорения 
          разработки продуктов и обеспечения единообразия интерфейсов на всех платформах.
        </p>
      </Section>

      <Section title="Основные ценности">
        <ValueCard
          title="1. Определенность (Certainty)"
          description="Дизайн-паттерны и четкие правила повышают уверенность команды разработки и дизайнеров в принимаемых решениях."
        />
        <ValueCard
          title="2. Человечность (Natural)"
          description="Интерфейс должен быть интуитивно понятным и естественным, соответствовать ожиданиям пользователей."
        />
        <ValueCard
          title="3. Смысл (Meaningfulness)"
          description="Каждый элемент дизайна должен нести четкий смысл и быть функционально обоснованным."
        />
        <ValueCard
          title="4. Рост (Growth)"
          description="Система проектируется с учетом масштабирования и развития."
        />
        <ValueCard
          title="5. Консистентность (Consistency)"
          description="Единообразие в дизайне и поведении компонентов обеспечивает профессиональный вид продукта."
        />
      </Section>
    </div>
  );
};

// Principles Content
const PrinciplesContent: React.FC = () => {
  return (
    <div>
      <h2 style={{ 
        fontSize: typography.desktop.header.h3.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.sm, 
        color: colors.text.primary 
      }}>
        Принципы проектирования DSTNT
      </h2>
      <p style={{ 
        fontSize: typography.desktop.body.body100Short.fontSize, 
        color: colors.text.secondary, 
        marginBottom: spacing.xl 
      }}>
        10 фундаментальных принципов, которые определяют, как мы проектируем интерфейсы в DSTNT.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
        <PrincipleCard
          number="1"
          title="Близость (Proximity)"
          description="Элементы, которые связаны между собой, должны быть расположены рядом."
        />
        <PrincipleCard
          number="2"
          title="Выравнивание (Alignment)"
          description="Все элементы интерфейса должны быть выровнены по определенной сетке или направляющим."
        />
        <PrincipleCard
          number="3"
          title="Контраст (Contrast)"
          description="Использование контраста помогает выделить ключевые элементы и улучшает читаемость."
        />
        <PrincipleCard
          number="4"
          title="Повторение (Repetition)"
          description="Повторение стилей, элементов и паттернов создает визуальную согласованность."
        />
        <PrincipleCard
          number="5"
          title="Прямое взаимодействие (Make it Direct)"
          description="Пользователи должны иметь возможность напрямую взаимодействовать с элементами."
        />
        <PrincipleCard
          number="6"
          title="Оставаться на странице (Stay on the Page)"
          description="Предоставление информации и функций без необходимости перехода на другие страницы."
        />
        <PrincipleCard
          number="7"
          title="Легкость (Keep it Lightweight)"
          description="Интерфейс должен быть простым и не перегруженным."
        />
        <PrincipleCard
          number="8"
          title="Приглашение к действию (Provide an Invitation)"
          description="Элементы интерфейса должны побуждать пользователей к взаимодействию."
        />
        <PrincipleCard
          number="9"
          title="Использование переходов (Use Transition)"
          description="Плавные анимации и переходы помогают пользователям лучше понимать изменения."
        />
        <PrincipleCard
          number="10"
          title="Немедленная реакция (React Immediately)"
          description="Система должна быстро реагировать на действия пользователя."
        />
      </div>
    </div>
  );
};

// Button Content
const ButtonContent: React.FC = () => {
  return (
    <div>
      <h2 style={{ 
        fontSize: typography.desktop.header.h3.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.sm, 
        color: colors.text.primary 
      }}>
        Глобальные правила: Кнопки
      </h2>
      <p style={{ 
        fontSize: typography.desktop.body.body100Short.fontSize, 
        color: colors.text.secondary, 
        marginBottom: spacing.xl 
      }}>
        Кнопки - это интерактивные элементы, которые позволяют пользователям выполнять действия.
      </p>

      <Section title="Размеры">
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          marginBottom: spacing.sm 
        }}>
          Кнопки доступны в трех размерах: Small (S), Medium (M) и Large (L).
        </p>
      </Section>

      <Section title="Типы кнопок">
        <TypeCard
          title="Primary"
          description="Для главных действий, которые продвигают пользователя вперед по основному сценарию."
          example="Сохранить, Отправить, Продолжить"
        />
        <TypeCard
          title="Secondary"
          description="Для второстепенных действий, которые не являются критически важными."
          example="Отмена, Назад, Подробнее"
        />
        <TypeCard
          title="Ghost"
          description="Для действий с низким приоритетом, которые не требуют сильного визуального акцента."
          example="Настроить, Редактировать, Удалить"
        />
        <TypeCard
          title="Text"
          description="Для действий, которые выглядят как ссылки, но выполняют функцию кнопки."
          example="Показать все, Изменить, Отменить"
        />
      </Section>

      <Section title="Состояния">
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary 
        }}>
          Каждая кнопка поддерживает следующие интерактивные состояния: Default, Hover, Pressed, Disable.
        </p>
      </Section>
    </div>
  );
};

// Data Entry Content
const DataEntryContent: React.FC = () => {
  return (
    <div>
      <h2 style={{ 
        fontSize: typography.desktop.header.h3.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.sm, 
        color: colors.text.primary 
      }}>
        Правила ввода данных
      </h2>
      <p style={{ 
        fontSize: typography.desktop.body.body100Short.fontSize, 
        color: colors.text.secondary, 
        marginBottom: spacing.xl 
      }}>
        Глобальные правила и рекомендации для работы с компонентами ввода данных.
      </p>

      <Section title="Компонент Input">
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          marginBottom: spacing.sm 
        }}>
          Компонент Input поддерживает различные состояния: Default, Hover, Active, Filed, Error, 
          Disable Empty, Disable Filed.
        </p>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          marginBottom: spacing.sm 
        }}>
          Всегда связывайте label с input через htmlFor и id для доступности.
        </p>
      </Section>
    </div>
  );
};

// Copywriting Content
const CopywritingContent: React.FC = () => {
  return (
    <div>
      <h2 style={{ 
        fontSize: typography.desktop.header.h3.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.sm, 
        color: colors.text.primary 
      }}>
        Правила копирайтинга
      </h2>
      <p style={{ 
        fontSize: typography.desktop.body.body100Short.fontSize, 
        color: colors.text.secondary, 
        marginBottom: spacing.xl 
      }}>
        Глобальные правила и рекомендации для текстового контента в DSTNT.
      </p>

      <Section>
        <h3 style={{ 
          fontSize: typography.desktop.header.h5.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Общие принципы
        </h3>
        <ul style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          paddingLeft: spacing.lg 
        }}>
          <li>Начинай с пользователя - думайте о том, что пользователь хочет сделать</li>
          <li>Используй активные глаголы для динамичности и понятности</li>
          <li>Будь конкретным - избегайте абстрактных формулировок</li>
          <li>Избегай жаргона - используйте понятные слова</li>
        </ul>
      </Section>

      <Section title="Длина текстов">
        <ul style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          paddingLeft: spacing.lg 
        }}>
          <li><strong>Кнопки:</strong> 1-3 слова</li>
          <li><strong>Заголовки:</strong> 2-8 слов</li>
          <li><strong>Подписи:</strong> 1 предложение</li>
          <li><strong>Уведомления:</strong> 1-2 предложения</li>
        </ul>
      </Section>
    </div>
  );
};

// Data Format Content
const DataFormatContent: React.FC = () => {
  return (
    <div>
      <h2 style={{ 
        fontSize: typography.desktop.header.h3.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.sm, 
        color: colors.text.primary 
      }}>
        Правила форматирования данных
      </h2>
      <p style={{ 
        fontSize: typography.desktop.body.body100Short.fontSize, 
        color: colors.text.secondary, 
        marginBottom: spacing.xl 
      }}>
        Правила форматирования дат, времени, чисел, валют и т.д.
      </p>

      <Section title="Даты">
        <ul style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          paddingLeft: spacing.lg 
        }}>
          <li>Относительные даты для недавних событий: "5 минут назад", "Вчера"</li>
          <li>Абсолютные для далеких: "15 октября 2024"</li>
          <li>Российский формат: "15 октября" или "01.12.2024"</li>
        </ul>
      </Section>

      <Section title="Числа">
        <ul style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          paddingLeft: spacing.lg 
        }}>
          <li>Разделять тысячи пробелами: "1 234 567"</li>
          <li>Десятичные с запятой: "12,5"</li>
          <li>Проценты: "45%"</li>
        </ul>
      </Section>

      <Section title="Валюта">
        <ul style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary, 
          paddingLeft: spacing.lg 
        }}>
          <li>Формат: "1 000 ₽" (пробел между числом и валютой)</li>
          <li>Крупные суммы: "1,2 млн ₽"</li>
        </ul>
      </Section>
    </div>
  );
};

// Helper Components
const SectionCard: React.FC<{ title: string; description: string; status?: 'completed' | 'pending' }> = ({ 
  title, 
  description,
  status 
}) => (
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
      {title}
      {status === 'completed' && (
        <span style={{ 
          fontSize: typography.desktop.caption.caption1.fontSize, 
          color: colors.success.default, 
          marginLeft: spacing.sm 
        }}>
          ✅
        </span>
      )}
      {status === 'pending' && (
        <span style={{ 
          fontSize: typography.desktop.caption.caption1.fontSize, 
          color: colors.text.secondary, 
          marginLeft: spacing.sm 
        }}>
          ⏳
        </span>
      )}
    </h3>
    <p style={{ 
      fontSize: typography.desktop.body.body100Short.fontSize, 
      lineHeight: typography.desktop.body.body100Short.lineHeight, 
      color: colors.text.secondary 
    }}>
      {description}
    </p>
  </div>
);

const Section: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title }) => (
  <div style={{ marginBottom: spacing.xl }}>
    {title && (
      <h3 style={{ 
        fontSize: typography.desktop.header.h5.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.md, 
        color: colors.text.primary 
      }}>
        {title}
      </h3>
    )}
    {children}
  </div>
);

const ValueCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div style={{
    padding: spacing.lg,
    backgroundColor: colors.static.white,
    borderRadius: spacing.sm,
    border: `1px solid ${colors.border.light}`,
    marginBottom: spacing.sm,
  }}>
    <h4 style={{ 
      fontSize: typography.desktop.body.body200Long.fontSize, 
      fontWeight: 600, 
      marginBottom: spacing.sm, 
      color: colors.text.primary 
    }}>
      {title}
    </h4>
    <p style={{ 
      fontSize: typography.desktop.body.body100Short.fontSize, 
      lineHeight: typography.desktop.body.body100Short.lineHeight, 
      color: colors.text.secondary 
    }}>
      {description}
    </p>
  </div>
);

const PrincipleCard: React.FC<{ number: string; title: string; description: string }> = ({ 
  number, 
  title, 
  description 
}) => (
  <div style={{
    padding: spacing.lg,
    backgroundColor: colors.static.white,
    borderRadius: spacing.sm,
    border: `1px solid ${colors.border.light}`,
    display: 'flex',
    gap: spacing.md,
  }}>
    <div style={{
      fontSize: typography.desktop.header.h2.fontSize,
      fontWeight: 700,
      color: colors.primary.default,
      minWidth: '50px',
    }}>
      {number}
    </div>
    <div>
      <h4 style={{ 
        fontSize: typography.desktop.body.body200Long.fontSize, 
        fontWeight: 600, 
        marginBottom: spacing.sm, 
        color: colors.text.primary 
      }}>
        {title}
      </h4>
      <p style={{ 
        fontSize: typography.desktop.body.body100Short.fontSize, 
        lineHeight: typography.desktop.body.body100Short.lineHeight, 
        color: colors.text.secondary 
      }}>
        {description}
      </p>
    </div>
  </div>
);

const TypeCard: React.FC<{ title: string; description: string; example: string }> = ({ 
  title, 
  description,
  example 
}) => (
  <div style={{
    padding: spacing.lg,
    backgroundColor: colors.static.white,
    borderRadius: spacing.sm,
    border: `1px solid ${colors.border.light}`,
    marginBottom: spacing.sm,
  }}>
    <h4 style={{ 
      fontSize: typography.desktop.body.body200Long.fontSize, 
      fontWeight: 600, 
      marginBottom: spacing.sm, 
      color: colors.text.primary 
    }}>
      {title}
    </h4>
    <p style={{ 
      fontSize: typography.desktop.body.body100Short.fontSize, 
      lineHeight: typography.desktop.body.body100Short.lineHeight, 
      color: colors.text.secondary, 
      marginBottom: spacing.sm 
    }}>
      {description}
    </p>
    <p style={{ 
      fontSize: typography.desktop.caption.caption1.fontSize, 
      color: colors.text.tertiary 
    }}>
      <strong>Пример:</strong> {example}
    </p>
  </div>
);
