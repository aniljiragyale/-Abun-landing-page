import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const statsRef = useRef(null);

  const stats = [
    { value: '5,325+', label: 'Happy Users' },
    { value: '2.6B', label: 'AI Tokens Used' },
    { value: '50+', label: 'Languages' },
    { value: '1-Click', label: 'Publishing' },
  ];

  return (
    <section className="hero" id="home">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-orb hero-orb-3"></div>

      {/* Grid pattern */}
      <div className="hero-grid"></div>

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="badge animate-fade-up delay-1">
            <span className="badge-dot"></span>
            #1 AI SEO & Growth Marketing Toolkit
          </div>

          <h1 className="hero-title animate-fade-up delay-2">
            Write Less.<br />
            <span className="gradient-text">Rank More.</span><br />
            <span className="hero-title-sub">Grow Faster.</span>
          </h1>

          <p className="hero-desc animate-fade-up delay-3">
            Abun's AI creates Google-compliant, SEO-optimized content that ranks — 
            automatically. From keyword research to publishing, we handle the full pipeline 
            so you can focus on growing your business.
          </p>

          <div className="hero-ctas animate-fade-up delay-4">
            <a href="#pricing" className="btn-primary hero-cta-main">
              Start for Free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#how-it-works" className="btn-ghost">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M6.5 5.5L10.5 8L6.5 10.5V5.5Z" fill="currentColor"/>
              </svg>
              See How It Works
            </a>
          </div>

          <div className="hero-proof animate-fade-up delay-5">
            <div className="proof-avatars">
              {['#4ade80','#22d3ee','#a78bfa','#f59e0b','#f43f5e'].map((c, i) => (
                <div key={i} className="proof-avatar" style={{ background: c, zIndex: 5 - i }}>
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <div className="proof-text">
              <div className="proof-stars">{'★'.repeat(5)}</div>
              <span>Trusted by 5,325+ founders & SEO pros</span>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fade-up delay-3">
          <div className="hero-dashboard">
            {/* Mock dashboard UI */}
            <div className="dash-header">
              <div className="dash-dots">
                <span style={{ background: '#ff5f57' }}></span>
                <span style={{ background: '#ffbd2e' }}></span>
                <span style={{ background: '#28c940' }}></span>
              </div>
              <div className="dash-title">Abun Dashboard</div>
              <div className="dash-pill">Live</div>
            </div>

            <div className="dash-body">
              <div className="dash-sidebar">
                {['Dashboard', 'Keywords', 'Articles', 'Publish', 'Analytics'].map((item, i) => (
                  <div key={item} className={`dash-nav-item ${i === 2 ? 'active' : ''}`}>
                    <span className="dash-nav-icon">
                      {['⬛','🔍','📝','🚀','📊'][i]}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="dash-main">
                <div className="dash-card generate-card">
                  <div className="gen-label">AI Article Generator</div>
                  <div className="gen-keyword">
                    <span className="gen-keyword-tag">keyword:</span>
                    <span className="gen-keyword-value shimmer-text">best AI SEO tools 2025</span>
                    <span className="cursor-blink">|</span>
                  </div>
                  <div className="gen-progress">
                    <div className="gen-progress-bar">
                      <div className="gen-progress-fill"></div>
                    </div>
                    <span>Generating article... 78%</span>
                  </div>
                </div>

                <div className="dash-metrics">
                  {[
                    { label: 'SEO Score', value: '94', color: '#4ade80', unit: '/100' },
                    { label: 'Word Count', value: '3,240', color: '#22d3ee', unit: ' words' },
                    { label: 'Ranking', value: '#3', color: '#a78bfa', unit: ' SERP' },
                  ].map(m => (
                    <div key={m.label} className="metric-chip">
                      <div className="metric-val" style={{ color: m.color }}>
                        {m.value}<span className="metric-unit">{m.unit}</span>
                      </div>
                      <div className="metric-label">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="dash-article-preview">
                  <div className="article-line article-line-h1"></div>
                  <div className="article-line article-line-p"></div>
                  <div className="article-line article-line-p short"></div>
                  <div className="article-line article-line-h2"></div>
                  <div className="article-line article-line-p"></div>
                  <div className="article-line article-line-p medium"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="float-badge float-badge-1">
            <span>✅</span> Published to WordPress
          </div>
          <div className="float-badge float-badge-2">
            <span>🔥</span> Ranking #1 in 7 days
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="hero-stats-bar animate-fade-up delay-6">
        <div className="container">
          <div className="stats-row" ref={statsRef}>
            {stats.map((s, i) => (
              <React.Fragment key={s.label}>
                <div className="stat-item">
                  <div className="stat-value gradient-text">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
                {i < stats.length - 1 && <div className="stat-divider"></div>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
