import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="theme-toggle-container">
      <button
        className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`}
        onClick={toggleTheme}
        aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      >
        <div className="toggle-track">
          <div className="toggle-thumb">
            <div className="toggle-icon">
              {isDarkMode ? (
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M21.64,13l-3.64-3.64a9.06,9.06,0,0,0,0-2.72L21.64,3a1,1,0,0,0-1.41-1.41L16.59,5.23a9.06,9.06,0,0,0-2.72,0L10.23,1.59A1,1,0,0,0,8.82,3L12.46,6.64a9.06,9.06,0,0,0,0,2.72L8.82,13a1,1,0,0,0,1.41,1.41l3.64-3.64a9.06,9.06,0,0,0,2.72,0L20.23,14.41A1,1,0,0,0,21.64,13Z"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm0,18a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"/>
                  <path d="M12,6a6,6,0,1,0,6,6A6,6,0,0,0,12,6Zm0,10a4,4,0,1,1,4-4A4,4,0,0,1,12,16Z"/>
                </svg>
              )}
            </div>
          </div>
        </div>
      </button>
    </div>
  );
};

export default ThemeToggle;