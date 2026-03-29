import React, { useRef, useEffect, useState } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Sarah K.',
    role: 'Founder, NutriTrack Blog',
    avatar: 'S',
    color: '#4ade80',
    stars: 5,
    text: "Abun completely changed how I approach SEO. I went from manually writing 2 posts a week to publishing 15 AI-generated articles monthly. My organic traffic tripled in 3 months.",
  },
  {
    name: 'Marcus T.',
    role: 'SEO Agency Owner',
    avatar: 'M',
    color: '#22d3ee',
    stars: 5,
    text: "We manage 40+ client websites. Abun handles content creation for all of them at a fraction of the cost. The WordPress auto-publish alone saves us 20+ hours a week.",
  },
  {
    name: 'Priya R.',
    role: 'E-commerce Founder, Shopify',
    avatar: 'P',
    color: '#a78bfa',
    stars: 5,
    text: "I was skeptical about AI content, but Abun's articles actually rank. We hit page 1 for 12 keywords in under 6 weeks. The Shopify integration is seamless.",
  },
  {
    name: 'James L.',
    role: 'SaaS Marketing Lead',
    avatar: 'J',
    color: '#f59e0b',
    stars: 5,
    text: "The keyword research tool alone is worth it. I discovered 200+ low-competition keywords I'd never found with SEMrush. Then Abun wrote articles for all of them automatically.",
  },
  {
    name: 'Elena M.',
    role: 'Travel Blogger',
    avatar: 'E',
    color: '#f43f5e',
    stars: 5,
    text: "I write in 3 languages and Abun handles all of them beautifully. The multilingual support is exceptional. My Italian travel blog finally competes with local sites.",
  },
  {
    name: 'David C.',
    role: 'Digital Marketing Consultant',
    avatar: 'D',
    color: '#22d3ee',
    stars: 5,
    text: "Built an entire content moat for my fintech client in 90 days. 300 articles, all optimized, all indexed. Abun's BlogAgent produces content that reads genuinely human.",
  },
];

const StarRating = ({ count }) => (
  <div className="stars">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="star">★</span>
    ))}
  </div>
);

const Testimonials = () => {
  const track1 = useRef(null);
  const track2 = useRef(null);

  const half = Math.ceil(testimonials.length / 2);
  const row1 = testimonials.slice(0, half);
  const row2 = testimonials.slice(half);

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="badge">Testimonials</div>
          <h2 className="section-title">
            Loved by 5,325+<br />
            <span className="gradient-text">content creators & marketers</span>
          </h2>
          <p className="section-desc">
            Real results from real users. No cherry-picked cases — just what happens when 
            AI-powered content meets smart SEO strategy.
          </p>
        </div>
      </div>

      {/* Marquee Row 1 */}
      <div className="marquee-wrapper">
        <div className="marquee-fade-left"></div>
        <div className="marquee-fade-right"></div>
        <div className="marquee-track" ref={track1}>
          {[...row1, ...row1].map((t, i) => (
            <div key={i} className="tcard glass-card" style={{ '--tcolor': t.color }}>
              <div className="tcard-top">
                <div className="tavatar" style={{ background: `color-mix(in srgb, ${t.color} 20%, var(--c-surface2))`, color: t.color }}>
                  {t.avatar}
                </div>
                <div className="tauthor">
                  <div className="tname">{t.name}</div>
                  <div className="trole">{t.role}</div>
                </div>
                <StarRating count={t.stars} />
              </div>
              <p className="ttext">{t.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 — reverse */}
      <div className="marquee-wrapper" style={{ marginTop: 16 }}>
        <div className="marquee-fade-left"></div>
        <div className="marquee-fade-right"></div>
        <div className="marquee-track marquee-reverse" ref={track2}>
          {[...row2, ...row2].map((t, i) => (
            <div key={i} className="tcard glass-card" style={{ '--tcolor': t.color }}>
              <div className="tcard-top">
                <div className="tavatar" style={{ background: `color-mix(in srgb, ${t.color} 20%, var(--c-surface2))`, color: t.color }}>
                  {t.avatar}
                </div>
                <div className="tauthor">
                  <div className="tname">{t.name}</div>
                  <div className="trole">{t.role}</div>
                </div>
                <StarRating count={t.stars} />
              </div>
              <p className="ttext">{t.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Aggregate rating */}
      <div className="container">
        <div className="rating-bar">
          <div className="rating-score">
            <span className="rating-num gradient-text">4.9</span>
            <div className="rating-stars">{'★★★★★'}</div>
            <span className="rating-label">Average Rating</span>
          </div>
          <div className="rating-divider"></div>
          <div className="rating-detail">
            {[['5 stars', 91], ['4 stars', 7], ['3 stars', 2]].map(([label, pct]) => (
              <div key={label} className="rating-row">
                <span className="rating-row-label">{label}</span>
                <div className="rating-bar-track">
                  <div className="rating-bar-fill" style={{ width: `${pct}%` }}></div>
                </div>
                <span className="rating-row-pct">{pct}%</span>
              </div>
            ))}
          </div>
          <div className="rating-divider"></div>
          <div className="rating-source">
            <div className="rating-count">5,325+</div>
            <div className="rating-source-label">Verified Reviews</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
