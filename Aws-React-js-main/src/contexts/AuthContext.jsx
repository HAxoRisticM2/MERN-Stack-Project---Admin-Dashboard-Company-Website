// contexts/AuthContext.jsx - Updated version without getProfile call
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuthStatus = () => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    console.log("AuthContext - Token from localStorage:", token);
    console.log("AuthContext - User from localStorage:", userData);

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        console.log("AuthContext - Setting user:", user);
        setUser(user);
      } catch (error) {
        console.error("Error parsing user data:", error);
        // Clear invalid data
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
      }
    } else {
      // No token or user data found
      setUser(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    checkAuthStatus();

    // Add event listener to track storage changes
    const handleStorageChange = (e) => {
      console.log("Storage changed:", e.key, "new value:", e.newValue);
      if (e.key === "token" || e.key === "user") {
        checkAuthStatus();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const login = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);

      if (response.data.status === "success") {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));
        setUser(response.data.data.user);
        return { success: true };
      }
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.error ||
          error.response?.data?.message ||
          "Login failed",
      };
    }
  };

  // contexts/AuthContext.jsx
  const logout = async () => {
    try {
      // First, call the backend logout endpoint
      await authAPI.logout();

      // Then clear local storage
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);

      return { success: true, message: "Logged out successfully" };
    } catch (error) {
      console.error("Logout error:", error);

      // Even if backend logout fails, clear local storage
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);

      return {
        success: true,
        message: "Logged out successfully (local session cleared)",
      };
    }
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
