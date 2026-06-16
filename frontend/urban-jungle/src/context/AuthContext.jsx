import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import { useNavigate } from 'react-router-dom';
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const initAuth = async () => {
            try {
                const token = localStorage.getItem('token');
                if (token) {
                    const res = await authService.getCurrentUser();
                    if (res && res.data) {
                        setUser(res.data);
                    }
                }
            } catch (error) {
                console.log("Auth Init Error:", error);
                localStorage.removeItem('token');
                setUser(null);
                if (error.response && error.response.status === 404) {

                }
            } finally {
                setLoading(false);
            }
        }
        initAuth();
    }, []);

    const login = async (email, password) => {
        const res = await authService.login(email, password);
        if (res.data && res.data.accessToken) {
            localStorage.setItem('token', res.data.accessToken);
            setUser(res.data.user || { email });
        }
        return res;
    };

    const register = async (userData) => {
        const data = await authService.register(userData);
        return data;
    };

    const logout = async () => {
        await authService.logout();
        localStorage.removeItem('token');
        setUser(null);
        window.location.href = '/login';
    };

    const googleLogin = async (token) => {
        const res = await authService.googleLogin(token);
        if (res.data && res.data.accessToken) {
            localStorage.setItem('token', res.data.accessToken);
            setUser(res.data.user || { token });
        }
        return res;
    }

    const facebookLogin = async (accessToken, userID) => {
        const res = await authService.facebookLogin(accessToken, userID);
        if (res.data && res.data.accessToken) {
            localStorage.setItem('token', res.data.accessToken);
            setUser(res.data.user || { accessToken });
        }
        return res;
    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout, googleLogin, facebookLogin, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
