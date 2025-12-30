import { createContext, useContext, useEffect, useState } from "react";
import { setupInterceptors } from "../api/api";

// Create authentication context
const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * 
 * Provides authentication state and functions to all child components.
 * Manages user login/logout and token storage in localStorage.
 */
export function AuthProvider({ children }) {
  // Get token from localStorage, or empty string if not found
  const savedToken = localStorage.getItem("token") || "";
  const [token, setToken] = useState(savedToken);

  // Get user from localStorage, or null if not found
  const savedUser = localStorage.getItem("user");
  const [user, setUser] = useState(savedUser ? JSON.parse(savedUser) : null);

  // Check if user is authenticated (has a token)
  const isAuthenticated = !!token;

  /**
   * Login function
   * Saves token and user info to localStorage and updates state
   */
  const login = ({ token, user }) => {
    // Save to localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    
    // Update state
    setToken(token);
    setUser(user);
  };

  /**
   * Logout function
   * Removes token and user info from localStorage and clears state
   */
  const logout = () => {
    // Remove from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    // Clear state
    setToken("");
    setUser(null);
  };

  // Setup axios interceptors when component mounts
  // This will automatically logout user if API returns 401 (unauthorized)
  useEffect(() => {
    setupInterceptors(logout);
  }, []);

  // Provide authentication values to all child components
  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * useAuth Hook
 * 
 * Custom hook to access authentication context in any component
 * Usage: const { user, login, logout, isAuthenticated } = useAuth();
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

