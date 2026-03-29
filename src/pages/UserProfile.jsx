import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/UserProfile.css';

function UserProfile() {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    company: 'Tech Company Inc',
    role: 'Product Manager',
    phone: '+1 (555) 123-4567',
    joinDate: 'March 15, 2024'
  });

  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="user-profile-page">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> / <span>Profile</span>
      </nav>

      <section className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="Profile" />
          </div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p className="role">{user.role}</p>
            <p className="company">{user.company}</p>
          </div>
          <button 
            className="edit-btn"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? 'Save' : 'Edit Profile'}
          </button>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h2>Account Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <label>Email</label>
                <p>{user.email}</p>
              </div>
              <div className="info-item">
                <label>Phone</label>
                <p>{user.phone}</p>
              </div>
              <div className="info-item">
                <label>Company</label>
                <p>{user.company}</p>
              </div>
              <div className="info-item">
                <label>Role</label>
                <p>{user.role}</p>
              </div>
              <div className="info-item">
                <label>Member Since</label>
                <p>{user.joinDate}</p>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h2>Subscription</h2>
            <div className="subscription-card">
              <div className="plan-info">
                <h3>Professional Plan</h3>
                <p>$79/month</p>
              </div>
              <div className="plan-details">
                <p>Next billing date: <strong>April 28, 2024</strong></p>
                <p>Status: <span className="status active">Active</span></p>
              </div>
              <button className="upgrade-btn">Manage Subscription</button>
            </div>
          </div>

          <div className="profile-section">
            <h2>Security</h2>
            <div className="security-item">
              <h3>Password</h3>
              <p>Last changed 2 months ago</p>
              <button className="security-btn">Change Password</button>
            </div>
            <div className="security-item">
              <h3>Two-Factor Authentication</h3>
              <p>Not enabled</p>
              <button className="security-btn">Enable 2FA</button>
            </div>
          </div>

          <div className="profile-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item">
                <span>Logged in</span>
                <span className="time">Today at 2:45 PM</span>
              </div>
              <div className="activity-item">
                <span>Updated profile</span>
                <span className="time">March 20, 2024</span>
              </div>
              <div className="activity-item">
                <span>Upgraded to Professional</span>
                <span className="time">March 15, 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Link to="/" className="back-link">← Back to Home</Link>
    </div>
  );
}

export default UserProfile;
