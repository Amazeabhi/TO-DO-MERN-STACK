import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Login.css'; // reuse same styles

const Success = ({ message = "Your password has been reset successfully!" }) => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="login-container">
        <div className="login-content">
          <h1>Success 🎉</h1>
          <p style={{ color: "lightgreen", marginBottom: "20px" }}>
            {message}
          </p>
          <button
            onClick={() => navigate('/login')}
            className="forgot-password"
          >
            Go to Login
          </button>
        </div>
      </div>
    </>
  );
};

export default Success;
