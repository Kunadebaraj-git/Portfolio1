import React from 'react';

const Hero = () => {
  return (
    <section 
      id="status" 
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '6rem 1.5rem 3rem 1.5rem',
        background: 'var(--bg-dark)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px dashed rgba(0, 255, 240, 0.2)'
      }}
    >
      <div style={{ zIndex: 10, maxWidth: '800px' }}>
        {/* Sub-badge at the top */}
        <div style={{
          display: 'inline-block',
          border: '1px solid var(--neon-magenta)',
          background: 'rgba(255, 0, 255, 0.1)',
          color: 'var(--brute-white)',
          padding: '0.35rem 0.75rem',
          fontSize: '0.8rem',
          fontFamily: "'Share Tech Mono', monospace",
          letterSpacing: '1px',
          marginBottom: '2rem',
          boxShadow: '0 0 10px rgba(255, 0, 255, 0.2)'
        }}>
          SYS_LOG: STATUS = ACTIVE // GRADE_A_93% // CGPA_9.23
        </div>

        {/* Glitching Title Name */}
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '900',
          lineHeight: '1',
          marginBottom: '1rem',
          fontFamily: "'Share Tech Mono', monospace",
          letterSpacing: '2px',
          display: 'block'
        }}>
          <span className="glitch-container">
            <span className="glitch-text" data-text="KUNA DEBARAJ">
              KUNA DEBARAJ
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: '1.25rem',
          color: 'var(--neon-cyan)',
          letterSpacing: '2px',
          marginBottom: '1.5rem',
          textShadow: '0 0 5px rgba(0, 255, 240, 0.3)'
        }}>
          CLOUD ENGINEER · AWS SPECIALIST · CS UNDERGRADUATE
        </p>

        {/* Badges Container */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '3rem',
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: '0.85rem'
        }}>
          <span style={{ color: 'var(--text-light)', borderRight: '1px solid rgba(0, 255, 240, 0.3)', paddingRight: '0.75rem' }}>
            🏆 TOP AWS PERFORMER 93%
          </span>
          <span style={{ color: 'var(--text-light)', borderRight: '1px solid rgba(0, 255, 240, 0.3)', paddingRight: '0.75rem' }}>
            🛰️ ISRO CHALLENGE 2026
          </span>
          <span style={{ color: 'var(--text-light)' }}>
            🎓 CGPA 9.23/10
          </span>
        </div>

        {/* CTA Buttons Row */}
        <div className="hero-ctas" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: '2.5rem',
          flexWrap: 'wrap'
        }}>
          {/* Button 1 */}
          <a href="#projects" className="brute-btn" style={{
            minWidth: '200px'
          }}>
            [EXPLORE PROJECTS]
          </a>

          {/* Button 2 with labels */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <span style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: '10px',
              color: 'var(--brute-yellow)',
              marginBottom: '0.25rem',
              letterSpacing: '1px'
            }}>
              LIMITED EDITION · NO REPRINTS · EVER.
            </span>
            <a 
              href="./resume.pdf" 
              download 
              className="brute-btn brute-btn-danger" 
              style={{
                minWidth: '200px'
              }}
            >
              [DOWNLOAD RESUME]
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 2.25rem !important;
          }
          p {
            font-size: 1rem !important;
          }
          .hero-ctas {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
