// components/ProtectedRoute.jsx
import React from "react";
import { useAuth } from "../contexts/AuthContext";
import LoginPage from "../Registration/LoginPage.jsx"; // Your existing login component

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return children;
};

export default ProtectedRoute;
