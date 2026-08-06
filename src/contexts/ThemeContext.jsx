import React, { createContext, useContext } from 'react';
import { useApp } from './AppContext';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const { state } = useApp();
  
// Add safety check:
const currentTheme = state.contentData?.themes?.find(
  theme => theme.id === state.selectedTheme
) || state.contentData?.themes?.[1] || { id: 'minimalist', name: 'Default', styles: {} };

  const value = {
    currentTheme,
    themes: state.contentData.themes,
    getThemeStyles: () => currentTheme.styles,
    applyThemeClass: (element) => {
      const styles = currentTheme.styles;
      return `${styles.background} ${styles.text}`;
    }
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}