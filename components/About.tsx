'use client';
import React from 'react';

interface AboutProps {
  currentRole: string;
  experience: number;
  highlights: string[];
}

const About: React.FC<AboutProps> = ({ currentRole, experience, highlights }) => {
  return (
    <section id="about" className="journey-section">
      <div className="journey-content">
        <h2 className="journey-title">My Journey & Highlights</h2>
        <div className="journey-list" role="list">
          {highlights.map((highlight, index) => (
            <article key={index} className="journey-item" role="listitem">
              <div className="journey-header">
                <div className="journey-icon">
                  <img src="/assets/images/img_icon_building_2.svg" alt="Achievement icon" />
                </div>
                <div className="journey-info">
                  <h3 className="journey-institution">{currentRole}</h3>
                  <p className="journey-period">{experience}+ Year Experience</p>
                </div>
              </div>
              <div className="journey-details">
                <img src="/assets/images/img_line_container.svg" alt="" className="journey-line" />
                <p className="journey-description">{highlight}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;