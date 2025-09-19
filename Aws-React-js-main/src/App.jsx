import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "../src/contexts/AuthContext";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
// ✅ Website components
import Navigation from "./components/Navigation/Navigation";
import HeroSection from "./components/HeroSection/HeroSection";
import Footer from "./components/Footer/Footer";
import BackToTopButton from "./components/BackToTopButton/BackToTopButton";
import Contact from "./components/ContactSection/ContactSection";
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";
import FloatingShapes from "./components/FloatingGeometricShapes/FloatingGeometricShapes";
import Team from "./components/Team/Team";
import Portfolio from "./components/Portfolio/Portfolio";
import Testimonial from "./components/TestimonialSection/Testimonial";
import Services from "./components/Services/Services";
import { NotificationProvider } from "../src/contexts/NotificationContext";
import "../src/styles/notifications.css";
// ✅ Auth pages
import LoginPage from "./Registration/LoginPage";
import ForgotPasswordPage from "./Registration/ForgotPasswordPage";
import Admin from "./components/Admin/Admin";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <AuthProvider>
      {" "}
      {/* Wrap with AuthProvider */}
      <NotificationProvider>
        <Router>
          <div>
            {isLoading && (
              <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
            )}

            {!isLoading && <AppContent />}
          </div>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

// Create a separate component that can use useAuth
function AppContent() {
  const { isAuthenticated, loading } = useAuth();
  // Add this to your App.jsx or main component:
  useEffect(() => {
    let lastToken = localStorage.getItem("token");
    let lastUser = localStorage.getItem("user");

    const interval = setInterval(() => {
      const currentToken = localStorage.getItem("token");
      const currentUser = localStorage.getItem("user");

      if (currentToken !== lastToken || currentUser !== lastUser) {
        console.log("LocalStorage changed!");
        console.log("Token was:", lastToken, "now:", currentToken);
        console.log("User was:", lastUser, "now:", currentUser);
        lastToken = currentToken;
        lastUser = currentUser;
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  // ✅ Updated Protected Route using AuthContext
  // In App.jsx
  const PrivateRoute = ({ children }) => {
    const { isAuthenticated, loading, user } = useAuth(); // Get user too

    console.log("PrivateRoute - isAuthenticated:", isAuthenticated);
    console.log("PrivateRoute - loading:", loading);
    console.log("PrivateRoute - user:", user);
    console.log(
      "PrivateRoute - localStorage token:",
      localStorage.getItem("token")
    );

    if (loading) {
      return <div>Loading authentication...</div>;
    }

    return isAuthenticated ? children : <Navigate to="/admin-login" replace />;
  };

  return (
    <Routes>
      {/* Main Website Route */}
      <Route
        path="/"
        element={
          <>
            <FloatingShapes />
            <Navigation />
            <HeroSection />
            <Services />
            <Portfolio />
            <Testimonial />
            <Team />
            <Contact />
            <Footer />
            <BackToTopButton />
          </>
        }
      />

      {/* Auth Routes */}
      <Route path="/admin-login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Protected Admin Route */}
      <Route
        path="/admin-pannel"
        element={
          <PrivateRoute>
            <Admin />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
