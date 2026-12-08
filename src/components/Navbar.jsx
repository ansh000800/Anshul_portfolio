import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons';

/**
 * Sticky top navigation bar with active section indicator,
 * desktop links, resume button, and keyboard-accessible mobile drawer.
 */
export default function Navbar({ brand, navLinks, resume, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    firstMobileLinkRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleMobileNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="navbar-brand" aria-label={`${brand.name} — Back to top`}>
          <span className="navbar-monogram" aria-hidden="true">
            {brand.monogram}
          </span>
          <span>{brand.name}</span>
        </a>

        <nav className="navbar-right" aria-label="Primary navigation">
          <ul className="nav-links">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="nav-divider" aria-hidden="true" />

          <a
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm navbar-desktop-resume"
          >
            <span>{resume.label}</span>
            <ArrowUpRightIcon size={15} />
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </nav>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
        role="region"
        aria-label="Mobile navigation"
      >
        <ul className="mobile-nav-list">
          {navLinks.map((item, index) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  ref={index === 0 ? firstMobileLinkRef : undefined}
                  href={`#${item.id}`}
                  className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={handleMobileNavClick}
                >
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mobile-drawer-footer">
          <a
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={handleMobileNavClick}
          >
            <span>{resume.label}</span>
            <ArrowUpRightIcon size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
