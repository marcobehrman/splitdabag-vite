import React from "react";
import { NavLink } from "react-router-dom";

export default function Dashboard({ user }) {
  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">Dashboard</div>
        <h2 className="h2" style={{ marginTop: 10 }}>Welcome</h2>
        <div className="small" style={{ marginTop: 6 }}>
          Logged in as: <b>{user?.email}</b>
        </div>

        <hr className="hr" />

        <div className="h2">Back Office</div>
        <div className="small">
          Manage projects + statements + affiliates.
        </div>

        <div className="row" style={{ marginTop: 12 }}>
          <NavLink className="btn primary" to="/backoffice">Open Back Office</NavLink>
          <NavLink className="btn" to="/artists">Artist Calculator</NavLink>
          <NavLink className="btn" to="/affiliates">Affiliate Calculator</NavLink>
        </div>
      </div>

      <div className="card">
        <div className="h2">Next steps</div>
        <div className="small" style={{ lineHeight: 1.7 }}>
          1) Create a project (single/album)<br/>
          2) Generate a monthly statement<br/>
          3) Later: connect uploads (Supabase Storage), payouts, affiliate ledger, partner booking pipeline
        </div>
      </div>
    </div>
  );
}
