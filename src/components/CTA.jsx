import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-orb cta-orb-1"></div>
      <div className="cta-orb cta-orb-2"></div>
      <div className="container">
        <div className="cta-inner">
          <div className="cta-label badge">Start Today</div>
          <h2 className="cta-title">
            Your competitors are already<br />
            <span className="gradient-text">using AI to rank above you.</span>
          </h2>
          <p className="cta-desc">
            Every day without Abun is a day your competitors steal your organic traffic. 
            Join 5,325+ smart marketers who've automated their content pipeline and are 
            watching their traffic compound month after month.
          </p>

          <div className="cta-perks">
            {['Free plan — no credit card', '3 articles/month on us', 'Upgrade anytime', '7-day money-back'].map(p => (
              <div key={p} className="cta-perk">
                <span className="cta-perk-icon">✓</span>
                {p}
              </div>
            ))}
          </div>

          <div className="cta-actions">
            <a href="#pricing" className="btn-primary cta-btn">
              Start Writing for Free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#features" className="btn-ghost">
              See All Features
            </a>
          </div>

          <div className="cta-metrics">
            {[
              { icon: '📈', val: '3x', label: 'Avg. traffic growth' },
              { icon: '⚡', val: '5 min', label: 'Article creation time' },
              { icon: '🌍', val: '50+', label: 'Languages supported' },
            ].map(m => (
              <div key={m.val} className="cta-metric">
                <span className="cta-metric-icon">{m.icon}</span>
                <span className="cta-metric-val gradient-text">{m.val}</span>
                <span className="cta-metric-label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
