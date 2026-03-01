import React from "react";
import { hero } from "../lib/assets";

export default function Admin() {
  return (
    <div className="hero" style={{ backgroundImage: `url(${hero("projects-hero.jpg")})` }}>
      <div className="card">
        <h2 className="h2">Admin</h2>
        <p className="p">Placeholder for approvals, disputes, metrics, payout controls.</p>
      </div>
    </div>
  );
}
