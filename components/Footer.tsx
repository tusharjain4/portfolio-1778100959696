'use client';
import React from 'react';
import { ContactInfo } from '@/types/portfolio';

interface FooterProps {
  contact: ContactInfo;
}

const Footer: React.FC<FooterProps> = ({ contact }) => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-top">
          <p className="footer-copyright">© {currentYear} All rights reserved</p>
          <a href={`mailto:${contact.email}`} className="footer-email">
            {contact.email}
          </a>
        </div>
        <img src="/assets/images/img_squares.svg" alt="Decorative pattern" className="footer-pattern" />
      </div>
    </footer>
  );
};

export default Footer;