import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config/api';

export default function Verify2FA() {
  const [emailOtp, setEmailOtp] = useState('');
  const [phoneOtp, setPhoneOtp] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  
  // Retrieve the userId passed from the Login screen
  const userId = location.state?.userId;

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      // 1. Fire the tokens directly to the backend verification matrix
      const response = await axios.post(`${API_BASE_URL}/api/auth/verify-2fa`, {
        userId,
        emailOTP: emailOtp,
        phoneOTP: phoneOtp
      });

      // 2. Save the secure session token into local memory
      localStorage.setItem('token', response.data.token);
      
      // 3. Clear authorization hurdles and jump straight to the dashboard!
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.error || "Verification sequence rejected.");
    }
  };

  return (
    <div style={styles.authWrapper}>
      <div style={styles.glowCentred}></div>
      <div style={styles.authCard}>
        <h2 style={styles.authTitle}>SECURITY CLEARANCE</h2>
        <p style={styles.authSub}>Dual-channel token verification protocol triggered.</p>
        
        <form onSubmit={handleVerify}>
          <div style={{ marginBottom: '20px' }}>
            <label style={styles.label}>EMAIL ONE-TIME PASSWORD</label>
            <input 
              type="text" 
              maxLength="6"
              value={emailOtp}
              onChange={(e) => setEmailOtp(e.target.value)}
              placeholder="••••••" 
              style={styles.otpInput}
              required
            />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={styles.label}>MOBILE ONE-TIME PASSWORD</label>
            <input 
              type="text" 
              maxLength="6"
              value={phoneOtp}
              onChange={(e) => setPhoneOtp(e.target.value)}
              placeholder="••••••" 
              style={styles.otpInput}
              required
            />
          </div>

          <button type="submit" style={styles.verifyBtn}>AUTHORIZE SESSION</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  authWrapper: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0b10',
    position: 'relative',
  },
  glowCentred: {
    position: 'absolute',
    width: '350px',
    height: '350px',
    background: 'radial-gradient(circle, #9d00ff 0%, transparent 70%)',
    opacity: '0.2',
    pointerEvents: 'none',
  },
  authCard: {
    background: '#121420',
    padding: '40px',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.05)',
    width: '100%',
    maxWidth: '400px',
    boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
    textAlign: 'center',
  },
  authTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '1.3rem',
    letterSpacing: '2px',
    margin: '0 0 8px 0',
    color: '#fff'
  },
  authSub: {
    fontSize: '0.85rem',
    color: '#8a99ad',
    marginBottom: '30px',
  },
  label: {
    display: 'block',
    fontSize: '0.7rem',
    fontWeight: '600',
    letterSpacing: '1px',
    color: '#00f0ff',
    textAlign: 'left',
    marginBottom: '8px',
  },
  otpInput: {
    width: '100%',
    padding: '14px',
    backgroundColor: 'rgba(0,0,0,0.2)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '1.2rem',
    fontFamily: "'Orbitron', sans-serif",
    letterSpacing: '6px',
    textAlign: 'center',
    outline: 'none',
    boxSizing: 'border-box',
  },
  verifyBtn: {
    width: '100%',
    padding: '14px',
    background: 'transparent',
    color: '#00f0ff',
    border: '1px solid #00f0ff',
    borderRadius: '8px',
    fontFamily: "'Orbitron', sans-serif",
    fontWeight: 'bold',
    fontSize: '0.9rem',
    cursor: 'pointer',
    letterSpacing: '1.5px',
    transition: 'all 0.3s ease',
  }
};