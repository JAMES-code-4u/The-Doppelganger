import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <nav style={styles.navbar}>
            <div style={styles.brand} onClick={() => navigate('/dashboard')}>
                <span style={styles.logoBracket}>[</span> DOPPELGANGER_CORE <span style={styles.logoBracket}>]</span>
            </div>
            <button onClick={handleLogout} style={styles.logoutBtn}>
                TERMINATE_SESSION
            </button>
        </nav>
    );
}

const styles = {
    navbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#121420',
        padding: '15px 40px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        boxSizing: 'border-box',
    },
    brand: {
        fontFamily: "'Orbitron', sans-serif",
        fontWeight: 'bold',
        fontSize: '1rem',
        letterSpacing: '2px',
        color: '#00f0ff',
        cursor: 'pointer',
    },
    logoBracket: {
        color: '#9d00ff',
    },
    logoutBtn: {
        background: 'transparent',
        border: '1px solid #ff3b30',
        color: '#ff3b30',
        padding: '8px 16px',
        borderRadius: '4px',
        fontSize: '0.75rem',
        fontFamily: "'Orbitron', sans-serif",
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    }
};