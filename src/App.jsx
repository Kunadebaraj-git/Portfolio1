import React from 'react';
import Navbar from './components/Navbar';
import SystemStatus from './components/SystemStatus';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import ResearchInterests from './components/ResearchInterests';
import Contact from './components/Contact';

function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      {/* Global animated scanline overlays */}
      <div className="scanlines"></div>
      <div className="scanline-bar"></div>

      {/* Fixed Widgets */}
      <Navbar />
      <SystemStatus />

      {/* Main Single Page Sections */}
      <Hero />
      
      <main>
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <ResearchInterests />
        <Contact />
      </main>
    </div>
  );
}

export default App;
