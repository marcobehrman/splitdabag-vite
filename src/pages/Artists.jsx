import React, { useMemo, useState } from "react";
import { hero } from "../lib/assets";

export default function Artists() {
  const [followers, setFollowers] = useState(25000);
  const [avgMonthly, setAvgMonthly] = useState(2500);
  const [pricePerShare, setPricePerShare] = useState(5);
  const [shares, setShares] = useState(100);
  const estRaise = useMemo(() => Number(pricePerShare || 0) * Number(shares || 0), [pricePerShare, shares]);

  return (
    <div className="hero" style={{ backgroundImage: `url(${hero("artists-hero.jpg")})` }}>
      <div className="card">
        <h2 className="h2">Artists</h2>
        <p className="p">
          Phase 2 turns Split Da Bag into a full business infrastructure: deal room, contracts, splits, investor updates,
          affiliate tracking, and more — not just music.
        </p>

        <div className="grid" style={{ marginTop: 6 }}>
          <div className="notice">
            <label className="fieldLabel">Followers (any platform)</label>
            <input className="input" type="number" value={followers} onChange={(e)=>setFollowers(e.target.value)} />
          </div>
          <div className="notice">
            <label className="fieldLabel">Avg monthly royalties (USD)</label>
            <input className="input" type="number" value={avgMonthly} onChange={(e)=>setAvgMonthly(e.target.value)} />
          </div>
          <div className="notice">
            <label className="fieldLabel">Share price (USD)</label>
            <input className="input" type="number" value={pricePerShare} onChange={(e)=>setPricePerShare(e.target.value)} />
            <label className="fieldLabel">Shares offered</label>
            <input className="input" type="number" value={shares} onChange={(e)=>setShares(e.target.value)} />
          </div>
        </div>

        <div className="notice" style={{ marginTop: 14, borderColor:"rgba(201,162,74,0.25)" }}>
          <div style={{ fontWeight: 900 }}>Estimated raise: ${Number(estRaise).toLocaleString()}</div>
          <div style={{ marginTop: 6 }}>
            With <b>{Number(followers).toLocaleString()}</b> followers and <b>${Number(avgMonthly).toLocaleString()}</b>/mo baseline,
            we can show investors conservative vs aggressive projections.
          </div>
        </div>
      </div>
    </div>
  );
}
