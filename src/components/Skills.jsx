import React from 'react';

const Skills = () => {
  const skillGroups = [
    {
      title: "CLOUD — AWS",
      skills: ["EC2", "S3", "VPC", "IAM", "Lambda", "RDS", "CloudWatch", "High-Level Architecture", "Billing & Pricing"]
    },
    {
      title: "CLOUD — AZURE (BASICS)",
      skills: ["Azure VMs", "Blob Storage", "Azure AD", "Azure Functions"]
    },
    {
      title: "LANGUAGES",
      skills: ["C", "JavaScript", "SQL"]
    },
    {
      title: "WEB",
      skills: ["HTML", "CSS", "Bootstrap"]
    },
    {
      title: "TOOLS",
      skills: ["Git", "GitHub", "Linux", "VS Code"]
    },
    {
      title: "CONCEPTS",
      skills: ["OOP", "DSA"]
    }
  ];

  return (
    <section id="skills" className="section container">
      <h2 className="section-title">&gt; SKILLS.SYS</h2>
      
      <div 
        className="grid"
        style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}
      >
        {skillGroups.map((group, idx) => (
          <div 
            key={idx} 
            className="neon-card" 
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '180px',
              border: '1px solid rgba(0, 255, 240, 0.3)'
            }}
          >
            <div>
              {/* Card Label Row */}
              <div style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '0.8rem',
                color: 'var(--neon-magenta)',
                letterSpacing: '1.5px',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{
                  display: 'inline-block',
                  width: '6px',
                  height: '6px',
                  backgroundColor: 'var(--neon-magenta)',
                  boxShadow: '0 0 6px var(--neon-magenta)'
                }}></span>
                {group.title}
              </div>

              {/* Skills container */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginTop: '0.5rem'
              }}>
                {group.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    style={{
                      fontFamily: "'Share Tech Mono', monospace",
                      fontSize: '0.75rem',
                      border: '1px solid var(--neon-cyan)',
                      color: 'var(--neon-cyan)',
                      background: 'rgba(0, 255, 240, 0.05)',
                      padding: '0.25rem 0.6rem',
                      letterSpacing: '0.5px',
                      textShadow: '0 0 3px rgba(0, 255, 240, 0.2)',
                      transition: 'all 0.2s ease',
                      cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(0, 255, 240, 0.18)';
                      e.target.style.boxShadow = '0 0 8px rgba(0, 255, 240, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(0, 255, 240, 0.05)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Aesthetic file bytes indicator */}
            <div style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: '9px',
              color: 'rgba(224, 247, 255, 0.2)',
              marginTop: '1rem',
              textAlign: 'right'
            }}>
              [SYS_LOAD: {(group.skills.length * 1.24).toFixed(2)} KB]
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
