import React, { useEffect, useState } from "react";
import { useSurvey } from "../context/SurveyContext.jsx";
import axios from "axios";

const SurveyModal = ({ open, onClose }) => {
  const { questions, answers, setAnswers, calculateResult } = useSurvey();
  const [localAnswers, setLocalAnswers] = useState(answers);

  // Keep local answers in sync with context
  useEffect(() => {
    setLocalAnswers(answers);
  }, [answers]);

  // Lock/unlock body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [open]);

  if (!open) return null;

  const handleChange = (index, value) => {
    const updated = [...localAnswers];
    updated[index] = value;
    setLocalAnswers(updated);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setAnswers(localAnswers);
  calculateResult(localAnswers);

  const totalScore = localAnswers.reduce(
    (sum, val) => sum + Number(val),
    0
  );
  let statusText = "";
  if (totalScore <= 14)
    statusText = "Doing okay – keep maintaining healthy habits.";
  else if (totalScore <= 24)
    statusText = "Mild stress – try some self-help resources and relaxation.";
  else
    statusText = "High stress – we suggest scheduling a counseling session.";

  try {
    await axios.post("http://localhost:5000/api/survey", {
      studentName: "Demo Student", // if you want, pass real user name from AuthContext
      totalScore,
      statusText,
    });
  } catch (err) {
    console.error("Error sending survey:", err);
  }

  onClose();
};

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Quick Mental Health Check-In</h2>
        <p className="modal-subtitle">
          This is not a diagnosis, but it can help you reflect on how you feel.
        </p>

        <form onSubmit={handleSubmit} className="survey-form">
          {questions.map((q, index) => (
            <div key={index} className="survey-question">
              <label>{q.text}</label>
              <div className="survey-options">
                {q.options.map((label, idx) => {
                  const val = idx + 1; // 1–5
                  return (
                    <label key={val} className="survey-option-item">
                      <input
                        type="radio"
                        name={`q-${index}`}
                        value={val}
                        checked={Number(localAnswers[index]) === val}
                        onChange={(e) => handleChange(index, e.target.value)}
                      />
                      <span>
                        {val}. {label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
            >
              Skip
            </button>
            <button type="submit" className="btn-primary">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SurveyModal;