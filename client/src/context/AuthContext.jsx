import React, { createContext, useState, useEffect, useContext } from 'react';
import { setAuthToken, api } from '../api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const token = localStorage.getItem('access');
            if (token) {
                setAuthToken(token);
                try {
                    const res = await api.get('/auth/user/');
                    setCurrentUser(res.data);
                } catch (error) {
                    console.error("Failed to fetch user", error);
                    localStorage.removeItem('access');
                    setAuthToken(null);
                }
            }
            setLoading(false);
        };
        loadUser();
    }, []);

    const loginUser = (userData, token) => {
        localStorage.setItem('access', token);
        setAuthToken(token);
        setCurrentUser(userData);
    };

    const logoutUser = () => {
        localStorage.removeItem('access');
        setAuthToken(null);
        setCurrentUser(null);
    };
    
    const updateUser = (userData) => {
        setCurrentUser(prevUser => ({...prevUser, ...userData}));
    };

    const value = {
        currentUser,
        loginUser,
        logoutUser,
        updateUser,
        isAuthenticated: !!currentUser,
        loading,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
