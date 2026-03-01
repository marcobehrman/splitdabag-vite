import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="heroPage"
      style={{ backgroundImage: "url(/images/home-hero.jpg)" }}
    >
      <div className="heroInner">
        <div className="heroCard" style={{ maxWidth: 760 }}>
          <h1 className="heroTitle">SPLIT DA BAG</h1>
          <p className="heroSub">
            Fans invest • Artists unlock • Transparent splits
            <br />
            <span style={{ opacity: 0.9 }}>
              Private beta — invite-only testing for family and a few trusted
              fans.
            </span>
          </p>

          <div className="heroActions">
            <Link className="btn btnPrimary" to="/buy">
              Buy Shares
            </Link>
            <Link className="btn btnGhost" to="/signup">
              Create Account
            </Link>
            <Link className="btn btnGhost" to="/projects">
              View Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
