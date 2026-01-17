import React from 'react';
import './Footer.css';

const defaultLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Support', href: '#support' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Terms', href: '#terms' }
];

const Footer = ({
  links = defaultLinks,
  year = new Date().getFullYear()
}) => {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__logo">
          Koe <span>声</span>
        </div>
        <div className="footer__links">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="footer__copy">
          © {year} Koe. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
