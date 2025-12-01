import React from 'react';
import { Navigate } from 'react-router-dom';
import { userAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {

    const { isLoggedIn } = userAuth();

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }
    return children
}