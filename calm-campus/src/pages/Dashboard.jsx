import React, { useState } from "react";
import SurveyResultCard from "../components/SurveyResultCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const { user } = useAuth();
  const [nextSession] = useState({
    title: "Stress Management 1:1 Session",
    time: "Tomorrow, 5:00 PM",
    mode: "Google Meet (Demo)",
  });

  return (
    <div className="page">
      <h1>Dashboard</h1>
      {user && (
        <div className="card" style={{ marginBottom: "16px" }}>
          <h3>Student Profile</h3>
          <p>Name: {user.name}</p>
          <p>Age: {user.age}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
      <div className="grid-2">
        <SurveyResultCard />
        <div className="card">
          <h3>Your next session</h3>
          <p>{nextSession.title}</p>
          <p>{nextSession.time}</p>
          <p>{nextSession.mode}</p>
          <p className="small-text">
            This is demo data to illustrate booked sessions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;