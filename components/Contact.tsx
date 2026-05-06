'use client';
import React from 'react';
import { ContactInfo } from '@/types/portfolio';

interface ContactProps {
  contact: ContactInfo;
}

const Contact: React.FC<ContactProps> = ({ contact }) => {
  return (
    <section className="works-section"> {/* Reusing works-section for padding/border bottom and structure */}
      <div className="content-wrapper">
        <div className="works-content"> {/* Reusing for content gap and alignment */}
          <h2 className="works-title">Get In Touch</h2>
          <div className="flex flex-col gap-4 items-center sm:items-start mt-4"> {/* Minimal flexbox for links */}
            <a href={`mailto:${contact.email}`} className="footer-email">
              {contact.email}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="footer-email">
              LinkedIn Profile
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="footer-email">
              GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;