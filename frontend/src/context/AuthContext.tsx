import React, { createContext, useContext, useState, useEffect } from 'react';
import { socket } from '../api/socket';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get('token');
    const urlUser = params.get('user');

    console.log('[AuthContext] useEffect running', { urlToken, urlUser, currentToken: token });

    if (urlToken && urlUser) {
      console.log('[AuthContext] Found token and user in URL, parsing...');
      try {
        const decodedUser = decodeURIComponent(urlUser);
        const parsedUser = JSON.parse(decodedUser);
        setToken(urlToken);
        setUser(parsedUser);
        localStorage.setItem('token', urlToken);
        localStorage.setItem('user', JSON.stringify(parsedUser));
        
        socket.auth = { token: urlToken };
        socket.connect();
        
        // Clean up URL
        window.history.replaceState({}, document.title, window.location.pathname);
        console.log('[AuthContext] Successfully set token from URL');
      } catch (e) {
        console.error('[AuthContext] Failed to parse user from URL. User string was:', urlUser, e);
        // Fallback: still log them in even if user parsing fails
        setToken(urlToken);
        localStorage.setItem('token', urlToken);
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } else {
      console.log('[AuthContext] No token in URL, checking localStorage. currentToken:', token);
      const storedUser = localStorage.getItem('user');
      const storedToken = localStorage.getItem('token');
      
      // FIX: use storedToken instead of token closure to prevent bugs during strict mode double invocation
      if (storedToken && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          setToken(storedToken);
          socket.auth = { token: storedToken };
          socket.connect();
          console.log('[AuthContext] Recovered session from localStorage');
        } catch (e) {
          console.error('[AuthContext] Failed to parse user from local storage');
        }
      } else {
         console.log('[AuthContext] No valid session in localStorage');
      }
    }
    setIsLoading(false);
  }, []); // FIX: Removed 'token' from dependency array to prevent infinite loops or race conditions on mount

  const login = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    
    socket.auth = { token: newToken };
    socket.connect();
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    socket.disconnect();
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token }}>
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
