'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// Importing portfolio data directly
import portfolioData from '@/data/portfolio.json';

export default function Home() {
  return (
    <>
      <Navbar name={portfolioData.name} />
      <main className="main-container">
        <div className="content-wrapper">
          <Hero
            name={portfolioData.name}
            role={portfolioData.role}
            about={portfolioData.about}
          />
          <Projects projects={portfolioData.projects} />
          <Skills skills={portfolioData.skills} />
          <About
            currentRole={portfolioData.currentRole}
            experience={portfolioData.experience}
            highlights={portfolioData.highlights}
          />
          <Contact contact={portfolioData.contact} />
          <Footer contact={portfolioData.contact} />
        </div>
      </main>
    </>
  );
}