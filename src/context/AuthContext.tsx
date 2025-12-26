import type React from 'react';
import { createContext, useContext, useState, useEffect } from 'react';

import type {
  LoginCredentials,
  AuthResponse,
  RegistrationCredentials,
} from '../services/auth/authService';
import { authService } from '../services/auth/authService';

interface AuthContextType {
  user: AuthResponse['user'] | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  register: (credentials: RegistrationCredentials) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthResponse['user'] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = authService.getToken();
        if (token) {
          const userInfo = await authService.getUserInfo();
          if (userInfo.data) {
            setUser(userInfo.data);
          }
        }
      } catch (error) {
        console.error('Failed to intialize auth:', error);
        authService.logout();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    void initializeAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    console.log(credentials);
    const response = await authService.login(credentials);
    if (response.data) {
      setUser(response.data.user);
    }
  };

  const register = async (credentials: RegistrationCredentials) => {
    const response = await authService.register(credentials);
    if (response.error) {
      throw new Error('Error during registration');
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout: () => {
          logout();
        },
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  console.log(context);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
