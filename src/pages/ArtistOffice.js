// src/pages/ArtistOffice.js
import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";

export default function ArtistOffice() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  // create form
  const [title, setTitle] = useState("");
  const [tier, setTier] = useState("bronze");
  const [status, setStatus] = useState("draft");
  const [sharePrice, setSharePrice] = useState(5);
  const [totalShares, setTotalShares] = useState(10000);
  const [presaleDate, setPresaleDate] = useState("");

  const displayName = useMemo(() => {
    return (
      profile?.display_name ||
      user?.user_metadata?.display_name ||
      user?.email ||
      "Artist"
    );
  }, [profile, user]);

  async function loadSession() {
    const { data } = await supabase.auth.getUser();
    setUser(data?.user || null);
  }

  async function loadProfileAndProjects(u) {
    setMsg("");
    setLoading(true);

    if (!u) {
      setProfile(null);
      setProjects([]);
      setLoading(false);
      return;
    }

    const { data: p, error: pe } = await supabase
      .from("profiles")
      .select("id, role, display_name")
      .eq("id", u.id)
      .maybeSingle();

    if (pe) console.warn(pe.message);
    setProfile(p || null);

    const { data: rows, error } = await supabase
      .from("projects")
      .select(
        "id, artist_id, artist_name, title, tier, status, share_price, total_shares, shares_sold, presale_date, withdrawal_stage, masters_uploaded, promo_uploaded, artwork_uploaded, created_at"
      )
      .eq("artist_id", u.id)
      .order("created_at", { ascending: false });

    if (error) console.warn(error.message);
    setProjects(rows || []);
    setLoading(false);
  }

  useEffect(() => {
    (async () => {
      await loadSession();
    })();
  }, []);

  useEffect(() => {
    loadProfileAndProjects(user);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  async function createProject(e) {
    e.preventDefault();
    setMsg("");

    if (!user) return setMsg("Please sign in first.");
    if (!title.trim()) return setMsg("Project title is required.");

    setSaving(true);

    const payload = {
      artist_id: user.id,
      artist_name: displayName,
      title: title.trim(),
      tier,
      status,
      share_price: Number(sharePrice) || 0,
      total_shares: Number(totalShares) || 0,
      presale_date: presaleDate ? presaleDate : null,
    };

    const { error } = await supabase.from("projects").insert(payload);

    setSaving(false);

    if (error) return setMsg(error.message);

    setMsg("✅ Project created.");
    setTitle("");
    setTier("bronze");
    setStatus("draft");
    setSharePrice(5);
    setTotalShares(10000);
    setPresaleDate("");

    await loadProfileAndProjects(user);
  }

  async function signOut() {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setProjects([]);
  }

  if (!user) {
    return (
      <div className="card">
        <div className="badge warn">Artist Office</div>
        <h2 className="h2" style={{ marginTop: 10 }}>Sign in required</h2>
        <p className="small">Go to <b>Sign in</b> first, then come back here.</p>
      </div>
    );
  }

  return (
    <div className="grid2">
      <div className="card">
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <div className="badge good">Artist Office</div>
          <button className="btn tiny" onClick={signOut}>Sign out</button>
        </div>

        <h2 className="h2" style={{ marginTop: 10 }}>Welcome, {displayName}</h2>
        <p className="small">Create projects and manage your tier/stages.</p>

        <hr className="hr" />

        <h3 className="h2">Create a project</h3>

        <form onSubmit={createProject} style={{ marginTop: 12 }}>
          <div className="label">Project title</div>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Album Presale"
          />

          <div className="grid3" style={{ marginTop: 12 }}>
            <div>
              <div className="label">Tier</div>
              <select className="input" value={tier} onChange={(e) => setTier(e.target.value)}>
                <option value="bronze">bronze</option>
                <option value="silver">silver</option>
                <option value="gold">gold</option>
                <option value="platinum">platinum</option>
              </select>
            </div>

            <div>
              <div className="label">Status</div>
              <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="draft">draft</option>
                <option value="assets_started">assets_started</option>
                <option value="masters_ready">masters_ready</option>
                <option value="presale_locked">presale_locked</option>
                <option value="funding">funding</option>
                <option value="complete">complete</option>
              </select>
            </div>

            <div>
              <div className="label">Presale date</div>
              <input className="input" type="date" value={presaleDate} onChange={(e) => setPresaleDate(e.target.value)} />
            </div>
          </div>

          <div className="grid3" style={{ marginTop: 12 }}>
            <div>
              <div className="label">Share price</div>
              <input className="input" type="number" value={sharePrice} onChange={(e) => setSharePrice(e.target.value)} />
            </div>
            <div>
              <div className="label">Total shares (cap)</div>
              <input className="input" type="number" value={totalShares} onChange={(e) => setTotalShares(e.target.value)} />
            </div>
            <div className="cardSoft">
              <div className="small">
                Bronze reminder: withdrawals only after masters + presale locked.
              </div>
            </div>
          </div>

          <div className="row" style={{ marginTop: 14, gap: 10 }}>
            <button className="btn" disabled={saving}>
              {saving ? "Creating…" : "Create project"}
            </button>
            <button type="button" className="btn ghost" onClick={() => loadProfileAndProjects(user)} disabled={loading}>
              Refresh
            </button>
          </div>

          {msg && <div className="small" style={{ marginTop: 10 }}>{msg}</div>}
        </form>
      </div>

      <div className="card">
        <div className="h2">My projects</div>

        {loading ? (
          <div className="small" style={{ marginTop: 10 }}>Loading…</div>
        ) : projects.length === 0 ? (
          <div className="small" style={{ marginTop: 10 }}>No projects yet.</div>
        ) : (
          <div style={{ marginTop: 12 }} className="stack">
            {projects.map((p) => (
              <div key={p.id} className="cardSoft">
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <div>
                    <div className="h2" style={{ fontSize: 16 }}>{p.title}</div>
                    <div className="small">
                      Tier: <b>{p.tier}</b> • Status: <b>{p.status}</b>
                      {p.presale_date ? <> • Presale: <b>{p.presale_date}</b></> : null}
                    </div>
                  </div>
                  <div className="badge">#{String(p.id).slice(0, 6)}</div>
                </div>

                <div className="small" style={{ marginTop: 8 }}>
                  Share price: <b>{p.share_price}</b> • Total shares: <b>{p.total_shares}</b> • Sold: <b>{p.shares_sold}</b>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
