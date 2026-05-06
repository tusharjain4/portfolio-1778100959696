'use client';
import React from 'react';

interface NavbarProps {
  name: string;
}

const Navbar: React.FC<NavbarProps> = ({ name }) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <header className="header-container">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="logo-text">{initials}</h1>
          <div className="logo-divider"></div>
          <a href="#" aria-label="Home">
            <img src="/assets/images/img_subtract.svg" alt="Logo icon" className="logo-icon" />
          </a>
        </div>
        <button className="hamburger" aria-label="Menu">
          ☰
        </button>
        <nav className="nav-menu" role="menubar">
          <button role="menuitem" onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}>
            Home
          </button>
          <button role="menuitem" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            Work
          </button>
          <button role="menuitem" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
            About
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;