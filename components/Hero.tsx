'use client';
import React from 'react';

interface HeroProps {
  name: string;
  role: string;
  about: string;
}

const Hero: React.FC<HeroProps> = ({ name, role, about }) => {
  const [firstName, ...lastNameParts] = name.split(' ');
  const lastName = lastNameParts.join(' ');
  const [rolePrimary, roleSecondary] = role.split(' '); // Assuming role like "Software Developer"

  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-text-container">
            <h2 className="hero-hello">Hello</h2>
            <p className="hero-im">I&apos;m</p>
          </div>
          <p className="scroll-text">Scroll to explore</p>
          <img src="/assets/images/img_rectangle_1.png" alt="Designer portfolio showcase" className="hero-image" />
        </div>
        <div className="hero-right">
          <div className="title-stack">
            <div className="title-bg-top"></div>
            <div className="title-text-container">
              <p className="title-product">{rolePrimary}</p>
              <div className="title-designer-section">
                <p className="title-designer">{roleSecondary}</p>
                <p className="title-nikita">{firstName}</p>
              </div>
            </div>
            <div className="title-bg-bottom"></div>
          </div>
          <p className="hero-description">{about}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;