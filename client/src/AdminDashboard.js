
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "Rights",
    description: "",
    contactNumber: "",
    websiteLink: ""
  });

  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    if (!token) {
      navigate("/admin", { replace: true });
      return;
    }

    fetchResources();
  }, [token, navigate]);

  const fetchResources = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/resources"
      );

      const data = await response.json();

      if (response.ok) {
        setResources(data);
      } else {
        setMessage("Failed to load resources.");
      }
    } catch (error) {
      setMessage("Server connection failed.");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const url = editingId
        ? `http://localhost:5000/api/resources/${editingId}`
        : "http://localhost:5000/api/resources";

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Operation failed.");
        return;
      }

      setMessage(
        editingId ? "Resource updated successfully!" :
        "Resource added successfully!"
      );

      setForm({
        title: "",
        category: "Rights",
        description: "",
        contactNumber: "",
        websiteLink: ""
      });

      setEditingId(null);
      fetchResources();
    } catch (error) {
      setMessage("Server connection failed.");
    }
  };

  const editResource = (resource) => {
    setEditingId(resource._id);

    setForm({
      title: resource.title,
      category: resource.category,
      description: resource.description,
      contactNumber: resource.contactNumber || "",
      websiteLink: resource.websiteLink || ""
    });

    setMessage("");
    window.scrollTo(0, 0);
  };

  const deleteResource = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/resources/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.ok) {
        setMessage("Resource deleted successfully!");
        fetchResources();
      } else {
        setMessage("Failed to delete resource.");
      }
    } catch (error) {
      setMessage("Server connection failed.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);

    setForm({
      title: "",
      category: "Rights",
      description: "",
      contactNumber: "",
      websiteLink: ""
    });

    setMessage("");
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin", { replace: true });
  };

  if (!token) {
    return null;
  }

  return (
    <div className="section">
      <h1>Admin Dashboard</h1>

      <button onClick={logout}>Logout</button>

      <h2>{editingId ? "Edit Resource" : "Add New Resource"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Resource Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="Rights">Rights</option>
          <option value="Scheme">Scheme</option>
          <option value="Helpline">Helpline</option>
          <option value="Organization">Organization</option>
        </select>

        <textarea
          name="description"
          placeholder="Description (minimum 20 characters)"
          value={form.description}
          onChange={handleChange}
          minLength="20"
          required
        />

        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number (optional)"
          value={form.contactNumber}
          onChange={handleChange}
        />

        <input
          type="url"
          name="websiteLink"
          placeholder="Website Link (optional)"
          value={form.websiteLink}
          onChange={handleChange}
        />

        <button type="submit">
          {editingId ? "Update Resource" : "Add Resource"}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {message && <p>{message}</p>}

      <h2>All Resources ({resources.length})</h2>

      <div className="category-grid">
        {resources.map((resource) => (
          <div className="category-card" key={resource._id}>
            <h3>{resource.title}</h3>

            <p><b>Category:</b> {resource.category}</p>

            <p>{resource.description}</p>

            <button onClick={() => editResource(resource)}>
              Edit
            </button>

            <button onClick={() => deleteResource(resource._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
