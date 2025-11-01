/**
 * @fileoverview Introduction page for DSTNT
 * @description Объединенная страница: Overview + Design Values + Guidelines
 */

import React, { useState } from 'react';
import { colors, spacing, typography } from '../../tokens';

export const Introduction: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', description: 'Обзор дизайн-системы' },
    { id: 'design-values', label: 'Design Values', description: 'Ценности дизайна' },
    { id: 'guidelines', label: 'Guidelines', description: 'Гайдлайны и принципы' },
  ];

  return (
    <div style={{ maxWidth: '1200px' }}>
      {/* Заголовок */}
      <div style={{ marginBottom: spacing.xxxl }}>
        <h2 style={{ 
          fontSize: typography.desktop.header.h3.fontSize, 
          fontWeight: 600, 
          marginBottom: spacing.md, 
          color: colors.text.primary 
        }}>
          Introduction
        </h2>
        <p style={{ 
          fontSize: typography.desktop.body.body200Long.fontSize, 
          lineHeight: typography.desktop.body.body200Long.lineHeight, 
          color: colors.text.secondary 
        }}>
          Знакомство с DSTNT Design System: обзор, ценности дизайна и руководящие принципы.
        </p>
      </div>

      {/* Табы для навигации */}
      <div style={{ 
        display: 'flex', 
        gap: spacing.xs, 
        marginBottom: spacing.xxxl,
        borderBottom: `1px solid ${colors.border.light}`,
      }}>
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: `${spacing.md} ${spacing.lg}`,
                border: 'none',
                borderBottom: isActive ? `2px solid ${colors.primary.default}` : '2px solid transparent',
                backgroundColor: 'transparent',
                cursor: 'pointer',
                color: isActive ? colors.primary.default : colors.text.secondary,
                fontWeight: isActive ? 600 : 400,
                fontSize: typography.desktop.body.body200Short.fontSize,
                transition: 'all 0.2s',
                marginBottom: '-1px',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Контент табов */}
      {activeTab === 'overview' && <OverviewContent />}
      {activeTab === 'design-values' && <DesignValuesContent />}
      {activeTab === 'guidelines' && <GuidelinesContent />}
    </div>
  );
};

// Overview Content
const OverviewContent: React.FC = () => {
  return (
    <div style={{ maxWidth: '900px' }}>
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

// Design Values Content
const DesignValuesContent: React.FC = () => {
  return (
    <div style={{ maxWidth: '900px' }}>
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

// Guidelines Content
const GuidelinesContent: React.FC = () => {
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

  const renderGuidelineContent = () => {
    switch (activeGuideline) {
      case 'overview':
        return <GuidelinesOverviewContent />;
      case 'design-values':
        return <GuidelinesDesignValuesContent />;
      case 'principles':
        return <GuidelinesPrinciplesContent />;
      case 'button':
        return <GuidelinesButtonContent />;
      case 'data-entry':
        return <GuidelinesDataEntryContent />;
      case 'copywriting':
        return <GuidelinesCopywritingContent />;
      case 'data-format':
        return <GuidelinesDataFormatContent />;
      default:
        return <GuidelinesOverviewContent />;
    }
  };

  return (
    <div style={{ display: 'flex', gap: spacing.xl, maxWidth: '1400px' }}>
      {/* Навигация по гайдам */}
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

      {/* Контент гайдов */}
      <div style={{ flex: 1, maxWidth: '900px' }}>
        {renderGuidelineContent()}
      </div>
    </div>
  );
};

// Guidelines Content Components
const GuidelinesOverviewContent: React.FC = () => {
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
      </div>
    </div>
  );
};

const GuidelinesDesignValuesContent: React.FC = () => {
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
      {/* Содержимое из Guidelines.tsx - DesignValuesContent */}
    </div>
  );
};

const GuidelinesPrinciplesContent: React.FC = () => {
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
      {/* Содержимое из Guidelines.tsx - PrinciplesContent */}
    </div>
  );
};

const GuidelinesButtonContent: React.FC = () => {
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
      {/* Содержимое из Guidelines.tsx - ButtonContent */}
    </div>
  );
};

const GuidelinesDataEntryContent: React.FC = () => {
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
      {/* Содержимое из Guidelines.tsx - DataEntryContent */}
    </div>
  );
};

const GuidelinesCopywritingContent: React.FC = () => {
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
      {/* Содержимое из Guidelines.tsx - CopywritingContent */}
    </div>
  );
};

const GuidelinesDataFormatContent: React.FC = () => {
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
      {/* Содержимое из Guidelines.tsx - DataFormatContent */}
    </div>
  );
};

// Helper Components
const SectionCard: React.FC<{ 
  title: string; 
  description: string; 
  status?: 'completed' | 'pending' 
}> = ({ title, description, status }) => (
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

