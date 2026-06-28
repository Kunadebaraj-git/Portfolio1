import React, { useState } from 'react';

const SystemStatus = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className="neon-card system-status-widget"
      onClick={() => setIsExpanded(!isExpanded)}
      style={{
        position: 'fixed',
        top: '4.5rem', // below navbar
        right: '1rem',
        zIndex: 900,
        padding: '0.5rem 0.75rem',
        fontSize: '11px',
        fontFamily: "'Share Tech Mono', monospace",
        cursor: 'pointer',
        maxWidth: isExpanded ? '200px' : '110px',
        transition: 'all 0.3s ease',
        userSelect: 'none',
        backgroundColor: 'rgba(8, 8, 16, 0.95)'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: isExpanded ? '1px dashed var(--neon-cyan)' : 'none',
        paddingBottom: isExpanded ? '0.25rem' : '0',
        marginBottom: isExpanded ? '0.25rem' : '0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span className="status-dot"></span>
          <span style={{ color: 'var(--neon-cyan)', fontWeight: 'bold' }}>SYS_OK</span>
        </div>
        <span style={{ fontSize: '9px', color: 'rgba(0, 255, 240, 0.5)' }}>
          {isExpanded ? '[x]' : '[+]'}
        </span>
      </div>

      {/* Expanded Metrics Details */}
      {(isExpanded || window.innerWidth >= 768) && (
        <div 
          className="system-metrics-details"
          style={{
            display: isExpanded ? 'block' : 'none',
            color: 'var(--text-light)',
            lineHeight: '1.4'
          }}
        >
          <div>UPTIME: 43d 7h</div>
          <div>NODES: 128</div>
          <div>PING: 4ms</div>
          <div>AVAIL: 99.9%</div>
        </div>
      )}
      
      {/* Visual cue for mobile when collapsed */}
      {!isExpanded && (
        <div className="mobile-only-hint" style={{
          display: 'none',
          fontSize: '9px',
          color: 'rgba(255, 0, 255, 0.8)',
          textAlign: 'center',
          marginTop: '2px'
        }}>
          TAP TO VIEW
        </div>
      )}

      <style>{`
        /* Show expanded details by default on desktop, hide on mobile unless clicked */
        @media (min-width: 768px) {
          .system-status-widget {
            max-width: 180px !important;
            padding: 0.75rem 1rem !important;
          }
          .system-metrics-details {
            display: block !important;
          }
          .system-status-widget span:last-child {
            display: none !important; /* Hide collapse hint on desktop */
          }
        }
        @media (max-width: 767px) {
          .mobile-only-hint {
            display: block !important;
          }
          .system-status-widget {
            top: 4.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SystemStatus;
