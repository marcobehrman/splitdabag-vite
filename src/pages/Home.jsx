import React from "react";
import { Link } from "react-router-dom";
import { hero } from "../lib/assets";

export default function Home() {
  return (
    <div className="hero" style={{ backgroundImage: `url(${hero("home-hero.jpg")})` }}>
      <div className="card">
        <h1 className="h1">SPLIT DA BAG</h1>
        <p className="p">
          A safe place for artists to conduct business — starting with fans investing in songs,
          and expanding into deals across entertainment. One platform to split the bag on every level.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
          <Link className="btn" to="/projects">Explore Projects</Link>
          <Link className="btnGhost" to="/signup">Create Account</Link>
          <Link className="btnGhost" to="/buy">Buy Shares</Link>
        </div>
        <div className="notice"><b>Private beta:</b> invite-only testing for family + trusted fans.</div>
      </div>
    </div>
  );
}
