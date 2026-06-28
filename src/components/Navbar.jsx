import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('status');

  const navItems = [
    { label: 'STATUS', href: '#status' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'ACHIEVEMENTS', href: '#achievements' },
    { label: 'CONTACT', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.querySelector(item.href));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navItems[i].label.toLowerCase());
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 999,
      background: 'rgba(8, 8, 16, 0.9)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid rgba(0, 255, 240, 0.2)',
      padding: '0.75rem 1.5rem',
      fontFamily: "'Share Tech Mono', monospace"
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo / Console Prompt */}
        <a href="#status" style={{
          color: 'var(--neon-cyan)',
          textDecoration: 'none',
          fontSize: '1.25rem',
          fontWeight: 'bold',
          textShadow: '0 0 8px rgba(0, 255, 240, 0.4)'
        }}>
          KUNA_DEBARAJ://PORTFOLIO
        </a>

        {/* Mobile menu button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'none',
            background: 'transparent',
            border: '1px solid var(--neon-cyan)',
            color: 'var(--neon-cyan)',
            padding: '0.25rem 0.5rem',
            cursor: 'pointer',
            fontSize: '1.25rem'
          }}
          className="mobile-nav-toggle"
        >
          {isOpen ? '[ X ]' : '[ = ]'}
        </button>

        {/* Desktop Navigation Links */}
        <div className={`nav-links-container ${isOpen ? 'open' : ''}`} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={activeSection === item.label.toLowerCase() ? 'nav-active' : ''}
              style={{
                color: 'var(--text-light)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                letterSpacing: '1px',
                transition: 'color 0.3s, text-shadow 0.3s',
                padding: '0.25rem 0.5rem'
              }}
            >
              [{item.label}]
            </a>
          ))}
          
          {/* GitHub Icon Link */}
          <a
            href="https://github.com/Kunadebaraj-git"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--neon-magenta)',
              textDecoration: 'none',
              marginLeft: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              fontSize: '1.2rem',
              transition: 'color 0.3s, text-shadow 0.3s'
            }}
            title="GitHub Profile"
            className="nav-github-link"
          >
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path>
            </svg>
          </a>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .mobile-nav-toggle {
            display: block !important;
          }
          .nav-links-container {
            display: none !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(8, 8, 16, 0.95);
            border-bottom: 1px solid var(--neon-cyan);
            padding: 1.5rem;
            gap: 1rem !important;
            align-items: flex-start !important;
          }
          .nav-links-container.open {
            display: flex !important;
          }
          .nav-github-link {
            margin-left: 0 !important;
            margin-top: 0.5rem;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
