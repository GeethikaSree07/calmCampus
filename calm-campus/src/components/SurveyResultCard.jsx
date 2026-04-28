import React from "react";
import { useSurvey } from "../context/SurveyContext.jsx";
import { Link } from "react-router-dom";

const SurveyResultCard = () => {
  const { score, status, hasCompleted } = useSurvey();

  if (!hasCompleted) {
    return (
      <div className="card">
        <h3>Your mental health status</h3>
        <p>You have not completed the quick survey yet.</p>
        <p>Go to Home to take the check-in.</p>
      </div>
    );
  }

  let badgeClass = "badge-ok";
  if (score > 10 && score <= 17) badgeClass = "badge-mild";
  if (score > 17) badgeClass = "badge-high";

  return (
    <div className="card">
      <h3>Your mental health status</h3>
      <div className={`status-badge ${badgeClass}`}>Score: {score}</div>
      <p>{status}</p>
      <div className="status-actions">
        <Link to="/resources" className="btn-secondary">
          View self-help resources
        </Link>
        <Link to="/sessions" className="btn-primary">
          Schedule a session
        </Link>
      </div>
    </div>
  );
};

export default SurveyResultCard;