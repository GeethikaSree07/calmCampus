import React from "react";

const SessionCard = ({ session, onBook }) => {
  return (
    <div className="card session-card">
      <h3>{session.title}</h3>
      <p>Counselor: {session.counselor}</p>
      <p>Mode: {session.mode}</p>
      <p>Next slot: {session.time}</p>
      <button className="btn-primary" onClick={() => onBook(session)}>
        Book Slot
      </button>
    </div>
  );
};

export default SessionCard;