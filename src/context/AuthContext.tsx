import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Order } from '../types';

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  orders: Order[];
};

const AuthContext = createContext<AuthContextType | null>(null);

const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    date: '2024-11-15',
    status: 'Delivered',
    items: [],
    total: 143,
  },
  {
    id: 'ORD-2024-002',
    date: '2024-12-02',
    status: 'Shipped',
    items: [],
    total: 87,
  },
  {
    id: 'ORD-2024-003',
    date: '2024-12-18',
    status: 'Processing',
    items: [],
    total: 220,
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('rethread_user');
      if (saved) setUser(JSON.parse(saved));
    } catch {}
  }, []);

  const login = async (email: string, _password: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const u: User = {
      id: 'u-001',
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      email,
      joinedAt: new Date().toISOString(),
    };
    setUser(u);
    localStorage.setItem('rethread_user', JSON.stringify(u));
    return true;
  };

  const register = async (name: string, email: string, _password: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const u: User = {
      id: 'u-' + Date.now(),
      name,
      email,
      joinedAt: new Date().toISOString(),
    };
    setUser(u);
    localStorage.setItem('rethread_user', JSON.stringify(u));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rethread_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, orders: mockOrders }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
