import React from "react";
import { Link } from "react-router-dom";

export default function Projects() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1 style={{ marginBottom: 8 }}>Projects</h1>
      <p style={{ opacity: 0.85, marginTop: 0 }}>
        This is a placeholder page so the build works. Replace this with your real
        projects/market UI.
      </p>

      <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
        <Link to="/buy">Go to Buy</Link>
        <Link to="/">Home</Link>
      </div>

      <div style={{ marginTop: 24, padding: 16, border: "1px solid #333", borderRadius: 10 }}>
        <strong>Next:</strong> We’ll wire this page to your Supabase “projects” table and
        show cards/search here.
      </div>
    </div>
  );
}