import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, { email, password });
      alert(response.data.message);
      // Transfer identifying session index ahead of verification step
      navigate('/verify', { state: { userId: response.data.userId } });
    } catch (err) {
      alert(err.response?.data?.error || "Authentication module failure.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.authWrapper}>
      <div style={styles.glowCyan}></div>
      <div style={styles.authCard}>
        <h2 style={styles.authTitle}>ACCESS GATEWAY</h2>
        <p style={styles.authSub}>Provide structural vectors to initiate access profile.</p>
        
        <form onSubmit={handleLoginSubmit}>
          <div style={{ marginBottom: '20px', textAlign: 'left' }}>
            <label style={styles.label}>IDENTITY EMAIL</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@matrix.com" 
              required
              style={styles.textInput}
            />
          </div>

          <div style={{ marginBottom: '30px', textAlign: 'left' }}>
            <label style={styles.label}>ACCESS PHRASE</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••" 
              required
              style={styles.textInput}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.actionButton}>
            {loading ? "INITIALIZING SECURE LINK..." : "REQUEST ACCESS"}
          </button>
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
    overflow: 'hidden'
  },
  glowCyan: {
    position: 'absolute',
    width: '450px',
    height: '450px',
    background: 'radial-gradient(circle, rgba(0,240,255,0.15) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  authCard: {
    background: '#121420',
    padding: '45px',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.05)',
    width: '100%',
    maxWidth: '380px',
    boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
    textAlign: 'center',
  },
  authTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '1.4rem',
    letterSpacing: '3px',
    margin: '0 0 8px 0',
    background: 'linear-gradient(90deg, #00f0ff, #9d00ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  authSub: {
    fontSize: '0.8rem',
    color: '#8a99ad',
    marginBottom: '35px',
  },
  label: {
    display: 'block',
    fontSize: '0.7rem',
    fontWeight: '600',
    letterSpacing: '1.5px',
    color: '#00f0ff',
    marginBottom: '8px',
  },
  textInput: {
    width: '100%',
    padding: '14px',
    backgroundColor: 'rgba(0,0,0,0.25)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    boxSizing: 'border-box',
  },
  actionButton: {
    width: '100%',
    padding: '15px',
    background: 'linear-gradient(90deg, #00f0ff, #9d00ff)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontFamily: "'Orbitron', sans-serif",
    fontWeight: 'bold',
    fontSize: '0.9rem',
    cursor: 'pointer',
    letterSpacing: '2px',
    boxShadow: '0 4px 20px rgba(157,0,255,0.3)',
  }
};