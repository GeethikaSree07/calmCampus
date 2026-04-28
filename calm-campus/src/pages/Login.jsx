import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !age.trim() || !email.trim()) {
      setError("Please fill all fields.");
      return;
    }
    login({ name: name.trim(), age: age.trim(), email: email.trim() });
    navigate("/dashboard");
  };

  return (
    <div className="page form-page">
      <div className="card form-card">
        <h2>Student Login</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
            />
          </label>
          <label>
            Age
            <input
              type="number"
              placeholder="Enter your age"
              value={age}
              onChange={(e) => {
                setAge(e.target.value);
                setError("");
              }}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
            />
          </label>
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="btn-primary">
            Continue
          </button>
        </form>
        <p className="form-note">
          This is a demo login for project purposes only.
        </p>
      </div>
    </div>
  );
};

export default Login;