import React from 'react';
import './Footer.css';

const footerLinks = {
  Product: ['Features', 'Pricing', 'How It Works', 'Integrations', 'Changelog', 'Roadmap'],
  Resources: ['Blog', 'Help Center', 'API Docs', 'Status', 'Affiliate Program'],
  Company: ['About', 'Careers', 'Press Kit', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="url(#footerLogo)"/>
                <path d="M8 20L14 8L20 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 16H18" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="footerLogo" x1="0" y1="0" x2="28" y2="28">
                    <stop stopColor="#4ade80"/>
                    <stop offset="1" stopColor="#22d3ee"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="footer-logo-text">abun</span>
            </a>
            <p className="footer-tagline">
              AI Content Writer that creates Valuable Content for your readers — 
              researched, optimized, and published automatically.
            </p>
            <div className="footer-socials">
              {['Twitter', 'LinkedIn', 'YouTube'].map(s => (
                <a key={s} href="#" className="social-link" aria-label={s}>
                  {s === 'Twitter' && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4l16 16M4 20L20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  )}
                  {s === 'LinkedIn' && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.8"/>
                      <path d="M7 10v7M7 7v.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                      <path d="M12 17v-4a2 2 0 014 0v4M12 10v7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                  )}
                  {s === 'YouTube' && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="5" width="20" height="14" rx="4" stroke="currentColor" strokeWidth="1.8"/>
                      <path d="M10 9l5 3-5 3V9z" fill="currentColor"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links-grid">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group} className="footer-link-group">
                <div className="footer-group-title">{group}</div>
                <ul>
                  {links.map(link => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <div className="newsletter-text">
            <div className="footer-group-title">Stay in the loop</div>
            <p>Get SEO tips, Abun updates, and content marketing insights weekly.</p>
          </div>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" className="newsletter-input" />
            <button className="btn-primary newsletter-btn">Subscribe</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Abun. All rights reserved.
          </p>
          <div className="footer-badges">
            <span className="footer-badge">🔒 SSL Secured</span>
            <span className="footer-badge">🌍 GDPR Compliant</span>
            <span className="footer-badge">⚡ 99.9% Uptime</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
