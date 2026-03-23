import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="floating-shape shape1"></div>
      <div className="floating-shape shape2"></div>
      <div className="floating-shape shape3"></div>

      <h1 className="landing-title">Welcome to Auth App</h1>

      <div>
        <button className="landing-button" onClick={() => navigate('/login')}>
          Login
        </button>
        <button className="landing-button" onClick={() => navigate('/register')}>
          Register
        </button>
      </div>
    </div>
  );
};

export default Landing;
