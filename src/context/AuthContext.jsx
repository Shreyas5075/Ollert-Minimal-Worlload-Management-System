import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if there is an existing token in api client
    if (api.token) {
      // Try to fetch current user
      api.getMe()
        .then(userData => {
          setUser(userData);
        })
        .catch(err => {
          console.error("Failed to load user session", err);
          api.setToken(null);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setTimeout(() => setLoading(false), 0);
    }
  }, []);

  const login = async (email, password) => {
    const data = await api.login(email, password);
    const token = data.access_token || data.token; // Handle backend token field name
    api.setToken(token);
    
    // Fetch profile
    const userData = await api.getMe();
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    if (api.token) {
      await api.logout();
    }
    api.setToken(null);
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
