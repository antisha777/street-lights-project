import React from 'react';
import { Link } from 'react-router-dom';
import ThemeSwitcher from './ThemeSwitcher';

const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <Link to="/" className="nav-logo">
            🚦 Управление освещением
          </Link>
        </div>
        
        <div className="nav-controls">
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;