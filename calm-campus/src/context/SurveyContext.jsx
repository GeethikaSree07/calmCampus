import React, { createContext, useContext, useEffect, useState } from "react";

const SurveyContext = createContext(null);

const defaultQuestions = [
  {
    text: "How often have you felt overwhelmed by studies in the last 2 weeks?",
    options: ["Never", "Rarely", "Sometimes", "Often", "Almost always"],
  },
  {
    text: "How often have you had trouble sleeping due to stress?",
    options: ["Never", "Rarely", "Sometimes", "Often", "Almost always"],
  },
  {
    text: "How connected do you feel to friends or family right now?",
    options: ["Very connected", "Connected", "Neutral", "A bit isolated", "Very isolated"],
  },
  {
    text: "How often have you felt anxious without a clear reason?",
    options: ["Never", "Rarely", "Sometimes", "Often", "Almost always"],
  },
  {
    text: "How often do you take time for relaxation or hobbies?",
    options: ["Every day", "Most days", "Sometimes", "Rarely", "Almost never"],
  },
  {
    text: "How motivated do you feel to attend classes and complete work?",
    options: ["Very motivated", "Motivated", "Neutral", "Low", "Very low"],
  },
  {
    text: "How often do you feel lonely on campus or at home?",
    options: ["Never", "Rarely", "Sometimes", "Often", "Almost always"],
  },
];


export const SurveyProvider = ({ children }) => {
  const [questions] = useState(defaultQuestions);
  const [answers, setAnswers] = useState(Array(defaultQuestions.length).fill(3));
  const [score, setScore] = useState(null);
  const [status, setStatus] = useState("");
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("surveyData");
    if (saved) {
      const parsed = JSON.parse(saved);
      setAnswers(parsed.answers || answers);
      setScore(parsed.score || null);
      setStatus(parsed.status || "");
      setHasCompleted(parsed.hasCompleted || false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const calculateResult = (ans) => {
    const total = ans.reduce((sum, val) => sum + Number(val), 0);
    let newStatus = "";
    if (total <= 10) newStatus = "Doing okay – keep maintaining healthy habits.";
    else if (total <= 17)
      newStatus = "Mild stress – try some self-help resources and relaxation.";
    else newStatus = "High stress – we suggest scheduling a counseling session.";

    setScore(total);
    setStatus(newStatus);
    setHasCompleted(true);
    localStorage.setItem(
      "surveyData",
      JSON.stringify({ answers: ans, score: total, status: newStatus, hasCompleted: true })
    );
  };

  const value = {
    questions,
    answers,
    setAnswers,
    score,
    status,
    hasCompleted,
    calculateResult,
  };

  return <SurveyContext.Provider value={value}>{children}</SurveyContext.Provider>;
};

export const useSurvey = () => useContext(SurveyContext);