import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login.tsx";
import VerifyEmail from "./pages/VerifyEmail.tsx";

import ProtectedRoute from "./utils/ProtectedRoute.tsx";
import { AuthProvider } from "./utils/AuthContext.tsx";

import Signup from "./pages/Signup.tsx";

import RequireSubscription from "./utils/RequireSubscription.tsx";
import Pricing from "./components/Pricing.tsx";
import Home from "./pages/Home.tsx";

// Import Sales Tracker pages

// import Profile from "./pages/Profile";

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* Public routes without sidebar layout */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        {/* Add this route */}
        {/* Protected routes with sidebar layout */}

        <Route element={<ProtectedRoute />}>
          {/* ✅ Allow access to subscription pages without payment */}
          <Route path="/pricing" element={<Pricing />} />

          {/* ✅ Paid-only routes */}
          <Route element={<RequireSubscription />}>
            {/* <Route path="/categories" element={<Categories />} />
              <Route path="/analytics" element={<Analytics />} /> */}
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
};

export default App;
