import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="section container" style={{ paddingBottom: '3rem' }}>
      <h2 className="section-title">&gt; CONTACT.INIT</h2>
      
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '3rem',
        marginTop: '2rem'
      }}>
        {/* Neon Contact Info Card */}
        <div 
          className="neon-card"
          style={{
            width: '100%',
            maxWidth: '550px',
            background: 'rgba(8, 8, 16, 0.6)',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: '1.05rem',
            border: '1px solid var(--neon-cyan)',
            boxShadow: '0 0 15px rgba(0, 255, 240, 0.15)'
          }}
        >
          {/* Email */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--neon-magenta)' }}>📧</span>
            <a 
              href="mailto:kunadebarajaws@gmail.com" 
              style={{ color: 'var(--text-light)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--neon-cyan)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-light)'}
            >
              kunadebarajaws@gmail.com
            </a>
          </div>

          {/* LinkedIn */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--neon-magenta)' }}>🔗</span>
            <a 
              href="https://linkedin.com/in/kuna-debaraj" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: 'var(--text-light)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--neon-cyan)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-light)'}
            >
              linkedin.com/in/kuna-debaraj
            </a>
          </div>

          {/* GitHub */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--neon-magenta)' }}>🐙</span>
            <a 
              href="https://github.com/Kunadebaraj-git" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: 'var(--text-light)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--neon-cyan)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-light)'}
            >
              github.com/Kunadebaraj-git
            </a>
          </div>

          {/* Location */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--neon-magenta)' }}>📍</span>
            <span style={{ color: 'var(--text-light)' }}>Bhubaneswar, Odisha, India</span>
          </div>

          {/* Phone */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--neon-magenta)' }}>📞</span>
            <a 
              href="tel:+918249323090"
              style={{ color: 'var(--text-light)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--neon-cyan)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-light)'}
            >
              +91 82493 23090
            </a>
          </div>
        </div>

        {/* Brutalism Internship Opportunity CTA */}
        <div 
          className="brute-card"
          style={{
            width: '100%',
            maxWidth: '550px',
            background: 'var(--brute-yellow)',
            padding: '2rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            border: '3px solid var(--brute-black)',
            boxShadow: '5px 5px 0 var(--brute-black)'
          }}
        >
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '900',
            fontFamily: "'Share Tech Mono', monospace",
            color: 'var(--brute-black)',
            letterSpacing: '1px'
          }}>
            OPEN TO CLOUD & DEVOPS INTERNSHIP OPPORTUNITIES
          </h3>

          <a 
            href="mailto:kunadebarajaws@gmail.com" 
            className="brute-btn brute-btn-danger"
            style={{
              padding: '0.6rem 2rem',
              fontSize: '1rem',
              width: '100%',
              maxWidth: '250px'
            }}
          >
            [SEND EMAIL]
          </a>
        </div>

        {/* Footer */}
        <footer style={{
          marginTop: '4rem',
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: '0.9rem',
          color: 'var(--neon-cyan)',
          letterSpacing: '1px',
          textAlign: 'center',
          textShadow: '0 0 5px rgba(0, 255, 240, 0.3)',
          borderTop: '1px solid rgba(0, 255, 240, 0.2)',
          paddingTop: '2rem',
          width: '100%'
        }}>
          © 2026 KUNA DEBARAJ · BUILT FOR THE CLOUD
        </footer>
      </div>
    </section>
  );
};

export default Contact;
