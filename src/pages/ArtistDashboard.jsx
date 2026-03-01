import React from "react";
import { hero } from "../lib/assets";

export default function ArtistDashboard() {
  return (
    <div className="hero" style={{ backgroundImage: `url(${hero("artists-hero.jpg")})` }}>
      <div className="card">
        <h2 className="h2">Artist Dashboard</h2>
        <p className="p">Placeholder for Phase 2: listings, milestones, payouts, contracts, deal room.</p>
      </div>
    </div>
  );
}
