import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/BlogArticles.css';

function BlogArticles() {
  const [articles] = useState([
    {
      id: 1,
      title: 'Getting Started with Our Platform',
      excerpt: 'Learn the basics and set up your account in 5 minutes.',
      author: 'Sarah Johnson',
      date: 'March 25, 2024',
      category: 'Beginner',
      image: '📚'
    },
    {
      id: 2,
      title: 'Advanced Analytics: Unlock Your Data',
      excerpt: 'Discover powerful insights hidden in your data with our analytics tools.',
      author: 'Mike Chen',
      date: 'March 22, 2024',
      category: 'Advanced',
      image: '📊'
    },
    {
      id: 3,
      title: 'Best Practices for Team Collaboration',
      excerpt: 'Improve productivity with these tried and tested collaboration strategies.',
      author: 'Emma Wilson',
      date: 'March 20, 2024',
      category: 'Tips',
      image: '👥'
    },
    {
      id: 4,
      title: 'Security Checklist for Businesses',
      excerpt: 'Ensure your data is protected with our comprehensive security guide.',
      author: 'Alex Rodriguez',
      date: 'March 18, 2024',
      category: 'Security',
      image: '🔐'
    },
    {
      id: 5,
      title: 'API Integration Guide',
      excerpt: 'Connect our platform with your existing tools seamlessly.',
      author: 'Chris Lee',
      date: 'March 15, 2024',
      category: 'Developer',
      image: '⚙️'
    },
    {
      id: 6,
      title: 'Case Study: 300% ROI in 6 Months',
      excerpt: 'See how TechCorp increased productivity and reduced costs.',
      author: 'Lisa Martinez',
      date: 'March 12, 2024',
      category: 'Case Study',
      image: '📈'
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Beginner', 'Advanced', 'Tips', 'Security', 'Developer', 'Case Study'];
  
  const filteredArticles = selectedCategory === 'All' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  return (
    <div className="blog-page">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> / <span>Blog & Articles</span>
      </nav>

      <section className="blog-header">
        <h1>Blog & Articles</h1>
        <p>Stay updated with the latest insights and tips from our team</p>
      </section>

      <section className="blog-content">
        <div className="blog-sidebar">
          <div className="category-filter">
            <h3>Filter by Category</h3>
            <div className="category-list">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-box">
            <h3>Popular Tags</h3>
            <div className="tags">
              <span className="tag">analytics</span>
              <span className="tag">tutorial</span>
              <span className="tag">security</span>
              <span className="tag">integration</span>
              <span className="tag">automation</span>
              <span className="tag">best-practices</span>
            </div>
          </div>

          <div className="sidebar-box">
            <h3>Subscribe to Newsletter</h3>
            <input type="email" placeholder="Your email" className="email-input" />
            <button className="subscribe-btn">Subscribe</button>
          </div>
        </div>

        <div className="blog-articles">
          <div className="articles-count">
            Showing {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
          </div>

          <div className="articles-grid">
            {filteredArticles.map(article => (
              <article key={article.id} className="article-card">
                <div className="article-image">{article.image}</div>
                <div className="article-content">
                  <span className="category-badge">{article.category}</span>
                  <h2>{article.title}</h2>
                  <p className="excerpt">{article.excerpt}</p>
                  <div className="article-meta">
                    <span className="author">{article.author}</span>
                    <span className="date">{article.date}</span>
                  </div>
                  <Link to={`/article/${article.id}`} className="read-more">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Link to="/" className="back-link">← Back to Home</Link>
    </div>
  );
}

export default BlogArticles;
