import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Load theme preference from localStorage on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    } else {
      // Check system preference if no saved preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDarkMode(prefersDark);
    }
  }, []);

  // Update CSS variables and localStorage when theme changes
  useEffect(() => {
    const root = document.documentElement;
    const theme = isDarkMode ? 'dark' : 'light';
    
    // Apply theme to body class for smooth transitions
    document.body.className = theme;
    
    // Update CSS custom properties
    if (isDarkMode) {
      root.style.setProperty('--bg-primary', '#121420');
      root.style.setProperty('--bg-secondary', '#1b1f33');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#c3c5ce');
      root.style.setProperty('--text-tertiary', '#5e6379');
      root.style.setProperty('--border-color', '#3d4467');
      root.style.setProperty('--card-bg', '#1b1f33');
      root.style.setProperty('--navbar-bg', 'rgba(18, 20, 32, 0.95)');
    } else {
      root.style.setProperty('--bg-primary', '#ffffff');
      root.style.setProperty('--bg-secondary', '#f8f9fa');
      root.style.setProperty('--text-primary', '#212529');
      root.style.setProperty('--text-secondary', '#495057');
      root.style.setProperty('--text-tertiary', '#6c757d');
      root.style.setProperty('--border-color', '#dee2e6');
      root.style.setProperty('--card-bg', '#ffffff');
      root.style.setProperty('--navbar-bg', 'rgba(255, 255, 255, 0.95)');
    }
    
    // Save theme preference
    localStorage.setItem('theme', theme);
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  const value = {
    isDarkMode,
    toggleTheme,
    theme: isDarkMode ? 'dark' : 'light'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};