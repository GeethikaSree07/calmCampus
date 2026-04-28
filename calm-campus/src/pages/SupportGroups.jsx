import React, { useEffect, useState } from "react";
import axios from "axios";
import SupportGroupCard from "../components/SupportGroupCard.jsx";

const SupportGroups = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/groups")
      .then((res) => setGroups(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="page">
      <h1>Support Groups</h1>
      <p className="page-subtitle">
        Group list is coming from the backend (demo data).
      </p>
      <div className="grid-3">
        {groups.map((g) => (
          <SupportGroupCard key={g.id} group={g} />
        ))}
      </div>
      <div className="card">
        <h3>Group Guidelines (demo)</h3>
        <ul>
          <li>Be respectful and listen actively.</li>
          <li>Share from your own experience; avoid giving medical advice.</li>
          <li>This is not an emergency service.</li>
        </ul>
      </div>
    </div>
  );
};

export default SupportGroups;