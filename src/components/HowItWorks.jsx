import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    step: '01',
    color: '#4ade80',
    icon: '🔍',
    title: 'Enter Your Keyword',
    desc: 'Type in any keyword or topic. Abun instantly researches search volume, competition, and SERP data to identify the best angle for your article.',
  },
  {
    step: '02',
    color: '#22d3ee',
    icon: '✨',
    title: 'AI Writes Your Article',
    desc: 'The BlogAgent Framework™ researches the web in real-time and crafts a 1,500–7,500 word article — factual, SEO-optimized, and human-like.',
  },
  {
    step: '03',
    color: '#a78bfa',
    icon: '📝',
    title: 'Review & Refine',
    desc: 'View your article in the built-in editor. The content comes with images, internal links, and metadata. Tweak to match your brand voice if needed.',
  },
  {
    step: '04',
    color: '#f59e0b',
    icon: '🚀',
    title: 'Publish & Rank',
    desc: 'One click publishes directly to WordPress, Webflow, Wix, or Shopify. Google indexing is submitted automatically to start ranking faster.',
  },
];

const HowItWorks = () => {
  return (
    <section className="hiw" id="how-it-works">
      <div className="hiw-bg-line"></div>
      <div className="container">
        <div className="section-header">
          <div className="badge">How It Works</div>
          <h2 className="section-title">
            From keyword to ranking<br />
            <span className="gradient-text">in under 5 minutes</span>
          </h2>
          <p className="section-desc">
            No complicated setup. No learning curve. Just enter a keyword and watch 
            Abun handle everything — research, writing, optimization, and publishing.
          </p>
        </div>

        <div className="hiw-steps">
          {steps.map((s, i) => (
            <div key={s.step} className="hiw-step" style={{ '--color': s.color, '--i': i }}>
              <div className="hiw-step-num" style={{ color: s.color, borderColor: `color-mix(in srgb, ${s.color} 25%, transparent)`, background: `color-mix(in srgb, ${s.color} 8%, transparent)` }}>
                {s.step}
              </div>

              {i < steps.length - 1 && (
                <div className="hiw-connector">
                  <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                    <path d="M0 10 Q50 0 100 10" stroke={`color-mix(in srgb, ${s.color} 30%, transparent)`} strokeWidth="1.5" fill="none" strokeDasharray="4 4"/>
                  </svg>
                </div>
              )}

              <div className="hiw-icon">{s.icon}</div>
              <h3 className="hiw-title">{s.title}</h3>
              <p className="hiw-desc">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="hiw-cta">
          <a href="#pricing" className="btn-primary">
            Start Writing for Free
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <p className="hiw-cta-note">No credit card required · Free plan available</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
