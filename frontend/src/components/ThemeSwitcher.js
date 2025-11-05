import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeSwitcher = () => {
  const { theme, setTheme, actualTheme } = useTheme();

  return (
    <div className="theme-switcher">
      <label htmlFor="theme-select">Тема:</label>
      <select 
        id="theme-select"
        value={theme} 
        onChange={(e) => setTheme(e.target.value)}
        style={{
          marginLeft: '10px',
          padding: '5px 10px',
          borderRadius: '4px',
          border: '1px solid var(--border-color, #ccc)',
          backgroundColor: 'var(--card-bg)',
          color: 'var(--text-color)'
        }}
      >
        <option value="light">🌞 Светлая</option>
        <option value="dark">🌙 Тёмная</option>
        <option value="system">💻 Системная</option>
      </select>
      
      <span style={{ marginLeft: '10px', fontSize: '0.9em', color: '#666' }}>
        {actualTheme === 'dark' ? '🌙' : '🌞'} {actualTheme === 'dark' ? 'Тёмная' : 'Светлая'}
      </span>
    </div>
  );
};

export default ThemeSwitcher;