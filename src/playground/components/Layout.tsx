/**
 * @fileoverview Layout component for DSTNT playground
 * @description Главный layout для документации DSTNT Design System
 */

import React, { useState } from 'react';
import { colors, spacing, typography } from '../../tokens';
import { componentsConfig } from './componentsConfig';

interface LayoutProps {
  children: React.ReactNode;
  currentSection: string;
  onSectionChange: (section: string) => void;
}

interface MenuSection {
  id: string;
  label: string;
  children?: Array<{ id: string; label: string }>;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentSection, onSectionChange }) => {
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set(['components']));
  
  const menuSections: MenuSection[] = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'getting-started', label: 'Getting Started' },
    {
      id: 'tokens',
      label: 'Tokens',
      children: [
        { id: 'tokens', label: 'Tokens' },
        { id: 'typography', label: 'Typography' },
        { id: 'icons', label: 'Icons' },
      ],
    },
    {
      id: 'components',
      label: 'Components',
      children: componentsConfig.map(comp => ({
        id: comp.id,
        label: comp.name,
      })),
    },
  ];

  const toggleMenu = (menuId: string) => {
    const newExpanded = new Set(expandedMenus);
    if (newExpanded.has(menuId)) {
      newExpanded.delete(menuId);
    } else {
      newExpanded.add(menuId);
    }
    setExpandedMenus(newExpanded);
  };

  const isMenuExpanded = (menuId: string) => expandedMenus.has(menuId);
  
  const isActive = (sectionId: string) => currentSection === sectionId;
  
  const isChildActive = (section: MenuSection) => {
    if (!section.children) return false;
    return section.children.some(child => isActive(child.id));
  };

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      fontFamily: typography.fontFamily.base,
      backgroundColor: colors.static.white,
    }}>
      {/* Sidebar */}
      <aside style={{
        width: '280px',
        backgroundColor: colors.dark.pagePrimary,
        color: colors.text.inverse,
        overflowY: 'auto',
        flexShrink: 0,
      }}>
        <div style={{ padding: spacing.lg }}>
          <div style={{ 
            fontSize: typography.desktop.header.h4.fontSize, 
            fontWeight: 700, 
            marginBottom: spacing.xl, 
            color: colors.primary.default 
          }}>
            DSTNT
          </div>
          <nav>
            {menuSections.map(section => {
              const hasChildren = section.children && section.children.length > 0;
              const isExpanded = hasChildren && isMenuExpanded(section.id);
              const isSectionActive = isActive(section.id) || (hasChildren && isChildActive(section));
              
              return (
                <div key={section.id} style={{ marginBottom: spacing.xs }}>
                  {/* Родительский пункт меню */}
                  <div
                    onClick={() => {
                      if (hasChildren) {
                        toggleMenu(section.id);
                      } else {
                        onSectionChange(section.id);
                      }
                    }}
                    style={{
                      padding: `${spacing.md} ${spacing.md}`,
                      cursor: 'pointer',
                      borderRadius: spacing.sm,
                      backgroundColor: isSectionActive && !hasChildren ? colors.primary.default : 'transparent',
                      color: isSectionActive && !hasChildren ? colors.text.inverse : colors.text.secondary,
                      fontWeight: isSectionActive ? 600 : 400,
                      transition: 'all 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                    onMouseEnter={(e) => {
                      if (!isSectionActive || hasChildren) {
                        e.currentTarget.style.backgroundColor = colors.gray[900];
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSectionActive || hasChildren) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }
                    }}
                  >
                    <span>{section.label}</span>
                    {hasChildren && (
                      <span style={{
                        fontSize: typography.desktop.caption.caption1.fontSize,
                        transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                      }}>
                        ▶
                      </span>
                    )}
                  </div>
                  
                  {/* Подпункты */}
                  {hasChildren && isExpanded && (
                    <div style={{ 
                      marginLeft: spacing.lg, 
                      marginTop: spacing.xs,
                      paddingLeft: spacing.md,
                      borderLeft: `2px solid ${colors.border.dark}`,
                    }}>
                      {section.children!.map(child => {
                        const isChildActiveState = isActive(child.id);
                        return (
                          <div
                            key={child.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSectionChange(child.id);
                            }}
                            style={{
                              padding: `${spacing.sm} ${spacing.md}`,
                              cursor: 'pointer',
                              borderRadius: spacing.xs,
                              marginBottom: spacing.xs,
                              backgroundColor: isChildActiveState ? colors.primary.default : 'transparent',
                              color: isChildActiveState ? colors.text.inverse : colors.gray[400],
                              fontWeight: isChildActiveState ? 600 : 400,
                              fontSize: typography.desktop.body.body100Short.fontSize,
                              transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => {
                              if (!isChildActiveState) {
                                e.currentTarget.style.backgroundColor = colors.gray[900];
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (!isChildActiveState) {
                                e.currentTarget.style.backgroundColor = 'transparent';
                              }
                            }}
                          >
                            {child.label}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{
        flex: 1,
        overflowY: 'auto',
        backgroundColor: colors.light.pagePrimary,
      }}>
        <header style={{
          position: 'sticky',
          top: 0,
          backgroundColor: colors.light.pagePrimary,
          borderBottom: `1px solid ${colors.border.light}`,
          padding: `${spacing.md} ${spacing.xxl}`,
          zIndex: 100,
          minHeight: '70px',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          flexShrink: 0,
        }}>
          <h1 style={{ 
            fontSize: typography.desktop.header.h2.fontSize, 
            fontWeight: 700, 
            color: colors.text.primary,
            margin: 0,
            padding: 0,
            lineHeight: typography.desktop.header.h2.lineHeight,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            flex: 1,
          }}>
            {menuSections.flatMap(s => s.children ? s.children : [s]).find(s => s.id === currentSection)?.label || 
             menuSections.find(s => s.id === currentSection)?.label || 
             'DSTNT'}
          </h1>
        </header>
        <div style={{ padding: spacing.xxl }}>
          {children}
        </div>
      </main>
    </div>
  );
};
