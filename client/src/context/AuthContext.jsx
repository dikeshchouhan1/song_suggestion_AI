import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    // Check for persisted user on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('songpulse_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (userData) => {
        // Simulate API call
        setTimeout(() => {
            const mockUser = { name: 'Music Fan', avatar: 'https://placehold.co/100x100/7c3aed/white?text=MF', ...userData };
            setUser(mockUser);
            localStorage.setItem('songpulse_user', JSON.stringify(mockUser));
            setIsLoginOpen(false);
        }, 1000);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('songpulse_user');
    };

    const openLogin = () => setIsLoginOpen(true);
    const closeLogin = () => setIsLoginOpen(false);

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoginOpen, openLogin, closeLogin }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
