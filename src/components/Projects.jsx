import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "FloatChat",
      stack: ["React", "AI", "Data Visualization", "JavaScript"],
      description: "AI-powered conversational interface for global oceanographic ARGO float data. Futuristic ocean-themed UI with intelligent data visualization for researchers and students. Features natural language querying to fetch and visualize real-time sensor data (temperature, salinity, depth). Deployed on Render.",
      links: [
        {
          label: "LIVE DEMO ↗",
          href: "https://floatchat-jwfo.onrender.com",
          style: { background: 'var(--brute-yellow)', color: 'var(--brute-black)' }
        },
        {
          label: "VIEW CODE ↗",
          href: "https://github.com/Kunadebaraj-git/Floatchat",
          style: { background: 'var(--brute-black)', color: 'var(--brute-white)', borderColor: 'var(--brute-white)', boxShadow: '5px 5px 0 var(--neon-cyan)' }
        }
      ]
    },
    {
      title: "Employee Management System",
      stack: ["Python"],
      description: "An initial full-stack employee management project demonstrating backend logic, data handling, and system design fundamentals using Python.",
      links: [
        {
          label: "VIEW CODE ↗",
          href: "https://github.com/Kunadebaraj-git/employee-management-system",
          style: { background: 'var(--brute-black)', color: 'var(--brute-white)', borderColor: 'var(--brute-white)', boxShadow: '5px 5px 0 var(--neon-magenta)' }
        }
      ]
    }
  ];

  return (
    <section id="projects" className="section container">
      <h2 className="section-title">&gt; PROJECTS.LOG</h2>
      
      <div 
        className="grid grid-cols-1 md-grid-cols-2"
        style={{ gap: '2rem' }}
      >
        {projects.map((project, idx) => (
          <div 
            key={idx} 
            className="neon-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: 'rgba(8, 8, 16, 0.5)',
              border: '1px solid var(--neon-cyan)',
              padding: '2rem'
            }}
          >
            <div>
              {/* Project Title */}
              <h3 style={{
                fontSize: '1.4rem',
                color: 'var(--brute-white)',
                marginBottom: '1rem',
                fontFamily: "'Share Tech Mono', monospace",
                textShadow: '0 0 5px rgba(255, 255, 255, 0.2)'
              }}>
                {project.title}
              </h3>

              {/* Stack Badges */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '1.25rem'
              }}>
                {project.stack.map((badge, bIdx) => (
                  <span 
                    key={bIdx}
                    style={{
                      fontFamily: "'Share Tech Mono', monospace",
                      fontSize: '0.75rem',
                      background: 'var(--neon-purple)',
                      color: 'var(--brute-white)',
                      padding: '0.15rem 0.5rem',
                      letterSpacing: '0.5px'
                    }}
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Project Description */}
              <p style={{
                fontSize: '0.95rem',
                color: 'var(--text-light)',
                marginBottom: '2rem',
                lineHeight: '1.6'
              }}>
                {project.description}
              </p>
            </div>

            {/* Buttons row */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              marginTop: 'auto'
            }}>
              {project.links.map((link, lIdx) => (
                <a
                  key={lIdx}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brute-btn"
                  style={{
                    fontSize: '0.85rem',
                    padding: '0.5rem 1rem',
                    ...link.style
                  }}
                  onMouseEnter={(e) => {
                    // Custom hover overrides for dark brutalism buttons
                    if (link.style.background === 'var(--brute-black)') {
                      e.target.style.transform = 'translate(-2px, -2px)';
                      e.target.style.boxShadow = `7px 7px 0 ${link.style.boxShadow.split(' ').pop()}`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (link.style.background === 'var(--brute-black)') {
                      e.target.style.transform = 'none';
                      e.target.style.boxShadow = `5px 5px 0 ${link.style.boxShadow.split(' ').pop()}`;
                    }
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
