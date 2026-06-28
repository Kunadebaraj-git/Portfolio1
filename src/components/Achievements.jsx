import React from 'react';

const Achievements = () => {
  const achievements = [
    {
      title: "★ ISRO ROBOTICS CHALLENGE 2026 — NATIONAL LEVEL",
      role: "Selected Participant — GPS-Denied UAV Drone Project",
      bullets: [
        "Sensor fusion: IMU · Optical Flow · Barometric Altimeter",
        "Computer vision-based autonomous obstacle detection"
      ],
      organizer: "Organized by Indian Space Research Organisation",
      bg: "var(--brute-yellow)"
    },
    {
      title: "🏆 TOP PERFORMER — AWS TRAINING",
      role: "Cloud Computing with AWS · Internshala",
      details: "Grade A · 93% Score · July 2024",
      bg: "var(--brute-white)"
    },
    {
      title: "⚡ BPUT STATE LEVEL HACKATHON",
      role: "Selected for Grand Final Round",
      organizer: "Biju Patnaik University of Technology",
      bg: "var(--brute-yellow)"
    }
  ];

  return (
    <section id="achievements" className="section container">
      <h2 className="section-title">&gt; ACHIEVEMENTS.DAT</h2>
      
      <div 
        className="grid grid-cols-1 md-grid-cols-3"
        style={{ gap: '2rem' }}
      >
        {achievements.map((item, idx) => (
          <div 
            key={idx}
            className="brute-card"
            style={{
              background: item.bg,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '230px'
            }}
          >
            <div>
              {/* Achievement Header */}
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '900',
                marginBottom: '0.75rem',
                lineHeight: '1.4',
                fontFamily: "'Share Tech Mono', monospace"
              }}>
                {item.title}
              </h3>

              {/* Sub-details / Roles */}
              <div style={{
                fontSize: '0.9rem',
                fontWeight: '600',
                marginBottom: '0.75rem'
              }}>
                {item.role}
              </div>

              {/* Conditionally rendered details or bullets */}
              {item.details && (
                <div style={{
                  fontSize: '0.9rem',
                  fontFamily: "'Share Tech Mono', monospace",
                  fontWeight: 'bold',
                  marginTop: '0.5rem',
                  color: 'var(--brute-red)'
                }}>
                  {item.details}
                </div>
              )}

              {item.bullets && (
                <ul style={{
                  paddingLeft: '1rem',
                  fontSize: '0.85rem',
                  lineHeight: '1.5',
                  marginTop: '0.5rem',
                  listStyleType: 'square'
                }}>
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} style={{ marginBottom: '0.25rem' }}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Organizer Footer */}
            {item.organizer && (
              <div style={{
                fontSize: '0.75rem',
                fontFamily: "'Share Tech Mono', monospace",
                fontWeight: 'bold',
                marginTop: '1.5rem',
                borderTop: '1px solid var(--brute-black)',
                paddingTop: '0.5rem',
                textTransform: 'uppercase'
              }}>
                {item.organizer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
