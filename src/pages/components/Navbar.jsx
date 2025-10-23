import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <div className="logo-icon">🌱</div>
          <span className="logo-text">FarmConnect</span>
        </div>

        {/* Navigation Tabs */}
        <div className="nav-tabs">
          <button className="nav-tab" onClick={() => navigate('/')}>
            <span className="tab-icon">🏠</span>
            <span className="tab-text">Home</span>
          </button>
          
          <button className="nav-tab" onClick={() => navigate('/ai-plant')}>
            <span className="tab-icon">🤖</span>
            <span className="tab-text">AI Plant</span>
          </button>
          
          <button className="nav-tab" onClick={() => navigate('/auction')}>
            <span className="tab-icon">💰</span>
            <span className="tab-text">Auction</span>
          </button>
        </div>

        {/* Right Section */}
        <div className="nav-right">
          <button className="host-btn" onClick={() => navigate('/host')}>
            <span className="host-icon">🏡</span>
            <span className="host-text">Become a Host</span>
          </button>
          
          <div className="global-menu" onClick={() => navigate('/language')}>
            <span className="globe-icon">🌐</span>
          </div>
          
          <div className="user-menu" onClick={() => navigate('/profile')}>
            <div className="menu-icon">☰</div>
            <div className="user-avatar">
              <span className="avatar-icon">👤</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;