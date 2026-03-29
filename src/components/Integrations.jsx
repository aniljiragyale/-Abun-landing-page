import React from 'react';
import './Integrations.css';

const integrations = [
  { name: 'WordPress', color: '#21759B', letter: 'W' },
  { name: 'Webflow', color: '#146EF5', letter: 'WF' },
  { name: 'Shopify', color: '#96BF48', letter: 'S' },
  { name: 'Wix', color: '#FAAD00', letter: 'WX' },
  { name: 'Google Search Console', color: '#4285F4', letter: 'G' },
  { name: 'Semrush', color: '#FF6900', letter: 'SR' },
];

const Integrations = () => {
  return (
    <section className="integrations" id="integrations">
      <div className="container">
        <div className="integrations-inner">
          <div className="int-content">
            <div className="badge">Integrations</div>
            <h2 className="section-title" style={{ textAlign: 'left', marginTop: 16 }}>
              Connect to your<br />
              <span className="gradient-text">favorite platforms</span>
            </h2>
            <p style={{ color: 'var(--c-text-muted)', lineHeight: 1.7, marginTop: 16, maxWidth: 420 }}>
              Abun plugs directly into the tools you already use. Publish to your CMS with one click, 
              sync with Google Search Console, and integrate with your existing workflow — no technical 
              setup required.
            </p>
            <div className="int-bullets">
              {['1-click publishing to all platforms', 'Auto-submit to Google indexing', 'Content calendar & scheduling', 'Download as HTML or Markdown'].map(b => (
                <div key={b} className="int-bullet">
                  <span className="bullet-check">✓</span>
                  {b}
                </div>
              ))}
            </div>
          </div>

          <div className="int-visual">
            <div className="int-hub">
              <div className="hub-center">
                <svg width="48" height="48" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="8" fill="url(#logoGrad2)"/>
                  <path d="M8 20L14 8L20 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 16H18" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="logoGrad2" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#4ade80"/>
                      <stop offset="1" stopColor="#22d3ee"/>
                    </linearGradient>
                  </defs>
                </svg>
                <span>abun</span>
              </div>
              {integrations.map((int, i) => {
                const angle = (i / integrations.length) * 360 - 90;
                const rad = angle * (Math.PI / 180);
                const r = 130;
                const x = 50 + r * Math.cos(rad);
                const y = 50 + r * Math.sin(rad);
                return (
                  <div
                    key={int.name}
                    className="hub-node"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      '--node-color': int.color,
                      animationDelay: `${i * 0.3}s`,
                    }}
                    title={int.name}
                  >
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: int.color }}>{int.letter}</span>
                  </div>
                );
              })}
              <svg className="hub-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                {integrations.map((int, i) => {
                  const angle = (i / integrations.length) * 360 - 90;
                  const rad = angle * (Math.PI / 180);
                  const r = 130;
                  const x = 50 + r * Math.cos(rad);
                  const y = 50 + r * Math.sin(rad);
                  return (
                    <line
                      key={i}
                      x1="50%" y1="50%"
                      x2={`${x}%`} y2={`${y}%`}
                      stroke={int.color}
                      strokeWidth="0.5"
                      strokeOpacity="0.25"
                      strokeDasharray="3 3"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
