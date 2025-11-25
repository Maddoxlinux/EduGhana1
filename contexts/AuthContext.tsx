import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { api } from '../services/api';
import { MOCK_USERS } from '../services/mockData';

interface AuthContextType {
  user: User | null;
  login: (roleOrEmail: string, password?: string) => Promise<void>; // Modified signature
  logout: () => Promise<void>;
  isLoading: boolean;
  isDemoMode: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for active session on mount
  useEffect(() => {
    const initSession = async () => {
      if (isSupabaseConfigured) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const userProfile = await api.getCurrentUser(session.user.id);
          setUser(userProfile);
        }
      }
      setIsLoading(false);
    };

    initSession();

    // Listen for auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const userProfile = await api.getCurrentUser(session.user.id);
        setUser(userProfile);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const login = async (roleOrEmail: string, password?: string) => {
    setIsLoading(true);

    if (isSupabaseConfigured) {
      // Real Supabase Login
      // NOTE: For the demo buttons in Navbar, we can't do real passwordless login easily 
      // without actual accounts.
      // So if the input matches a Role (e.g. "SUPER_ADMIN"), we might trigger a demo flow 
      // IF logic dictates, but for "Real" supabase, we need email/pass.
      
      const { error } = await supabase.auth.signInWithPassword({
        email: roleOrEmail,
        password: password || 'password123', // Assumption for demo accounts
      });
      
      if (error) {
        alert("Login failed: " + error.message);
        setIsLoading(false);
        return;
      }
      // Auth state change listener handles the rest
    } else {
      // DEMO MODE LOGIN (Fallback)
      await new Promise(resolve => setTimeout(resolve, 600)); // Fake latency
      const mockUser = MOCK_USERS.find(u => u.role === roleOrEmail || u.email === roleOrEmail);
      if (mockUser) setUser(mockUser);
      setIsLoading(false);
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    } else {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, isDemoMode: !isSupabaseConfigured }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
