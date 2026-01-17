import React, { useState } from 'react';
import Button from '../Button';
import './Navbar.css';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
    { label: 'Log In', href: '#login' },
  ];

  return (
    <nav className="navbar">
      <a href="#" className="logo">
        Koe <span>声</span>
      </a>

      <div className={`nav-links ${mobileMenuOpen ? 'nav-links--open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
        <Button variant="primary">Start Free</Button>
      </div>

      <button 
        className={`mobile-menu-btn ${mobileMenuOpen ? 'mobile-menu-btn--open' : ''}`}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
};

export default Navbar;
