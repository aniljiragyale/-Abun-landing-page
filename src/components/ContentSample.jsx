import React, { useState } from 'react';
import './ContentSample.css';

const sampleArticle = {
  keyword: 'best productivity apps 2025',
  title: '15 Best Productivity Apps in 2025 (Tested & Ranked)',
  seoScore: 94,
  wordCount: '4,230',
  readTime: '17 min',
  sections: [
    { type: 'h1', text: '15 Best Productivity Apps in 2025 (Tested & Ranked)' },
    { type: 'meta', text: 'Updated Jan 2025 · 4,230 words · 17 min read' },
    { type: 'p', text: 'We tested 47 productivity apps so you don\'t have to. Here are the 15 that actually made us more productive — ranked by use case, price, and real-world results.' },
    { type: 'h2', text: '1. Notion — Best All-in-One Workspace' },
    { type: 'p', text: 'Notion continues to lead the workspace category in 2025 with its AI-powered features...' },
    { type: 'h2', text: '2. Linear — Best for Engineering Teams' },
    { type: 'p', text: 'Linear has become the go-to issue tracker for fast-moving startups...' },
  ],
};

const ContentSample = () => {
  const [activeTab, setActiveTab] = useState('preview');

  return (
    <section className="content-sample" id="sample">
      <div className="container">
        <div className="section-header">
          <div className="badge">Content Quality</div>
          <h2 className="section-title">
            See what Abun actually<br />
            <span className="gradient-text">writes for you</span>
          </h2>
          <p className="section-desc">
            Not generic AI fluff. Abun researches the web in real-time to produce 
            articles that are factual, structured, and built to rank on Google.
          </p>
        </div>

        <div className="sample-wrapper">
          {/* Left: Input panel */}
          <div className="sample-input glass-card">
            <div className="input-label">🔍 Keyword Input</div>
            <div className="input-keyword">
              <span className="input-keyword-val">{sampleArticle.keyword}</span>
              <span className="cursor-blink">|</span>
            </div>

            <div className="input-settings">
              <div className="setting-row">
                <span className="setting-label">Article Length</span>
                <span className="setting-val">Long-form (4,000+ words)</span>
              </div>
              <div className="setting-row">
                <span className="setting-label">Tone</span>
                <span className="setting-val">Professional</span>
              </div>
              <div className="setting-row">
                <span className="setting-label">Language</span>
                <span className="setting-val">English (US)</span>
              </div>
              <div className="setting-row">
                <span className="setting-label">Auto-publish</span>
                <span className="setting-val setting-on">✓ WordPress</span>
              </div>
            </div>

            <button className="btn-primary generate-btn">
              Generate Article
              <span className="gen-spark">✨</span>
            </button>

            <div className="input-stats">
              <div className="istat">
                <div className="istat-val" style={{ color: 'var(--c-accent)' }}>{sampleArticle.seoScore}</div>
                <div className="istat-label">SEO Score</div>
              </div>
              <div className="istat">
                <div className="istat-val" style={{ color: 'var(--c-accent2)' }}>{sampleArticle.wordCount}</div>
                <div className="istat-label">Words</div>
              </div>
              <div className="istat">
                <div className="istat-val" style={{ color: 'var(--c-accent3)' }}>{sampleArticle.readTime}</div>
                <div className="istat-label">Read Time</div>
              </div>
            </div>
          </div>

          {/* Right: Article preview */}
          <div className="sample-output glass-card">
            <div className="output-tabs">
              {['preview', 'seo', 'outline'].map(tab => (
                <button
                  key={tab}
                  className={`output-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'preview' ? '📄 Preview' : tab === 'seo' ? '📊 SEO' : '🗂️ Outline'}
                </button>
              ))}
            </div>

            {activeTab === 'preview' && (
              <div className="article-content">
                {sampleArticle.sections.map((s, i) => (
                  <div key={i} className={`article-el article-${s.type}`}>
                    {s.text}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'seo' && (
              <div className="seo-panel">
                {[
                  { label: 'Title Tag', score: 100, note: 'Keyword in title ✓' },
                  { label: 'Meta Description', score: 95, note: 'Compelling + keyword ✓' },
                  { label: 'Heading Structure', score: 98, note: 'H1 > H2 > H3 ✓' },
                  { label: 'Keyword Density', score: 92, note: '1.4% — optimal range ✓' },
                  { label: 'Internal Links', score: 88, note: '6 internal links ✓' },
                  { label: 'Readability', score: 91, note: 'Grade 9 reading level ✓' },
                ].map(item => (
                  <div key={item.label} className="seo-row">
                    <div className="seo-info">
                      <span className="seo-lbl">{item.label}</span>
                      <span className="seo-note">{item.note}</span>
                    </div>
                    <div className="seo-bar-wrap">
                      <div className="seo-bar">
                        <div className="seo-bar-fill" style={{ width: `${item.score}%` }}></div>
                      </div>
                      <span className="seo-score" style={{ color: item.score > 90 ? 'var(--c-accent)' : 'var(--c-accent2)' }}>{item.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'outline' && (
              <div className="outline-panel">
                {[
                  { level: 'H1', text: '15 Best Productivity Apps in 2025' },
                  { level: 'H2', text: '1. Notion — Best All-in-One Workspace' },
                  { level: 'H3', text: 'Key Features' },
                  { level: 'H3', text: 'Pricing' },
                  { level: 'H2', text: '2. Linear — Best for Engineering Teams' },
                  { level: 'H3', text: 'Key Features' },
                  { level: 'H2', text: 'How We Tested These Apps' },
                  { level: 'H2', text: 'Comparison Table' },
                  { level: 'H2', text: 'Final Verdict' },
                ].map((item, i) => (
                  <div key={i} className={`outline-item outline-${item.level}`}>
                    <span className="outline-tag">{item.level}</span>
                    <span className="outline-text">{item.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSample;
