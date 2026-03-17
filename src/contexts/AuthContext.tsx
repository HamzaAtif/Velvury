import React, { createContext, useContext, useState, useCallback } from 'react';

interface User {
  name: string;
  email: string;
  phone: string;
}

interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
  items: number;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => void;
  register: (name: string, email: string, phone: string, password: string) => void;
  logout: () => void;
  orders: Order[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_ORDERS: Order[] = [
  { id: 'VLV-20260301', date: '2026-03-01', total: 11498, status: 'Delivered', items: 2 },
  { id: 'VLV-20260215', date: '2026-02-15', total: 6999, status: 'In Transit', items: 1 },
  { id: 'VLV-20260120', date: '2026-01-20', total: 4500, status: 'Delivered', items: 1 },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((_email: string, _password: string) => {
    setUser({ name: 'Ayesha Khan', email: _email, phone: '+92 300 1234567' });
  }, []);

  const register = useCallback((name: string, email: string, phone: string, _password: string) => {
    setUser({ name, email, phone });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, register, logout, orders: user ? MOCK_ORDERS : [] }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
