import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/PricingDetails.css';

function PricingDetails() {
  return (
    <div className="pricing-details-page">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> / <span>Pricing Details</span>
      </nav>

      <section className="pricing-header">
        <h1>Pricing Plans</h1>
        <p>Choose the perfect plan for your needs</p>
      </section>

      <section className="pricing-grid">
        <div className="pricing-card">
          <h3>Starter</h3>
          <div className="price">$29<span>/month</span></div>
          <ul className="features-list">
            <li>✓ 10 GB Storage</li>
            <li>✓ Basic Analytics</li>
            <li>✓ Email Support</li>
            <li>✓ 5 Team Members</li>
            <li>✗ API Access</li>
            <li>✗ Advanced Reports</li>
          </ul>
          <button className="cta-btn">Get Started</button>
        </div>

        <div className="pricing-card featured">
          <div className="badge">Most Popular</div>
          <h3>Professional</h3>
          <div className="price">$79<span>/month</span></div>
          <ul className="features-list">
            <li>✓ 100 GB Storage</li>
            <li>✓ Advanced Analytics</li>
            <li>✓ Priority Support</li>
            <li>✓ 25 Team Members</li>
            <li>✓ API Access</li>
            <li>✓ Advanced Reports</li>
          </ul>
          <button className="cta-btn primary">Get Started</button>
        </div>

        <div className="pricing-card">
          <h3>Enterprise</h3>
          <div className="price">Custom</div>
          <ul className="features-list">
            <li>✓ Unlimited Storage</li>
            <li>✓ Custom Analytics</li>
            <li>✓ 24/7 Phone Support</li>
            <li>✓ Unlimited Team Members</li>
            <li>✓ Advanced API Access</li>
            <li>✓ Custom Reports</li>
          </ul>
          <button className="cta-btn">Contact Sales</button>
        </div>
      </section>

      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-item">
          <h4>Can I switch plans anytime?</h4>
          <p>Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
        </div>
        <div className="faq-item">
          <h4>Do you offer annual discounts?</h4>
          <p>Yes! Annual plans come with 20% discount. Contact sales for more details.</p>
        </div>
        <div className="faq-item">
          <h4>Is there a free trial?</h4>
          <p>Absolutely! Start with a 14-day free trial. No credit card required.</p>
        </div>
      </section>

      <Link to="/" className="back-link">← Back to Home</Link>
    </div>
  );
}

export default PricingDetails;
