import React from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Left Side: Brand Logo */}
        <div className="navbar-logo">
          <span className="logo-koin">Koin</span>
          <span className="logo-x">X</span>
          <span className="logo-r">®</span>
        </div>

        {/* Right Side: Global Theme Toggle */}
        <div className="navbar-desktop-actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
