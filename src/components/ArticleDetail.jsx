import React, { useState } from 'react';
import './ArticleDetail.css';

function ArticleDetail() {
  const [activeTab, setActiveTab] = useState('preview');
  const [expandedReview, setExpandedReview] = useState(null);

  const article = {
    title: "15 Best Productivity Apps in 2025 (Tested & Ranked)",
    date: "Updated Jan 2025",
    readTime: "4,230 words · 17 min read",
    excerpt: "We tested 47 productivity apps so you don't have to. Here are the 15 that actually made us more productive — ranked by use case, price, and real-world results.",
    content: [
      {
        number: 1,
        title: "Notion — Best All-in-One Workspace",
        description: "Notion continues to lead the workspace category in 2025 with its AI-powered features...",
        icon: "🗂️",
        fullContent: "Notion is an all-in-one workspace that combines notes, databases, wikis, and kanban boards. In 2025, it has introduced powerful AI-powered features that help teams collaborate seamlessly. With real-time collaboration, custom templates, and deep integrations, Notion remains the go-to choice for teams that want to keep everything in one place.\n\nKey Features:\n• AI-powered writing assistant\n• Real-time collaboration\n• Custom database views\n• Integration with 1000+ apps\n• Advanced formatting options\n\nPricing: Free, Plus ($10/month), Business ($20/month)"
      },
      {
        number: 2,
        title: "Linear — Best for Engineering Teams",
        description: "Linear has become the go-to issue tracker for fast-moving startups...",
        icon: "🚀",
        fullContent: "Linear is a modern issue tracker built for engineering teams who value speed and simplicity. It's designed from the ground up to be fast, with keyboard shortcuts, quick filters, and a beautiful interface that makes project management enjoyable.\n\nKey Features:\n• Lightning-fast performance\n• Keyboard-first navigation\n• Cycle-based planning\n• GitLab & GitHub integration\n• Team collaboration tools\n\nPricing: Free for small teams, Pro ($10/user/month)"
      }
    ]
  };

  return (
    <article className="article-detail">
      <div className="article-container">
        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            onClick={() => setActiveTab('preview')}
            className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
          >
            Preview
          </button>
          <button 
            onClick={() => setActiveTab('seo')}
            className={`tab-btn ${activeTab === 'seo' ? 'active' : ''}`}
          >
            📊 SEO
          </button>
          <button 
            onClick={() => setActiveTab('outline')}
            className={`tab-btn ${activeTab === 'outline' ? 'active' : ''}`}
          >
            🗂️ Outline
          </button>
        </div>

        {/* Preview Tab */}
        {activeTab === 'preview' && (
          <>
            <header className="article-header">
              <div className="article-meta">
                <span className="article-date">{article.date}</span>
                <span className="article-separator">·</span>
                <span className="article-readtime">{article.readTime}</span>
              </div>
              <h1 className="article-title">{article.title}</h1>
              <p className="article-excerpt">{article.excerpt}</p>
            </header>

            {/* Featured Image Placeholder */}
            <div className="article-featured-image">
              <div className="image-placeholder">
                <span style={{ fontSize: '3em', marginBottom: '10px' }}>📸</span>
                <span>Featured Image - 15 Productivity Apps</span>
              </div>
            </div>

            {/* Article Content */}
            <section className="article-body">
              <div className="article-list">
                {article.content.map((item) => (
                  <div key={item.number} className="list-item">
                    <div className="list-number">{item.icon}</div>
                    <div className="list-content">
                      <h2 className="list-title">{item.title}</h2>
                      <p className="list-description">{item.description}</p>
                      {expandedReview !== item.number && (
                        <button 
                          className="read-more-btn"
                          onClick={() => setExpandedReview(item.number)}
                        >
                          Read Full Review →
                        </button>
                      )}
                      
                      {/* Expanded Content */}
                      {expandedReview === item.number && (
                        <div className="expanded-review">
                          <div className="expanded-content">
                            {item.fullContent.split('\n').map((line, idx) => (
                              <p key={idx} className={line.startsWith('•') ? 'feature-item' : ''}>
                                {line}
                              </p>
                            ))}
                          </div>
                          <button 
                            className="close-review-btn"
                            onClick={() => setExpandedReview(null)}
                          >
                            Close
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Sidebar */}
            <aside className="article-sidebar">
              <div className="sidebar-box toc">
                <h3>Table of Contents</h3>
                <ul>
                  <li><a href="#notion">1. Notion — Best All-in-One Workspace</a></li>
                  <li><a href="#linear">2. Linear — Best for Engineering Teams</a></li>
                  <li><a href="#asana">3. Asana — Best for Project Management</a></li>
                  <li><a href="#monday">4. Monday.com — Best for Startups</a></li>
                  <li><a href="#more">5. More Apps...</a></li>
                </ul>
              </div>

              <div className="sidebar-box author">
                <h3>About the Author</h3>
                <div className="author-info">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=author" alt="Author" className="author-avatar" />
                  <div>
                    <p className="author-name">Sarah Chen</p>
                    <p className="author-bio">Productivity expert with 10+ years of experience testing tools</p>
                  </div>
                </div>
              </div>

              <div className="sidebar-box newsletter">
                <h3>Get Updates</h3>
                <p>Subscribe for new productivity reviews</p>
                <input type="email" placeholder="Your email" className="sidebar-input" />
                <button className="sidebar-btn">Subscribe</button>
              </div>
            </aside>
          </>
        )}

        {/* SEO Tab */}
        {activeTab === 'seo' && (
          <div className="tab-content">
            <h2>📊 SEO Analysis</h2>
            
            <div className="seo-grid">
              <div className="seo-card">
                <div className="seo-icon">📈</div>
                <h3>Keyword Density</h3>
                <p className="seo-value">2.3%</p>
                <p className="seo-desc">Primary keyword appears 2.3% of the time</p>
              </div>

              <div className="seo-card">
                <div className="seo-icon">🔤</div>
                <h3>Word Count</h3>
                <p className="seo-value">4,230</p>
                <p className="seo-desc">Comprehensive content length</p>
              </div>

              <div className="seo-card">
                <div className="seo-icon">⚡</div>
                <h3>Reading Level</h3>
                <p className="seo-value">8.2</p>
                <p className="seo-desc">Grade level - Easy to understand</p>
              </div>

              <div className="seo-card">
                <div className="seo-icon">🔗</div>
                <h3>Internal Links</h3>
                <p className="seo-value">12</p>
                <p className="seo-desc">Links to other articles</p>
              </div>

              <div className="seo-card">
                <div className="seo-icon">🖼️</div>
                <h3>Images</h3>
                <p className="seo-value">8</p>
                <p className="seo-desc">Optimized images with alt text</p>
              </div>

              <div className="seo-card">
                <div className="seo-icon">✅</div>
                <h3>Meta Tags</h3>
                <p className="seo-value">Complete</p>
                <p className="seo-desc">Title, description, and schema</p>
              </div>
            </div>

            <div className="seo-recommendations">
              <h3>Recommendations</h3>
              <ul>
                <li>✓ Great keyword integration throughout the article</li>
                <li>✓ Excellent word count for ranking</li>
                <li>⚠️ Add more subheadings to improve scannability</li>
                <li>⚠️ Consider adding FAQ schema markup</li>
              </ul>
            </div>
          </div>
        )}

        {/* Outline Tab */}
        {activeTab === 'outline' && (
          <div className="tab-content">
            <h2>🗂️ Article Outline</h2>
            
            <div className="outline-container">
              <div className="outline-item">
                <div className="outline-level-0">
                  <span className="outline-icon">📄</span>
                  <strong>15 Best Productivity Apps in 2025</strong>
                </div>
              </div>

              <div className="outline-item">
                <div className="outline-level-1">
                  <span className="outline-number">1.</span>
                  <span className="outline-icon">🗂️</span>
                  <span>Notion — Best All-in-One Workspace</span>
                </div>
                <div className="outline-level-2">Features overview</div>
                <div className="outline-level-2">Pricing & plans</div>
                <div className="outline-level-2">Pros and cons</div>
              </div>

              <div className="outline-item">
                <div className="outline-level-1">
                  <span className="outline-number">2.</span>
                  <span className="outline-icon">🚀</span>
                  <span>Linear — Best for Engineering Teams</span>
                </div>
                <div className="outline-level-2">Features overview</div>
                <div className="outline-level-2">Pricing & plans</div>
                <div className="outline-level-2">Pros and cons</div>
              </div>

              <div className="outline-item">
                <div className="outline-level-1">
                  <span className="outline-number">3.</span>
                  <span className="outline-icon">📋</span>
                  <span>Asana — Best for Project Management</span>
                </div>
              </div>

              <div className="outline-item">
                <div className="outline-level-1">
                  <span className="outline-number">4.</span>
                  <span className="outline-icon">🎯</span>
                  <span>Monday.com — Best for Startups</span>
                </div>
              </div>

              <div className="outline-item">
                <div className="outline-level-1">
                  <span className="outline-number">5-15.</span>
                  <span className="outline-icon">⭐</span>
                  <span>More Apps... (10 additional apps reviewed)</span>
                </div>
              </div>

              <div className="outline-item">
                <div className="outline-level-0">
                  <span className="outline-icon">✅</span>
                  <strong>Conclusion & Top Picks</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default ArticleDetail;
