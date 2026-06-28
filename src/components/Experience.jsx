import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="section container">
      <h2 className="section-title">&gt; EXPERIENCE.LOG</h2>
      
      <div style={{
        position: 'relative',
        paddingLeft: '2rem',
        borderLeft: '2px solid var(--neon-cyan)',
        boxShadow: '-4px 0 10px rgba(0, 255, 240, 0.1)',
        marginLeft: '1rem',
        marginTop: '2rem',
        paddingBottom: '1rem'
      }}>
        {/* Glowing timeline dot */}
        <div style={{
          position: 'absolute',
          left: '-7px',
          top: '0px',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          backgroundColor: 'var(--bg-dark)',
          border: '2px solid var(--neon-cyan)',
          boxShadow: '0 0 8px var(--neon-cyan)'
        }}></div>

        {/* Timeline item body */}
        <div className="neon-card" style={{
          background: 'rgba(8, 8, 16, 0.4)',
          border: '1px solid rgba(0, 255, 240, 0.2)',
          padding: '1.75rem'
        }}>
          {/* Header Role & Company */}
          <h3 style={{
            fontSize: '1.25rem',
            color: 'var(--brute-white)',
            marginBottom: '0.5rem',
            fontFamily: "'Share Tech Mono', monospace"
          }}>
            &gt; CLOUD COMPUTING WITH AWS — INTERNSHALA ONLINE
          </h3>

          {/* Subheader Grade/Date */}
          <div style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: '0.85rem',
            color: 'var(--brute-yellow)',
            marginBottom: '1.25rem',
            letterSpacing: '1px'
          }}>
            ★ TOP PERFORMER | GRADE A | SCORE: 93% | JULY 2024
          </div>

          {/* Bullet Description */}
          <ul style={{
            listStyleType: 'none',
            paddingLeft: '0',
            fontSize: '0.95rem',
            lineHeight: '1.7',
            color: 'var(--text-light)'
          }}>
            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--neon-magenta)', marginRight: '0.5rem' }}>·</span>
              <span>6-week intensive: fundamental to advanced AWS concepts and architecture</span>
            </li>
            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--neon-magenta)', marginRight: '0.5rem' }}>·</span>
              <span>Hands-on: EC2, S3, VPC, IAM, Lambda, RDS, billing & pricing models</span>
            </li>
            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--neon-magenta)', marginRight: '0.5rem' }}>·</span>
              <span>Designed cloud architectures for scalability, high availability, cost optimization</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--neon-magenta)', marginRight: '0.5rem' }}>·</span>
              <span>Cross-platform awareness: Azure VMs, Blob Storage, Azure AD, Azure Functions</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
