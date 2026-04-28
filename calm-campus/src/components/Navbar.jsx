import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { isLoggedIn, user, logout, isAdmin } = useAuth();
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="nav-brand">
          CalmCampus
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>
        {isLoggedIn && (
          <>
            <Link
              to="/dashboard"
              className={location.pathname === "/dashboard" ? "active" : ""}
            >
              Dashboard
            </Link>
            <Link
              to="/sessions"
              className={location.pathname === "/sessions" ? "active" : ""}
            >
              Sessions
            </Link>
            <Link
              to="/groups"
              className={location.pathname === "/groups" ? "active" : ""}
            >
              Support Groups
            </Link>
            <Link
              to="/resources"
              className={location.pathname === "/resources" ? "active" : ""}
            >
              Resources
            </Link>
          </>
        )}
      </div>

      <div className="nav-right">
        <Link
          to="/admin"
          className="btn-secondary"
          style={{ marginRight: "8px" }}
        >
          {isAdmin ? "Admin Panel" : "Admin"}
        </Link>

        {isLoggedIn ? (
          <>
            <span className="nav-user">
              Hi, {user?.name} ({user?.age})
            </span>
            <button className="btn-primary" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn-primary">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;