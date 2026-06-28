import React, { useState, useEffect } from 'react';

const About = () => {
  const fullText = `Computer Science undergraduate at Aryan Institute of Engineering and Technology (BPUT). Recognized as Top Performer (93%) in AWS Cloud Computing training. Passionate about cloud architecture, serverless computing, and scalable web infrastructure. Selected for the prestigious ISRO Robotics Challenge 2026.`;

  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 20); // 20ms typing interval
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  return (
    <section id="about" className="section container">
      <h2 className="section-title">&gt; ABOUT.TXT</h2>
      
      <div className="neon-card" style={{
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '1.1rem',
        lineHeight: '1.8',
        background: '#04040a',
        padding: '2rem',
        border: '1px solid var(--neon-cyan)',
        boxShadow: '0 0 15px rgba(0, 255, 240, 0.15)'
      }}>
        {/* Terminal Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(0, 255, 240, 0.2)',
          paddingBottom: '0.75rem',
          marginBottom: '1.5rem',
          color: 'rgba(0, 255, 240, 0.6)',
          fontSize: '0.9rem'
        }}>
          <div>FILE: ABOUT_KUNA.TXT | TYPE: UTF-8 | READONLY</div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }}></span>
            <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }}></span>
            <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }}></span>
          </div>
        </div>

        {/* Typing Content */}
        <div style={{ color: 'var(--text-light)' }}>
          <span>{displayedText}</span>
          <span className="typing-cursor" style={{ marginLeft: '2px' }}>▌</span>
        </div>

        {/* Diagnostics block */}
        <div style={{
          marginTop: '2.5rem',
          fontSize: '0.85rem',
          color: 'rgba(0, 255, 240, 0.4)',
          borderTop: '1px dashed rgba(0, 255, 240, 0.2)',
          paddingTop: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <span>SYS.LOC // BHUBANESWAR, INDIA</span>
          <span>ROLE.STATUS // OPEN_TO_INTERNSHIPS</span>
          <span>COMPILER // REACT_VITE_SPA</span>
        </div>
      </div>
    </section>
  );
};

export default About;
