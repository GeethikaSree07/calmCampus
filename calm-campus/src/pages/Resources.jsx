import React from "react";
import ResourceCard from "../components/ResourceCard.jsx";

const demoResources = [
  {
    id: 1,
    category: "Stress",
    title: "Managing exam stress",
    summary:
      "Simple strategies to plan your study, break tasks into chunks, and avoid last-minute panic.",
    link: "#",
  },
  {
    id: 2,
    category: "Sleep",
    title: "Sleep hygiene tips",
    summary:
      "Reduce screen time, build a relaxing night routine, and keep a consistent schedule.",
    link: "#",
  },
  {
    id: 3,
    category: "Anxiety",
    title: "4-4-4 breathing exercise",
    summary:
      "Inhale for 4 seconds, hold for 4, exhale for 4. Repeat to calm your body.",
    link: "#",
  },
  {
    id: 4,
    category: "Mood",
    title: "Small daily habits for wellbeing",
    summary:
      "Short walks, journaling, and talking to a friend can improve mood over time.",
    link: "#",
  },
];

const Resources = () => {
  return (
    <div className="page">
      <h1>Self-help Resources</h1>
      <p className="page-subtitle">
        Quick tips and links to help you take small steps for your mental wellbeing.
      </p>
      <div className="grid-3">
        {demoResources.map((r) => (
          <ResourceCard key={r.id} resource={r} />
        ))}
      </div>
    </div>
  );
};

export default Resources;