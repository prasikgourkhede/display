import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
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
    console.log('Sign Up:', formData);
    navigate('/dashboard');
  };

  const goToSignIn = () => {
    navigate('/signin');
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <div className="logo">
            <span className="logo-icon">🌾</span>
            <h1>FarmPro</h1>
          </div>
          <p className="create-account-text">Create your account</p>
        </div>

        <form onSubmit={handleSubmit} className="signup-form">
          <h2>Get started with FarmPro</h2>
          
          <div className="input-group">
            <label htmlFor="firstName">Full name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              required
            />
          </div>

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
              placeholder="Create a password"
              required
            />
          </div>

          <div className="terms-agreement">
            <label className="checkbox-label">
              <input type="checkbox" required />
              <span className="checkmark"></span>
              I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
            </label>
          </div>

          <button type="submit" className="signup-btn">
            Create account
          </button>
        </form>

        <div className="signin-link">
          <p>Already have an account?
            <button type="button" className="link-btn" onClick={goToSignIn}>
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;