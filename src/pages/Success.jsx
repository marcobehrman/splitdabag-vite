import React from "react";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div
      className="heroPage"
      style={{ backgroundImage: "url(/images/success-hero.jpg)" }}
    >
      <div className="heroInner">
        <div className="heroCard" style={{ maxWidth: 760 }}>
          <h1 className="heroTitle">Payment successful!</h1>
          <p className="heroSub">
            Welcome to Split Da Bag 💰
            <br />
            You now own shares in this project.
          </p>

          <div className="heroActions">
            <Link className="btn btnPrimary" to="/projects">
              Go to Projects
            </Link>
            <Link className="btn btnGhost" to="/buy">
              Buy More Shares
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
