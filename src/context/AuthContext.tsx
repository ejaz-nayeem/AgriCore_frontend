"use client";
import { createContext, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';

interface User {
    username: string;
    role: 'ADMIN' | 'CUSTOMER';
}

interface AuthContextType {
    user: User | null;
    login: (access: string, refresh: string) => void;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = Cookies.get('access_token');
        if (token) {
            try {
                const decoded: any = jwtDecode(token);
                setUser({ username: decoded.username, role: decoded.role });
            } catch (e) {
                logout();
            }
        }
        setLoading(false);
    }, []);

    const login = (access: string, refresh: string) => {
        const decoded: any = jwtDecode(access);
        Cookies.set('access_token', access, { expires: 1, path: '/' });
        Cookies.set('user_role', decoded.role, { expires: 1, path: '/' });
        setUser({ username: decoded.username, role: decoded.role });
        window.location.href = decoded.role === 'ADMIN' ? '/admin/dashboard' : '/customer/dashboard';
    };

    const logout = () => {
        Cookies.remove('access_token', { path: '/' });
        Cookies.remove('user_role', { path: '/' });
        setUser(null);
        window.location.href = '/login';
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};


export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};