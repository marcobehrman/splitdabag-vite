import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { hero } from "../lib/assets";

export default function Dashboard() {
  const [investments, setInvestments] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      setErr("");
      const { data, error } = await supabase
        .from("investments")
        .select("id,shares,amount_cents,currency,created_at,project_id,status,stripe_session_id")
        .order("created_at", { ascending: false });
      if (error) setErr(error.message);
      setInvestments(data || []);
    })();
  }, []);

  return (
    <div className="hero" style={{ backgroundImage: `url(${hero("dashboard-hero.jpg")})` }}>
      <div className="card">
        <h2 className="h2">Dashboard</h2>
        <p className="p">Your activity in Split Da Bag.</p>

        {err && <div className="notice">Error: {err}</div>}

        <div style={{ marginTop: 12 }} className="grid">
          {investments.map(inv => (
            <div key={inv.id} className="notice" style={{ borderColor:"rgba(201,162,74,0.25)" }}>
              <div style={{ fontWeight: 900 }}>Shares: {inv.shares}</div>
              <div><small>Amount:</small> <b>${(Number(inv.amount_cents||0)/100).toFixed(2)}</b></div>
              <div><small>Status:</small> <b>{inv.status}</b></div>
              <div><small>When:</small> {new Date(inv.created_at).toLocaleString()}</div>
            </div>
          ))}
        </div>

        {!investments.length && !err && <div className="notice" style={{ marginTop: 14 }}>No investments yet.</div>}
      </div>
    </div>
  );
}
