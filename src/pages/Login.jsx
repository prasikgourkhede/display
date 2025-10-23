import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sign In:', formData);
    navigate('/dashboard');
  };

  const goToSignUp = () => {
    navigate('/signup');
  };

  return (
    <div className="signin-container">
      <div className="signin-card">
        <div className="signin-header">
          <div className="logo">
            <span className="logo-icon">🌾</span>
            <h1>FarmPro</h1>
          </div>
          <p className="welcome-text">Welcome back</p>
        </div>

        <form onSubmit={handleSubmit} className="signin-form">
          <h2>Sign in to your account</h2>
          
          <div className="input-group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <button type="button" className="forgot-link">Forgot password?</button>
          </div>

          <button type="submit" className="signin-btn">
            Sign in
          </button>
        </form>

        <div className="signup-link">
          <p>Don't have an account? 
            <button type="button" className="link-btn" onClick={goToSignUp}>
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;