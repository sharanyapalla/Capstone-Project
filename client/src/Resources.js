
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Resources() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const params = new URLSearchParams();
        if (search) params.append("search", search);
        if (category) params.append("category", category);

        const response = await fetch(
          `http://localhost:5000/api/resources?${params.toString()}`
        );

        const data = await response.json();
        if (response.ok) setResources(data);
      } catch (error) {
        console.error("Failed to fetch resources:", error);
      }
    };

    fetchResources();
  }, [search, category]);

  return (
    <div className="section">
      <h1>Women Support Resources</h1>

      <input
        type="text"
        placeholder="Search resources..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="Rights">Rights</option>
        <option value="Scheme">Scheme</option>
        <option value="Helpline">Helpline</option>
        <option value="Organization">Organization</option>
      </select>

      <div className="category-grid">
        {resources.map((item) => (
          <div className="category-card" key={item._id}>
            <h3>{item.title}</h3>
            <Link to={`/resources/${item._id}`}>
  View Details
</Link>
            <p><b>Category:</b> {item.category}</p>
            <p>{item.description}</p>

            <Link to={`/resources/${item._id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>

      {resources.length === 0 && <p>No resources found.</p>}
    </div>
  );
}

export default Resources;
