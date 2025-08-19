import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { JwtResponse, User } from './types';
import { login } from './api';

type AuthContextValue = {
	user: User | null;
	token: string | null;
	loginWithCredentials: (userName: string, userPassword: string) => Promise<void>;
	logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [user, setUser] = useState<User | null>(null);
	const [token, setToken] = useState<string | null>(null);

	useEffect(() => {
		const savedToken = localStorage.getItem('jwtToken');
		const savedUser = localStorage.getItem('authUser');
		if (savedToken) setToken(savedToken);
		if (savedUser) setUser(JSON.parse(savedUser));
	}, []);

	const loginWithCredentials = async (userName: string, userPassword: string) => {
		const response: JwtResponse = await login({ userName, userPassword });
		setUser(response.user);
		setToken(response.jwtToken);
		localStorage.setItem('jwtToken', response.jwtToken);
		localStorage.setItem('authUser', JSON.stringify(response.user));
	};

	const logout = () => {
		setUser(null);
		setToken(null);
		localStorage.removeItem('jwtToken');
		localStorage.removeItem('authUser');
	};

	const value = useMemo<AuthContextValue>(() => ({ user, token, loginWithCredentials, logout }), [user, token]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error('useAuth must be used within AuthProvider');
	return ctx;
}