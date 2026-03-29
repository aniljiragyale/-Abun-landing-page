import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ServiceDetails.css';

function ServiceDetails() {
  return (
    <div className="service-details-page">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> / <span>Services</span>
      </nav>

      <section className="service-header">
        <h1>Our Services</h1>
        <p>Comprehensive solutions tailored to your business needs</p>
      </section>

      <section className="services-grid">
        <div className="service-card">
          <div className="service-icon">📊</div>
          <h3>Analytics & Reporting</h3>
          <p>Get detailed insights into your business performance with our advanced analytics dashboard.</p>
          <ul>
            <li>Real-time data tracking</li>
            <li>Custom reports</li>
            <li>Performance metrics</li>
          </ul>
          <button className="service-btn">Learn More</button>
        </div>

        <div className="service-card">
          <div className="service-icon">🔐</div>
          <h3>Security & Compliance</h3>
          <p>Enterprise-grade security with full compliance to industry standards.</p>
          <ul>
            <li>End-to-end encryption</li>
            <li>GDPR compliant</li>
            <li>Regular audits</li>
          </ul>
          <button className="service-btn">Learn More</button>
        </div>

        <div className="service-card">
          <div className="service-icon">🤝</div>
          <h3>Support & Training</h3>
          <p>Dedicated support team and comprehensive training programs for your team.</p>
          <ul>
            <li>24/7 support</li>
            <li>Video tutorials</li>
            <li>Expert consultation</li>
          </ul>
          <button className="service-btn">Learn More</button>
        </div>

        <div className="service-card">
          <div className="service-icon">⚙️</div>
          <h3>Integration Services</h3>
          <p>Seamless integration with your existing tools and workflows.</p>
          <ul>
            <li>API integration</li>
            <li>Custom connectors</li>
            <li>Webhook support</li>
          </ul>
          <button className="service-btn">Learn More</button>
        </div>

        <div className="service-card">
          <div className="service-icon">📈</div>
          <h3>Automation</h3>
          <p>Automate repetitive tasks and streamline your business processes.</p>
          <ul>
            <li>Workflow automation</li>
            <li>Task scheduling</li>
            <li>Process optimization</li>
          </ul>
          <button className="service-btn">Learn More</button>
        </div>

        <div className="service-card">
          <div className="service-icon">🌐</div>
          <h3>Cloud Solutions</h3>
          <p>Scalable cloud infrastructure for growing businesses.</p>
          <ul>
            <li>Multi-region deployment</li>
            <li>Auto-scaling</li>
            <li>Disaster recovery</li>
          </ul>
          <button className="service-btn">Learn More</button>
        </div>
      </section>

      <Link to="/" className="back-link">← Back to Home</Link>
    </div>
  );
}

export default ServiceDetails;
