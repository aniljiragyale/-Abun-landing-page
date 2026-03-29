import React, { useState } from 'react';
import './Pricing.css';

const plans = [
  {
    name: 'Free',
    price: { monthly: 0, annual: 0 },
    articles: '3 articles/mo',
    desc: 'Try Abun risk-free. No credit card required.',
    cta: 'Get Started Free',
    ctaStyle: 'ghost',
    features: [
      'AI Article Generation',
      'Keyword Research',
      'SEO Optimization',
      'Google Search Console',
      'HTML/Markdown Export',
    ],
    limited: ['3 articles/month', 'No auto-publish'],
  },
  {
    name: 'Basic',
    price: { monthly: 24, annual: 19 },
    articles: '20 articles/mo',
    desc: 'Perfect for bloggers and small websites.',
    cta: 'Start Basic',
    ctaStyle: 'ghost',
    features: [
      'Everything in Free',
      '1-Click WordPress Publishing',
      'Webflow & Wix Integration',
      'Auto-submit Google Indexing',
      'Content Calendar',
      'Internal Linking',
    ],
  },
  {
    name: 'Pro',
    price: { monthly: 49, annual: 39 },
    articles: '100 articles/mo',
    desc: 'For serious content marketers and agencies.',
    cta: 'Start Pro',
    ctaStyle: 'primary',
    popular: true,
    features: [
      'Everything in Basic',
      'Shopify Integration',
      'SERP-Based Title Ideas',
      'Bulk Article Generation',
      '50+ Language Support',
      'Priority Support',
      'Team Collaboration',
    ],
  },
  {
    name: 'Pro Max',
    price: { monthly: 149, annual: 119 },
    articles: '500 articles/mo',
    desc: 'For agencies and enterprises at scale.',
    cta: 'Start Pro Max',
    ctaStyle: 'ghost',
    features: [
      'Everything in Pro',
      'Unlimited keywords',
      'Advanced Analytics',
      'API Access (coming soon)',
      'Dedicated Account Manager',
      'Custom Integrations',
      'SLA Guarantee',
    ],
  },
];

const Pricing = () => {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-header">
          <div className="badge">Pricing</div>
          <h2 className="section-title">
            Simple, transparent<br />
            <span className="gradient-text">pricing for every stage</span>
          </h2>
          <p className="section-desc">
            Start free, scale as you grow. No hidden fees, no long-term contracts.
          </p>

          <div className="billing-toggle">
            <span className={!annual ? 'active' : ''}>Monthly</span>
            <button
              className={`toggle-btn ${annual ? 'on' : ''}`}
              onClick={() => setAnnual(!annual)}
            >
              <span className="toggle-knob"></span>
            </button>
            <span className={annual ? 'active' : ''}>
              Annual
              <span className="save-badge">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card glass-card ${plan.popular ? 'popular' : ''}`}
            >
              {plan.popular && (
                <div className="popular-badge">Most Popular</div>
              )}

              <div className="plan-header">
                <div className="plan-name">{plan.name}</div>
                <div className="plan-price">
                  <span className="price-currency">$</span>
                  <span className="price-amount">
                    {annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="price-period">/mo</span>
                </div>
                <div className="plan-articles">{plan.articles}</div>
                <p className="plan-desc">{plan.desc}</p>
              </div>

              <a
                href="#"
                className={plan.ctaStyle === 'primary' ? 'btn-primary plan-cta' : 'btn-ghost plan-cta'}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {plan.cta}
              </a>

              <div className="plan-features">
                {plan.features.map((f) => (
                  <div key={f} className="plan-feature">
                    <span className="feature-check">✓</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="pricing-note">
          All plans include a 7-day money-back guarantee. Prices shown in USD.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
