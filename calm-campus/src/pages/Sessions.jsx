import React, { useEffect, useState } from "react";
import axios from "axios";
import SessionCard from "../components/SessionCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Sessions = () => {
  const [sessions, setSessions] = useState([]);
  const [message, setMessage] = useState("");
  const { user } = useAuth();

 const API = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

useEffect(() => {
  axios
    .get(`${API}/api/sessions`)
    .then((res) => setSessions(res.data))
    .catch((err) => console.error(err));
}, []);

const handleBook = async (session) => {
  try {
    const res = await axios.post(`${API}/api/sessions/book`, {
      sessionId: session.id,
      studentName: user?.name || "Demo Student",
    });
      setMessage(
        `Booked: ${res.data.booking.title} - ${res.data.booking.time} (demo)`
      );
    } catch (err) {
      console.error(err);
      setMessage("Could not book session (demo).");
    }
  };

  return (
    <div className="page">
      <h1>Virtual Counseling Sessions</h1>
      <p className="page-subtitle">
        Sessions are loaded from the Node.js backend (demo).
      </p>
      <div className="grid-3">
        {sessions.map((s) => (
          <SessionCard key={s.id} session={s} onBook={handleBook} />
        ))}
      </div>
      {message && <p className="success-text">{message}</p>}
    </div>
  );
};

export default Sessions;