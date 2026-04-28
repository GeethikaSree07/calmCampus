import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // student login
  const login = (data) => {
    setUser({
      name: data.name,
      age: data.age,
      email: data.email,
    });
  };

  const logout = () => {
    setUser(null);
  };

  // ==== ADMIN PART STARTS HERE ====
  const [isAdmin, setIsAdmin] = useState(false);

  const adminLogin = (username, password) => {
    // demo only, no real security
    if (username === "admin" && password === "admin123") {
      setIsAdmin(true);
    } else {
      alert("Invalid admin credentials (try admin / admin123)");
    }
  };

  const adminLogout = () => setIsAdmin(false);
  // ==== ADMIN PART ENDS HERE ====

  const value = {
    user,
    isLoggedIn: !!user,
    login,
    logout,
    isAdmin,
    adminLogin,
    adminLogout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);