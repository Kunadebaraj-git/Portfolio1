import React from 'react';

const ResearchInterests = () => {
  const interests = [
    "Cloud Architecture",
    "Serverless Computing",
    "Scalable Web Applications",
    "DevOps",
    "Cloud Security",
    "Multi-Cloud Environments"
  ];

  return (
    <section id="research" className="section container">
      <h2 className="section-title">&gt; RESEARCH.INTERESTS</h2>
      
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        marginTop: '1rem'
      }}>
        {interests.map((interest, idx) => (
          <span 
            key={idx}
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: '1rem',
              border: '1px solid var(--neon-cyan)',
              color: 'var(--neon-cyan)',
              background: 'rgba(0, 255, 240, 0.05)',
              padding: '0.6rem 1.2rem',
              letterSpacing: '0.5px',
              textShadow: '0 0 5px rgba(0, 255, 240, 0.3)',
              boxShadow: '0 0 8px rgba(0, 255, 240, 0.1)',
              transition: 'all 0.25s ease',
              cursor: 'default'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(0, 255, 240, 0.15)';
              e.target.style.boxShadow = '0 0 15px rgba(0, 255, 240, 0.5)';
              e.target.style.borderColor = 'var(--neon-magenta)';
              e.target.style.color = 'var(--brute-white)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(0, 255, 240, 0.05)';
              e.target.style.boxShadow = '0 0 8px rgba(0, 255, 240, 0.1)';
              e.target.style.borderColor = 'var(--neon-cyan)';
              e.target.style.color = 'var(--neon-cyan)';
            }}
          >
            {interest}
          </span>
        ))}
      </div>
    </section>
  );
};

export default ResearchInterests;
