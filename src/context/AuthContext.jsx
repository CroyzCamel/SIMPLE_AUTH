import React, { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export function AuthProvider ({ children })  {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    const login = (username) => {
        setIsLoggedIn(true);
        setUser(username);
        navigate('/dashboard');
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
        navigate('/');
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
            {children}
        </AuthContext.Provider >
    );
};

export const userAuth = () => {
    return useContext(AuthContext);
}