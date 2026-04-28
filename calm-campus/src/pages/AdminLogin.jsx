import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import axios from "axios";

const AdminLogin = () => {
  const { isAdmin, adminLogin, adminLogout } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (isAdmin) {
      axios
        .get("http://localhost:5000/api/bookings")
        .then((res) => setBookings(res.data))
        .catch((err) => console.error(err));
    }
  }, [isAdmin]);

  if (isAdmin) {
    return (
      <div className="page">
        <h1>Admin Panel</h1>
        <div className="card">
          <h3>Recent Session Bookings (from MySQL)</h3>
          {bookings.length === 0 ? (
            <p className="small-text">No bookings yet.</p>
          ) : (
            <ul>
              {bookings.map((b) => (
                <li key={b.id}>
                  {b.student_name} booked "{b.session_title}" at {b.time_info}{" "}
                  (on {new Date(b.created_at).toLocaleString()})
                </li>
              ))}
            </ul>
          )}
          <p className="small-text">
            This data is fetched from the bookings table in the MySQL database.
          </p>
          <button className="btn-secondary" onClick={adminLogout}>
            Logout Admin
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page form-page">
      <div className="card form-card">
        <h2>Admin Login</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            adminLogin(username, password);
          }}
        >
          <label>
            Username
            <input
              type="text"
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              placeholder="admin123"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button type="submit" className="btn-primary">
            Login as Admin
          </button>
        </form>
        <p className="form-note">
          Demo credentials: username <b>admin</b>, password <b>admin123</b>.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;