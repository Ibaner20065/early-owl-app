'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Placeholder user type
interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  // Placeholder functions - in a real app, these would interact with Firebase Auth
  const login = async (email: string, pass: string) => {
    setLoading(true);
    console.log(`Logging in with ${email}`);
    await new Promise(res => setTimeout(res, 1000)); // Simulate API call
    setUser({ uid: '123', email, displayName: email.split('@')[0] });
    setLoading(false);
  };

  const signup = async (email: string, pass: string) => {
    setLoading(true);
    console.log(`Signing up with ${email}`);
    await new Promise(res => setTimeout(res, 1000)); // Simulate API call
    setUser({ uid: '123', email, displayName: email.split('@')[0] });
    setLoading(false);
  };

  const logout = async () => {
    setLoading(true);
    console.log('Logging out');
    await new Promise(res => setTimeout(res, 500)); // Simulate API call
    setUser(null);
    setLoading(false);
  };

  const value = { user, loading, login, signup, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
