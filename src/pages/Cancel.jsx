import React from "react";
import { Link } from "react-router-dom";

export default function Cancel() {
  return (
    <div style={{ padding: 24 }}>
      <h2>Payment canceled</h2>
      <p>No charge was made. You can try again anytime.</p>
      <Link to="/buy">Go back to Buy Shares</Link>
    </div>
  );
}