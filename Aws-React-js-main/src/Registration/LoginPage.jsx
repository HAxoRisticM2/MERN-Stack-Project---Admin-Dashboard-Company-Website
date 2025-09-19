import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./LoginPage.css";
import { authAPI } from "../services/authAPI";
import { AuthProvider, useAuth } from "../../src/contexts/AuthContext";

const LoginPage = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await authAPI.login(credentials);
      console.log("Login response:", response.data);

      if (response.data.status === "success") {
        // Store token and user data
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));

        // DEBUG: Check what's actually stored
        console.log("Token stored:", localStorage.getItem("token"));
        console.log("User stored:", localStorage.getItem("user"));
        console.log("All localStorage:", localStorage);

        // Force reload to ensure AuthContext picks up the changes
        window.location.href = "/admin-pannel";
      }
    } catch (err) {
      // ... error handling
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-overlay">
      <div className="login-popup">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">Sign in to your account</p>

          {error && <div className="error-msg">❌ {error}</div>}

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={credentials.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={credentials.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <div className="login-links">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <div className="demo-hint">
            <p>Demo: admin@gmail.com / 123456</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
