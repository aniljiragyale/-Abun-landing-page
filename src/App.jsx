import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import ContentSample from './components/ContentSample';
import Integrations from './components/Integrations';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Auth from './components/Auth';
import ArticleDetail from './components/ArticleDetail';
import './App.css';

function App() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="app">
      <Navbar onLoginClick={() => setAuthOpen(true)} />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <ContentSample />
        <Integrations />
        <Testimonials />
        <Pricing />
        <CTA />
        <ArticleDetail />
      </main>
      <Footer />
      <Auth isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}

export default App;
