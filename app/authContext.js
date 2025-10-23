"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("access_token");
      if (!token) {
        setIsAuthenticated(false);
        return;
      }
      try {
        const res = await fetch("https://api.onebrand.live/api/check_auth", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setIsAuthenticated(res.status === 200);
        // setIsAuthenticated(true); // Simplified for demo; replace with actual validation
      } catch {
        setIsAuthenticated(false);
      }
    };

    checkAuth();
    window.addEventListener("storage", checkAuth); // Listen for token changes in other tabs
    return () => window.removeEventListener("storage", checkAuth);
  }, []); // 👈 Keep empty dependency array for initial setup

  // Call this after successful login
  const login = (token) => {
    localStorage.setItem("access_token", token);
    setIsAuthenticated(true);
  };

  // Call this on logout
  const logout = () => {
    localStorage.removeItem("access_token");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
