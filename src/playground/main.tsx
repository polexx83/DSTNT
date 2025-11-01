/**
 * @fileoverview Main entry point for DSTNT Playground
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { typography } from '../tokens';

// Применяем глобальный шрифт ко всему приложению
document.body.style.fontFamily = typography.fontFamily.base;
document.documentElement.style.fontFamily = typography.fontFamily.base;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

