import React, { useState } from "react";

const SupportGroupCard = ({ group }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="card group-card">
        <h3>{group.name}</h3>
        <p>{group.description}</p>
        <p>Schedule: {group.schedule}</p>
        <button className="btn-secondary" onClick={() => setOpen(true)}>
          View Details
        </button>
      </div>

      {open && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>{group.name}</h2>
            <p>
              <strong>About this group:</strong> {group.longDescription}
            </p>
            {group.members && group.members.length > 0 && (
              <p>
                <strong>Members (demo):</strong> {group.members.join(", ")}
              </p>
            )}
            <p>
              <strong>Meeting type:</strong> {group.meetingType} (online)
            </p>
            <p className="small-text">
              These are demo details to illustrate how an online support group
              would look in the system.
            </p>
            <div className="modal-actions">
              <button className="btn-primary" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SupportGroupCard;