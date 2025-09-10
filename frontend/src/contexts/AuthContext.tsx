import React, { createContext, useContext, useState, ReactNode } from 'react';
import apiService from '../services/api';

export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  specialty?: string; // for doctors
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole, additionalData?: any) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dummy users for demonstration
const dummyUsers: User[] = [
  {
    id: '1',
    email: 'patient@example.com',
    name: 'John Smith',
    role: 'patient',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
  },
  {
    id: '2',
    email: 'doctor@example.com',
    name: 'Dr. Sarah Johnson',
    role: 'doctor',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    specialty: 'Cardiology'
  },
  {
    id: '3',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg'
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    try {
      const response = await apiService.login(email, password);
      
      if (response.token && response.user) {
        // Store token in localStorage
        localStorage.setItem('token', response.token);
        
        // Set user in context
        setUser({
          id: response.user.id.toString(),
          email: response.user.email,
          name: response.user.name,
          role: response.user.role,
          avatar: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 50)}.jpg`
        });
        
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string, role: UserRole = 'patient', additionalData?: any): Promise<boolean> => {
    try {
      const response = await apiService.register({
        name,
        email,
        password,
        role,
        phone: additionalData?.phone || ''
      });
      
      if (response.userId) {
        // Registration successful, now login
        return await login(email, password, role);
      }
      return false;
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}