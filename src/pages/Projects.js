import React from "react";
import { Link } from "react-router-dom";

export default function Projects() {
  return (
    <div className="heroPage" style={{ backgroundImage: "url(/images/projects-hero.jpg)" }}>
      <div className="heroInner">
        <div className="heroCard">
          <h1 className="heroTitle">Projects</h1>
          <p className="heroSub">
            This is the **private beta** projects page. You can replace this
            with the real marketplace later.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
              marginTop: 18,
            }}
          >
            <ProjectCard
              title="Demo Project A"
              body="Placeholder project — hook this up to your Supabase `projects` table later."
            />
            <ProjectCard
              title="Demo Project B"
              body="Show funding progress, share price, and a Buy button."
            />
            <ProjectCard
              title="Demo Project C"
              body="Add artist profile, milestones, and payout schedule."
            />
          </div>

          <div className="heroActions" style={{ marginTop: 20 }}>
            <Link className="btn btnPrimary" to="/buy">
              Buy Shares
            </Link>
            <Link className="btn btnGhost" to="/artists">
              For Artists
            </Link>
            <Link className="btn btnGhost" to="/">
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ title, body }) {
  return (
    <div
      style={{
        borderRadius: 16,
        padding: 16,
        background: "rgba(0,0,0,0.28)",
        border: "1px solid rgba(212,175,55,0.18)",
      }}
    >
      <div style={{ fontWeight: 900, marginBottom: 6 }}>{title}</div>
      <div style={{ opacity: 0.9, lineHeight: 1.5 }}>{body}</div>
    </div>
  );
}
