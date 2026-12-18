
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/resources/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Resource not found");
        return response.json();
      })
      .then(setResource)
      .catch((error) => console.error(error));
  }, [id]);

  if (!resource) return <p>Loading resource details...</p>;

  return (
    <div className="section">
      <h1>{resource.title}</h1>
      <p><b>Category:</b> {resource.category}</p>
      <p>{resource.description}</p>
      <p><b>Contact:</b> {resource.contactNumber || "Not available"}</p>

      {resource.websiteLink && (
        <p>
          <a href={resource.websiteLink} target="_blank" rel="noreferrer">
            Visit Official Website
          </a>
        </p>
      )}

      <Link to="/resources">Back to Resources</Link>
    </div>
  );
}

export default ResourceDetails;
