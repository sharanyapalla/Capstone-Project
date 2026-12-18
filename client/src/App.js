
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Resources from "./Resources";
import AdminLogin from "./AdminLogin";
import "./App.css";
import AdminDashboard from "./AdminDashboard";
import ResourceDetails from "./ResourceDetails";

function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <h2>Women Support Portal</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Empowering Women, Building Awareness</h1>
        <p>Know your rights. Find support. Stay safe and empowered.</p>
        <Link to="/resources">
          <button>Explore Resources</button>
        </Link>
      </section>

      <section className="section">
        <h2>Explore Support Categories</h2>
        <div className="category-grid">
          <div className="category-card">
            <h3>Women's Rights</h3>
            <p>Learn about your legal rights and protection.</p>
          </div>
          <div className="category-card">
            <h3>Government Schemes</h3>
            <p>Discover welfare and empowerment schemes.</p>
          </div>
          <div className="category-card">
            <h3>Helplines</h3>
            <p>Find support and emergency contact services.</p>
          </div>
          <div className="category-card">
            <h3>Organizations</h3>
            <p>Connect with organizations supporting women.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>Women Support & Awareness Portal © 2026</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/resources" element={<Resources />} />
  <Route path="/admin" element={<AdminLogin />} />
  <Route path="/dashboard" element={<AdminDashboard />} />
  <Route
  path="/resources/:id"
  element={<ResourceDetails />}
/>
</Routes>
    </BrowserRouter>
  );
}

export default App;
