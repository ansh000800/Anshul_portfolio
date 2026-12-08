import React from 'react';
import { portfolioData } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProjects from './components/FeaturedProjects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import SectionHeading from './components/SectionHeading';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

const SECTION_IDS = portfolioData.navigation.map((item) => item.id);

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [credentialsRef, credentialsVisible] = useScrollReveal();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        brand={portfolioData.brand}
        navLinks={portfolioData.navigation}
        resume={portfolioData.resume}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero
          hero={portfolioData.hero}
          resume={portfolioData.resume}
          socialLinks={portfolioData.socialLinks}
        />

        <About about={portfolioData.about} />

        <FeaturedProjects projects={portfolioData.projects} />

        <Experience experience={portfolioData.experience} />

        <Skills skills={portfolioData.skills} />

        <section
          id="education"
          ref={credentialsRef}
          className={`section section-divider reveal${credentialsVisible ? ' is-visible' : ''}`}
          aria-labelledby="education-heading"
        >
          <div className="container">
            <SectionHeading
              eyebrow={portfolioData.education.eyebrow}
              title={portfolioData.education.heading}
              subtitle={portfolioData.education.subtitle}
              headingId="education-heading"
            />

            <div className="credentials-grid">
              <Education degreeCard={portfolioData.education.degreeCard} />
              <Certifications certifications={portfolioData.education.certifications} />
            </div>
          </div>
        </section>

        <Contact
          contact={portfolioData.contact}
          socialLinks={portfolioData.socialLinks}
        />
      </main>

      <Footer
        brand={portfolioData.brand}
        footerNav={portfolioData.footerNavigation}
        socialLinks={portfolioData.socialLinks}
      />
    </>
  );
}
