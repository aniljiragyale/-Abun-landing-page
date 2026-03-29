import React, { useState } from 'react';
import './ArticleList.css';

const ArticleList = ({ onSelectArticle }) => {
  const articles = [
    {
      id: 1,
      title: "15 Best Productivity Apps in 2025 (Tested & Ranked)",
      excerpt: "We tested 47 productivity apps so you don't have to. Here are the 15 that actually made us more productive — ranked by use case, price, and real-world results.",
      category: "Productivity",
      readTime: "17 min read",
      date: "Updated Jan 2025",
      image: "📊",
      wordCount: "4,230 words",
      featured: true
    },
    {
      id: 2,
      title: "Project Management Tools: Feature Comparison 2025",
      excerpt: "Deep dive into the top 10 project management platforms. We compared pricing, features, integrations, and user experience.",
      category: "Tools",
      readTime: "14 min read",
      date: "Updated Dec 2024",
      image: "📋",
      wordCount: "3,800 words",
      featured: false
    },
    {
      id: 3,
      title: "Remote Work Setup: Complete Tech Stack Guide",
      excerpt: "Build your ideal remote work environment with these essential tools and configurations that boost productivity and reduce distractions.",
      category: "Guide",
      readTime: "12 min read",
      date: "Updated Nov 2024",
      image: "💻",
      wordCount: "3,200 words",
      featured: false
    },
    {
      id: 4,
      title: "AI Tools for Content Creators: The 2025 Edition",
      excerpt: "Comprehensive guide to AI-powered tools that help creators write, design, and publish content 10x faster.",
      category: "AI",
      readTime: "18 min read",
      date: "Updated Jan 2025",
      image: "🤖",
      wordCount: "4,500 words",
      featured: true
    },
    {
      id: 5,
      title: "Time Tracking Apps That Actually Work",
      excerpt: "Stop wasting time on time tracking. We tested 15 apps to find which ones give you real insights without the overhead.",
      category: "Productivity",
      readTime: "9 min read",
      date: "Updated Oct 2024",
      image: "⏱️",
      wordCount: "2,800 words",
      featured: false
    }
  ];

  return (
    <div className="articles-container">
      <div className="articles-header">
        <h1>Articles & Guides</h1>
        <p>In-depth reviews, comparisons, and guides on productivity tools, workflows, and best practices.</p>
      </div>

      <div className="articles-grid">
        {articles.map((article) => (
          <div 
            key={article.id}
            className={`article-card ${article.featured ? 'featured' : ''}`}
            onClick={() => onSelectArticle(article)}
          >
            <div className="article-image">{article.image}</div>
            
            <div className="article-content">
              <div className="article-meta">
                <span className="category-badge">{article.category}</span>
                <span className="read-time">{article.readTime}</span>
              </div>
              
              <h2 className="article-title">{article.title}</h2>
              
              <p className="article-excerpt">{article.excerpt}</p>
              
              <div className="article-footer">
                <span className="article-date">{article.date}</span>
                <span className="article-words">{article.wordCount}</span>
              </div>
            </div>

            <div className="article-action">
              <span className="read-more">Read Article →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArticleList;
