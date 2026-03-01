import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 16px" }}>
      <h1 style={{ marginBottom: 8 }}>Not found</h1>
      <p style={{ opacity: 0.9 }}>That page doesn’t exist.</p>
      <div style={{ marginTop: 16 }}>
        <Link to="/" style={{ color: "#C9A24A" }}>Go home</Link>
      </div>
    </div>
  );
}
