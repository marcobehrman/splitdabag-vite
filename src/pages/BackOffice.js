// src/pages/BackOffice.js
import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";

export default function BackOffice() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  // editable fields
  const [artistName, setArtistName] = useState("");
  const [title, setTitle] = useState("");
  const [tier, setTier] = useState("bronze");
  const [status, setStatus] = useState("draft");

  const [sharePrice, setSharePrice] = useState(5);
  const [totalShares, setTotalShares] = useState(10000);
  const [sharesSold, setSharesSold] = useState(0);

  const [presaleDate, setPresaleDate] = useState("");
  const [withdrawalStage, setWithdrawalStage] = useState(0);

  // toggles (these exist in your SQL you pasted earlier)
  const [mastersUploaded, setMastersUploaded] = useState(false);
  const [promoUploaded, setPromoUploaded] = useState(false);
  const [artworkUploaded, setArtworkUploaded] = useState(false);

  const selected = useMemo(
    () => projects.find((p) => p.id === projectId),
    [projects, projectId]
  );

  // ---------- Helpers ----------
  function isAdmin() {
    return profile?.role === "admin";
  }

  function luxuryShellStyle() {
    return {
      background:
        "linear-gradient(135deg, rgba(19,17,10,0.92), rgba(35,28,10,0.86))",
      border: "1px solid rgba(212,175,55,0.32)",
      boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
    };
  }

  function goldBadgeStyle() {
    return {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "6px 10px",
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 0.4,
      color: "rgba(18, 14, 6, 0.95)",
      background:
        "linear-gradient(135deg, rgba(255,215,100,1), rgba(212,175,55,1), rgba(160,120,20,1))",
      boxShadow: "0 6px 18px rgba(212,175,55,0.22)",
    };
  }

  function subtleGoldTextStyle() {
    return { color: "rgba(235, 210, 150, 0.92)" };
  }

  // ---------- Load user/profile/projects ----------
  async function loadSession() {
    const { data } = await supabase.auth.getUser();
    setUser(data?.user || null);
  }

  async function loadProfile(u) {
    if (!u) return setProfile(null);
    const { data, error } = await supabase
      .from("profiles")
      .select("id, role, display_name")
      .eq("id", u.id)
      .maybeSingle();

    if (error) console.warn(error.message);
    setProfile(data || null);
  }

  async function loadProjects() {
    setMsg("");
    setLoading(true);

    // IMPORTANT: select ONLY columns that exist (prevents the "city does not exist" 400)
    const { data, error } = await supabase
      .from("projects")
      .select(
        "id, artist_id, artist_name, title, tier, status, share_price, total_shares, shares_sold, presale_date, withdrawal_stage, masters_uploaded, promo_uploaded, artwork_uploaded, created_at"
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.warn(error.message);
      setMsg(error.message);
      setProjects([]);
      setLoading(false);
      return;
    }

    setProjects(data || []);
    setLoading(false);
  }

  useEffect(() => {
    (async () => {
      await loadSession();
    })();
  }, []);

  useEffect(() => {
    (async () => {
      await loadProfile(user);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => {
    if (!profile) return;
    if (!isAdmin()) return;
    loadProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.role]);

  // when project selected, hydrate form
  useEffect(() => {
    if (!selected) return;

    setArtistName(selected.artist_name || "");
    setTitle(selected.title || "");
    setTier(selected.tier || "bronze");
    setStatus(selected.status || "draft");

    setSharePrice(selected.share_price ?? 0);
    setTotalShares(selected.total_shares ?? 0);
    setSharesSold(selected.shares_sold ?? 0);

    setPresaleDate(selected.presale_date || "");
    setWithdrawalStage(selected.withdrawal_stage ?? 0);

    setMastersUploaded(!!selected.masters_uploaded);
    setPromoUploaded(!!selected.promo_uploaded);
    setArtworkUploaded(!!selected.artwork_uploaded);
  }, [selected]);

  async function save() {
    setMsg("");
    if (!selected) return;

    setSaving(true);

    const payload = {
      artist_name: artistName,
      title,
      tier,
      status,
      share_price: Number(sharePrice) || 0,
      total_shares: Number(totalShares) || 0,
      shares_sold: Number(sharesSold) || 0,
      presale_date: presaleDate ? presaleDate : null,
      withdrawal_stage: Number(withdrawalStage) || 0,
      masters_uploaded: !!mastersUploaded,
      promo_uploaded: !!promoUploaded,
      artwork_uploaded: !!artworkUploaded,
    };

    const { error } = await supabase.from("projects").update(payload).eq("id", selected.id);

    setSaving(false);

    if (error) {
      setMsg(error.message);
      return;
    }

    setMsg("✅ Saved.");
    await loadProjects();
  }

  async function signOut() {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }

  // ---------- Guards ----------
  if (!user) {
    return (
      <div className="card" style={luxuryShellStyle()}>
        <div style={goldBadgeStyle()}>MASTER BACK OFFICE</div>
        <h2 className="h2" style={{ marginTop: 12, color: "white" }}>Sign in required</h2>
        <p className="small" style={subtleGoldTextStyle()}>
          Please sign in first. (Top right → Sign in)
        </p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="card" style={luxuryShellStyle()}>
        <div style={goldBadgeStyle()}>MASTER BACK OFFICE</div>
        <h2 className="h2" style={{ marginTop: 12, color: "white" }}>Loading profile…</h2>
        <p className="small" style={subtleGoldTextStyle()}>
          If this hangs, confirm your <b>profiles</b> table + trigger exist.
        </p>
      </div>
    );
  }

  if (!isAdmin()) {
    return (
      <div className="card" style={luxuryShellStyle()}>
        <div style={goldBadgeStyle()}>MASTER BACK OFFICE</div>
        <h2 className="h2" style={{ marginTop: 12, color: "white" }}>Admin only</h2>
        <p className="small" style={subtleGoldTextStyle()}>
          You are signed in as <b>{profile.role}</b>. This page is for platform admins only.
        </p>

        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn" onClick={signOut}>Sign out</button>
        </div>
      </div>
    );
  }

  // ---------- UI ----------
  return (
    <div className="grid2">
      <div className="card" style={luxuryShellStyle()}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <div style={goldBadgeStyle()}>MASTER BACK OFFICE • LUXURY GOLD</div>
          <button className="btn tiny" onClick={signOut}>Sign out</button>
        </div>

        <h2 className="h2" style={{ marginTop: 12, color: "white" }}>Manage all artists + projects</h2>
        <p className="small" style={subtleGoldTextStyle()}>
          Select any project, edit every field, and save.
        </p>

        <hr className="hr" />

        <div className="label" style={{ color: "rgba(235, 210, 150, 0.92)" }}>Select project</div>
        <select
          className="input"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
        >
          <option value="">— choose —</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {(p.artist_name || "Artist")} • {p.title} • {p.tier} • {p.status}
            </option>
          ))}
        </select>

        {loading && (
          <div className="small" style={{ marginTop: 10, ...subtleGoldTextStyle() }}>
            Loading projects…
          </div>
        )}

        {msg && (
          <div className="small" style={{ marginTop: 10, color: "rgba(255,120,120,0.95)" }}>
            {msg}
          </div>
        )}

        {!loading && projects.length === 0 && (
          <div className="small" style={{ marginTop: 10, ...subtleGoldTextStyle() }}>
            No projects found yet. Create one in Artist Office first.
          </div>
        )}

        {selected && (
          <>
            <hr className="hr" />

            <div className="grid3">
              <div>
                <div className="label" style={subtleGoldTextStyle()}>Artist Name</div>
                <input className="input" value={artistName} onChange={(e) => setArtistName(e.target.value)} />
              </div>

              <div>
                <div className="label" style={subtleGoldTextStyle()}>Title</div>
                <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>

              <div>
                <div className="label" style={subtleGoldTextStyle()}>Tier</div>
                <select className="input" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="bronze">bronze</option>
                  <option value="silver">silver</option>
                  <option value="gold">gold</option>
                  <option value="platinum">platinum</option>
                </select>
              </div>

              <div>
                <div className="label" style={subtleGoldTextStyle()}>Status</div>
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
                <div className="label" style={subtleGoldTextStyle()}>Share Price</div>
                <input className="input" type="number" value={sharePrice} onChange={(e) => setSharePrice(e.target.value)} />
              </div>

              <div>
                <div className="label" style={subtleGoldTextStyle()}>Total Shares</div>
                <input className="input" type="number" value={totalShares} onChange={(e) => setTotalShares(e.target.value)} />
              </div>

              <div>
                <div className="label" style={subtleGoldTextStyle()}>Shares Sold</div>
                <input className="input" type="number" value={sharesSold} onChange={(e) => setSharesSold(e.target.value)} />
              </div>

              <div>
                <div className="label" style={subtleGoldTextStyle()}>Presale Date</div>
                <input className="input" type="date" value={presaleDate || ""} onChange={(e) => setPresaleDate(e.target.value)} />
              </div>

              <div>
                <div className="label" style={subtleGoldTextStyle()}>Withdrawal Stage</div>
                <input className="input" type="number" value={withdrawalStage} onChange={(e) => setWithdrawalStage(e.target.value)} />
              </div>
            </div>

            <div className="cardSoft" style={{ marginTop: 14, border: "1px solid rgba(212,175,55,0.22)" }}>
              <div className="row" style={{ gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                <label className="small" style={{ ...subtleGoldTextStyle(), display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={artworkUploaded} onChange={(e) => setArtworkUploaded(e.target.checked)} />
                  Artwork uploaded
                </label>

                <label className="small" style={{ ...subtleGoldTextStyle(), display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={promoUploaded} onChange={(e) => setPromoUploaded(e.target.checked)} />
                  Promo uploaded
                </label>

                <label className="small" style={{ ...subtleGoldTextStyle(), display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={mastersUploaded} onChange={(e) => setMastersUploaded(e.target.checked)} />
                  Masters uploaded
                </label>

                <div className="badge" style={{ marginLeft: "auto", border: "1px solid rgba(212,175,55,0.35)" }}>
                  #{String(selected.id).slice(0, 6)}
                </div>
              </div>
            </div>

            <div className="row" style={{ marginTop: 12, gap: 10 }}>
              <button className="btn" onClick={save} disabled={saving}>
                {saving ? "Saving…" : "Save Changes"}
              </button>
              <button className="btn ghost" onClick={loadProjects} disabled={saving}>
                Refresh
              </button>
            </div>

            {msg && (
              <div className="small" style={{ marginTop: 10, ...subtleGoldTextStyle() }}>
                {msg}
              </div>
            )}
          </>
        )}
      </div>

      <div className="card" style={luxuryShellStyle()}>
        <div style={goldBadgeStyle()}>ADMIN NOTES</div>
        <h3 className="h2" style={{ marginTop: 12, color: "white" }}>What’s next</h3>
        <ul className="small" style={{ marginTop: 10, lineHeight: 1.8, ...subtleGoldTextStyle() }}>
          <li>Assign each user a role in <b>profiles.role</b> (admin/artist)</li>
          <li>Lock withdrawals based on tier + milestone flags</li>
          <li>Add Stripe Phase 2: checkout + webhook → entitlements</li>
          <li>Polish the UI theme to match “Luxury Gold” everywhere</li>
        </ul>
      </div>
    </div>
  );
}
