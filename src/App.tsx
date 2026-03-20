import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import "./App.css";

// Auth Pages
import Register from "./auth/Register";
import Login from "./auth/Login";

// Dashboards
import AdminDashboard from "./admin/Pages/Dashboard";
import UserDashboard from "./user/Pages/Dashboard";


// ✅ Define User Type
type User = {
  role: "admin" | "user";
};

function App() {

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [showRegister, setShowRegister] = useState<boolean>(() => {
    const savedPage = localStorage.getItem("authPage");
    return savedPage === "register";
  });

  // ✅ Logout
  const handleLogout = (): void => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  return (
    <Router>

      {!currentUser ? (
        // 🔐 AUTH SECTION
        <div className="">
          {showRegister ? (
            <Register
              onSwitch={() => {
                setShowRegister(false);
                localStorage.setItem("authPage", "login");
              }}
            />
          ) : (
            <Login
              setCurrentUser={setCurrentUser}
              onSwitch={() => {
                setShowRegister(true);
                localStorage.setItem("authPage", "register");
              }}
            />
          )}
        </div>
      ) : (
        // 🔐 PROTECTED ROUTES
        <Routes>

          {/* ADMIN */}
          {currentUser.role === "admin" && (
            <>
              <Route
                path="/admin/*"
                element={<AdminDashboard handleLogout={handleLogout} />}
              />
              <Route path="*" element={<Navigate to="/admin" />} />
            </>
          )}

          {/* USER */}
          {currentUser.role === "user" && (
            <>
              <Route
                path="/user/*"
                element={<UserDashboard handleLogout={handleLogout} />}
              />
              <Route path="*" element={<Navigate to="/user" />} />
            </>
          )}

        </Routes>
      )}

    </Router>
  );
}

export default App;