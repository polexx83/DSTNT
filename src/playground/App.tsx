/**
 * @fileoverview DSTNT Playground - Main App Component
 * @description Главный компонент playground для DSTNT Design System
 */

import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Introduction } from './components/Introduction';
import { GettingStarted } from './components/GettingStarted';
import { Tokens } from './components/Tokens';
import { TypographyPage } from './components/TypographyPage';
import { Icons } from './components/Icons';
import { ComponentPage } from './components/ComponentPage';
import { ChipsPage } from './components/ChipsPage';
import { componentsConfig } from './components/componentsConfig';

const App: React.FC = () => {
  // Получаем секцию из hash при загрузке
  const getSectionFromHash = (): string => {
    const hash = window.location.hash;
    if (hash.startsWith('#components/')) {
      return hash.replace('#components/', '');
    }
    if (hash.startsWith('#')) {
      return hash.slice(1);
    }
    return 'introduction';
  };

  const [currentSection, setCurrentSection] = useState(getSectionFromHash());

  // Обрабатываем изменение hash
  useEffect(() => {
    const handleHashChange = () => {
      const section = getSectionFromHash();
      setCurrentSection(section);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderContent = () => {
    // Introduction
    if (currentSection === 'introduction') {
      return <Introduction />;
    }
    
    // Getting Started
    if (currentSection === 'getting-started') {
      return <GettingStarted />;
    }
    
    // Tokens
    if (currentSection === 'tokens') {
      return <Tokens />;
    }
    
    // Typography
    if (currentSection === 'typography') {
      return <TypographyPage />;
    }
    
    // Icons
    if (currentSection === 'icons') {
      return <Icons />;
    }
    
    // Individual component pages
    const component = componentsConfig.find(comp => comp.id === currentSection);
    if (component) {
      // Используем отдельную страницу для chips
      if (component.id === 'chips') {
        return <ChipsPage />;
      }
      return <ComponentPage componentId={component.id} />;
    }
    
    // Default
    return <Introduction />;
  };

  return (
    <Layout currentSection={currentSection} onSectionChange={setCurrentSection}>
      {renderContent()}
    </Layout>
  );
};

export default App;
