'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { getUserDataFromCookie } from '@/utils/clientCookies';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Read the cookie on initial mount (client side)
        const userData = getUserDataFromCookie();
        if (userData) {
            setUser(userData);
        }
        setLoading(false);
    }, []);

    const contextValue = {
        user,
        loading,
        isAuthenticated: !!user,
        setUser
    };

    if (loading) {
        return null;
    }

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};