import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, auth } from '../stores/user.ts'; // Örnek olarak Zustand'dan kullanıcı tipini alalım

interface AuthContextType {
    user: User | null;
    login: (username: string) => Promise<void>;
    logout: () => Promise<void>;
    isLoadingAuth: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isLoadingAuth, setIsLoadingAuth] = useState(false);
    const { user, setUser } = auth();

    // Sahte bir login fonksiyonu
    const login = async (username: string) => {
        setIsLoadingAuth(true);
        await new Promise(resolve => setTimeout(resolve, 1000)); // API gecikmesini simüle et
        const mockUser: User = { id: '123', username };
        setUser(mockUser);
        setIsLoadingAuth(false);
    };

    // Sahte bir logout fonksiyonu
    const logout = async () => {
        setIsLoadingAuth(true);
        await new Promise(resolve => setTimeout(resolve, 500)); // API gecikmesini simüle et
        setUser(null);
        setIsLoadingAuth(false);
    };

    const value = { user, login, logout, isLoadingAuth };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
