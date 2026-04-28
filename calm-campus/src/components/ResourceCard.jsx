import React, { useState } from "react";

const ResourceCard = ({ resource }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="card resource-card">
        <span className={`tag tag-${resource.category.toLowerCase()}`}>
          {resource.category}
        </span>
        <h3>{resource.title}</h3>
        <p>{resource.summary}</p>
        <button className="btn-secondary" onClick={() => setOpen(true)}>
          Read more
        </button>
      </div>

      {open && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>{resource.title}</h2>
            <p>{resource.detail}</p>
            {resource.links && resource.links.length > 0 && (
              <ul>
                {resource.links.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.url} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="small-text">
              These links are demo examples to guide students to additional reading.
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

export default ResourceCard;