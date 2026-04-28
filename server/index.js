const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MySQL connection (adjust user/password if needed)
const db = mysql.createPool({
  host: "localhost",
  user: "root",        // change if your MySQL user is different
  password: "root@1234",        // put your MySQL password here
  database: "calmcampus",
});

// test connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("MySQL connection error:", err);
  } else {
    console.log("Connected to MySQL");
    connection.release();
  }
});

// simple health check
app.get("/", (req, res) => {
  res.json({ message: "CalmCampus backend running" });
});

// quick survey save endpoint
app.post("/api/survey", (req, res) => {
  const { studentName, totalScore, statusText } = req.body;

  db.query(
    "INSERT INTO survey_results (student_name, total_score, status_text) VALUES (?, ?, ?)",
    [studentName || "Anonymous", totalScore, statusText],
    (err, result) => {
      if (err) {
        console.error("Error saving survey:", err);
        return res.status(500).json({ error: "Could not save survey" });
      }
      res.json({
        message: "Survey received and stored (MySQL demo)",
        id: result.insertId,
      });
    }
  );
});

// book a session and save booking to DB
app.post("/api/sessions/book", (req, res) => {
  const { sessionId, studentName } = req.body;

  // find session in DB
  db.query("SELECT * FROM sessions WHERE id = ?", [sessionId], (err, results) => {
    if (err) {
      console.error("Error finding session:", err);
      return res.status(500).json({ error: "DB error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: "Session not found" });
    }

    const session = results[0];

    // save booking
    db.query(
      "INSERT INTO bookings (student_name, session_title, time_info) VALUES (?, ?, ?)",
      [studentName, session.title, session.time_info],
      (err2, result2) => {
        if (err2) {
          console.error("Error saving booking:", err2);
          return res.status(500).json({ error: "Could not save booking" });
        }
        res.json({
          message: "Session booked and saved (MySQL demo)",
          booking: {
            id: result2.insertId,
            sessionId,
            studentName,
            title: session.title,
            time: session.time_info,
          },
        });
      }
    );
  });
});

// get support groups from DB
app.get("/api/groups", (req, res) => {
  db.query("SELECT * FROM support_groups", (err, results) => {
    if (err) {
      console.error("Error fetching groups:", err);
      return res.status(500).json({ error: "DB error" });
    }
    const formatted = results.map((row) => ({
      id: row.id,
      name: row.name,
      meetingType: row.meeting_type,
    }));
    res.json(formatted);
  });
});

// quick survey save endpoint (just logs for now)
app.post("/api/survey", (req, res) => {
  console.log("Survey data received:", req.body);
  res.json({ message: "Survey received (demo only, not stored in DB yet)" });
});

// get recent bookings (for admin)
app.get("/api/bookings", (req, res) => {
  db.query(
    "SELECT * FROM bookings ORDER BY created_at DESC LIMIT 5",
    (err, results) => {
      if (err) {
        console.error("Error fetching bookings:", err);
        return res.status(500).json({ error: "DB error" });
      }
      res.json(results);
    }
  );
});
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});