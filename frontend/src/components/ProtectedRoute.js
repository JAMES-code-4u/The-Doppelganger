import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
    const token = localStorage.getItem('token');
    
    // Redirect cleanly if cryptographic session signature is missing
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
}