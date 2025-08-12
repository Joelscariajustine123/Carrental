import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';
import Loader from './Loader';

const ProtectedRoute = () => {
    const { isAuthenticated, currentUser, loading } = useAuth();

    if (loading) {
        return <Loader />;
    }

    if (isAuthenticated && currentUser?.is_owner) {
        return <Outlet />;
    }
    
    if (isAuthenticated && !currentUser?.is_owner) {
        alert("You do not have permission to access this page.");
        return <Navigate to="/" replace />;
    }
    
    // If not authenticated, show login popup or redirect
    // For this app, we assume they should be sent back to home
    return <Navigate to="/" replace />;
};

export default ProtectedRoute;
