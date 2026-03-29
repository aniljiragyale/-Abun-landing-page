import React, { useRef, useEffect, useState } from 'react';
import './Features.css';

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#4ade80',
    title: 'BlogAgent Framework™',
    desc: 'Proprietary AI system that researches the web in real-time to craft articles powered by the latest facts, news, and accuracy — not hallucinations.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M8 11h6M11 8v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    color: '#22d3ee',
    title: 'AI Keyword Research',
    desc: 'Discover high-volume, low-competition keywords with real search volume stats. Abun analyzes SERP data to surface topics designed for maximum impact.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 12h6M9 16h6M9 8h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
    color: '#a78bfa',
    title: 'SEO-Optimized Content',
    desc: 'Every article meets Google\'s E-E-A-T guidelines — factual, plagiarism-free, with internal linking, metadata, and structure automatically handled.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    color: '#f59e0b',
    title: 'Auto-Publish',
    desc: 'Schedule and auto-publish content directly to WordPress, Webflow, Wix, or Shopify. Set it and forget it — consistent publishing on autopilot.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M7 8l3 3 2-2 3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#f43f5e',
    title: 'SERP Analysis',
    desc: 'Analyze top-ranking content from Google to understand what works. Abun reverse-engineers winning articles to create content that outranks competitors.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#22d3ee',
    title: 'Instant Indexing',
    desc: 'Uses Google Search Console API to submit articles for indexing immediately after publishing — getting your content ranked faster than ever.',
  },
];

const FeatureCard = ({ feature, index }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`feature-card glass-card ${visible ? 'visible' : ''}`}
      style={{ '--delay': `${index * 0.08}s`, '--accent': feature.color }}
    >
      <div className="feat-icon" style={{ color: feature.color }}>
        {feature.icon}
      </div>
      <h3 className="feat-title">{feature.title}</h3>
      <p className="feat-desc">{feature.desc}</p>
      <div className="feat-shine"></div>
    </div>
  );
};

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <div className="badge">Features</div>
          <h2 className="section-title">
            Everything you need to<br />
            <span className="gradient-text">dominate search results</span>
          </h2>
          <p className="section-desc">
            A complete AI-powered content pipeline — from keyword discovery to published, 
            ranking articles. No more juggling multiple tools.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
