import React, { createContext, useContext, useEffect, useState } from "react";

import { loginUser } from "../api/api";
import type { AuthContextType, LoginCredentials } from "../types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [hostId, setHostId] = useState<string | null>(null);
  const [hostName, setHostName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing authentication on mount
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const storedHostId = localStorage.getItem("hostId");
    const storedHostName = localStorage.getItem("hostName");

    if (token && storedHostId) {
      setAccessToken(token);
      setHostId(storedHostId);
      setHostName(storedHostName);
      setIsAuthenticated(true);
    }

    setLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await loginUser(credentials);
      console.log("response ---------------", response);
      // Store in localStorage
      localStorage.setItem("accessToken", response.accessToken);
      localStorage.setItem("hostId", response.host?.id);
      localStorage.setItem("hostName", response.host.name);

      // Update state
      setAccessToken(response.accessToken);
      setHostId(response.host?.id);
      setHostName(response.host?.name);
      setIsAuthenticated(true);
    } catch (error) {
      // Clear any existing auth data
      logout();
      throw error;
    }
  };

  const logout = () => {
    // Clear localStorage
    localStorage.removeItem("accessToken");
    localStorage.removeItem("hostId");
    localStorage.removeItem("hostName");

    // Clear state
    setAccessToken(null);
    setHostId(null);
    setHostName(null);
    setIsAuthenticated(false);
  };

  const value: AuthContextType = {
    isAuthenticated,
    accessToken,
    hostId,
    hostName,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
