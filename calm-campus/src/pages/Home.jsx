import React, { useEffect, useState } from "react";
import SurveyModal from "../components/SurveyModal.jsx";
import { useSurvey } from "../context/SurveyContext.jsx";

const Home = () => {
  const [openSurvey, setOpenSurvey] = useState(false);
  const { hasCompleted } = useSurvey();

  useEffect(() => {
    if (!hasCompleted) {
      setOpenSurvey(true);
    }
  }, [hasCompleted]);

  return (
    <div className="page">
      <section className="hero">
        <h1>Welcome to CalmCampus</h1>
        <p>
          A safe space for students to explore mental health resources, connect
          with counselors, and find peer support.
        </p>
        <button className="btn-primary" onClick={() => setOpenSurvey(true)}>
          Take quick mental health survey
        </button>
      </section>

      <section className="hero-grid">
        <div className="card">
          <h3>Virtual therapy sessions</h3>
          <p>
            Browse available counseling slots and book a session that fits your schedule.
          </p>
        </div>
        <div className="card">
          <h3>Support groups</h3>
          <p>
            Join student-led circles focused on exam stress, anxiety, and adjustment.
          </p>
        </div>
        <div className="card">
          <h3>Self-help resources</h3>
          <p>
            Explore curated articles, tips, and small exercises to help you cope.
          </p>
        </div>
      </section>

      <SurveyModal open={openSurvey} onClose={() => setOpenSurvey(false)} />
    </div>
  );
};

export default Home;