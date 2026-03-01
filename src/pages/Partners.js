import React, { useState } from "react";

export default function Partners() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");

  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">Partners • Promoters • Venues • Agencies</div>
        <h2 className="h2" style={{ marginTop: 10 }}>Work with Split Da Bag artists</h2>
        <p className="small">
          Partners can discover artists, request bookings, and optionally use affiliate links.
          (MVP: intake form only — later this writes to Supabase.)
        </p>

        <hr className="hr" />

        <div className="grid3">
          <div>
            <div className="label">Your name</div>
            <input className="input" value={name} onChange={(e)=>setName(e.target.value)} />
          </div>
          <div>
            <div className="label">Company</div>
            <input className="input" value={company} onChange={(e)=>setCompany(e.target.value)} />
          </div>
          <div>
            <div className="label">City</div>
            <input className="input" value={city} onChange={(e)=>setCity(e.target.value)} />
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <div className="label">What are you looking for?</div>
          <textarea
            className="input"
            style={{ minHeight: 110, resize: "vertical" }}
            value={note}
            onChange={(e)=>setNote(e.target.value)}
            placeholder="Booking request, promo opportunities, mall activations, venue tours, etc."
          />
        </div>

        <div className="row" style={{ marginTop: 12 }}>
          <button
            className="btn primary"
            onClick={() => alert("MVP: Later we will save this to Supabase and notify admin.")}
          >
            Submit partner request
          </button>
          <button className="btn ghost" onClick={() => { setName(""); setCompany(""); setCity(""); setNote(""); }}>
            Clear
          </button>
        </div>

        <div className="cardSoft" style={{ marginTop: 14 }}>
          <div className="badge warn">Gold guidance preview</div>
          <div className="small" style={{ marginTop: 8 }}>
            Gold/Platinum will get a “Where to spend money” tab with legit channels (mall activations, playlists, radio, content, press, etc).
          </div>
        </div>
      </div>

      <div className="card">
        <div className="h2">Next (when we wire Supabase)</div>
        <div className="small" style={{ marginTop: 10 }}>
          <ul>
            <li>Partner accounts + verification</li>
            <li>Booking request workflow</li>
            <li>Commissionable partner referrals</li>
            <li>Admin approvals</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
