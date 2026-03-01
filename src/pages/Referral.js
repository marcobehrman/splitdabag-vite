// src/pages/Referral.js
import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";
import { getRefCode, setRefCode } from "../ref";

function slugify(s) {
  return (s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export default function Referral({ user }) {
  const [loading, setLoading] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [existingCode, setExistingCode] = useState("");
  const [draftCode, setDraftCode] = useState("");
  const [msg, setMsg] = useState("");

  const shareLink = useMemo(() => {
    const code = (existingCode || draftCode || "").trim();
    if (!code) return "";
    return `${window.location.origin}/?ref=${encodeURIComponent(code)}`;
  }, [existingCode, draftCode]);

  async function loadMe() {
    setMsg("");
    setLoading(true);

    const { data: u } = await supabase.auth.getUser();
    const me = u?.user || null;

    if (!me) {
      setLoading(false);
      setMsg("Sign in to generate your link.");
      return;
    }

    // profile display name (optional)
    const { data: prof } = await supabase
      .from("profiles")
      .select("display_name,email")
      .eq("id", me.id)
      .single();

    const display = prof?.display_name || me.user_metadata?.display_name || "";
    const email = prof?.email || me.email || "";
    const base = slugify(display || email.split("@")[0] || "artist");

    setProfileName(display || email || "User");

    // load referral row (if exists)
    const { data: refRow, error: refErr } = await supabase
      .from("referrals")
      .select("id,code")
      .eq("user_id", me.id)
      .maybeSingle();

    if (refErr) {
      // eslint-disable-next-line no-console
      console.warn(refErr.message);
    }

    if (refRow?.code) {
      setExistingCode(refRow.code);
      setDraftCode(refRow.code);
    } else {
      // If URL ref was captured earlier, use that as starting point
      const stored = getRefCode();
      const initial = slugify(stored || base);
      setDraftCode(initial);
    }

    setLoading(false);
  }

  async function saveCode() {
    setMsg("");
    const code = slugify(draftCode);

    if (!code) return setMsg("Enter a code.");
    if (code.length < 3) return setMsg("Code must be at least 3 characters.");

    setLoading(true);

    const { data: u } = await supabase.auth.getUser();
    const me = u?.user || null;
    if (!me) {
      setLoading(false);
      return setMsg("Sign in first.");
    }

    // Check if code already taken by another user
    const { data: taken } = await supabase
      .from("referrals")
      .select("user_id,code")
      .eq("code", code)
      .maybeSingle();

    if (taken && taken.user_id !== me.id) {
      setLoading(false);
      return setMsg("That code is already taken. Try another.");
    }

    // Upsert your referral row
    // We use insert if none exists, else update.
    const { data: existing } = await supabase
      .from("referrals")
      .select("id,code")
      .eq("user_id", me.id)
      .maybeSingle();

    let error = null;

    if (existing?.id) {
      const res = await supabase
        .from("referrals")
        .update({ code })
        .eq("id", existing.id);
      error = res.error;
    } else {
      const res = await supabase
        .from("referrals")
        .insert([{ user_id: me.id, code }]);
      error = res.error;
    }

    setLoading(false);

    if (error) return setMsg(error.message);

    setExistingCode(code);
    setDraftCode(code);
    setRefCode(code);
    setMsg("✅ Saved! Your link is ready.");
  }

  async function copyLink() {
    if (!shareLink) return;
    try {
      await navigator.clipboard.writeText(shareLink);
      setMsg("✅ Copied to clipboard!");
    } catch (e) {
      setMsg("Copy failed — select the link and copy manually.");
    }
  }

  useEffect(() => {
    loadMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">My Link</div>
        <h2 className="h2" style={{ marginTop: 10 }}>
          Referral link generator
        </h2>
        <p className="small">
          Everyone gets a referral code. You can customize yours, then share it.
        </p>

        <div className="cardSoft" style={{ marginTop: 12 }}>
          <div className="small">
            Signed in as: <b>{profileName || "—"}</b>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <div className="label">Your referral code</div>
          <input
            className="input"
            value={draftCode}
            onChange={(e) => setDraftCode(e.target.value)}
            placeholder="your-name"
          />
          <div className="small" style={{ marginTop: 8 }}>
            Allowed: letters/numbers, we auto-format into a clean link code.
          </div>
        </div>

        <div className="row" style={{ marginTop: 12, gap: 10 }}>
          <button className="btn" onClick={saveCode} disabled={loading}>
            {loading ? "Saving…" : "Save code"}
          </button>
          <button className="btn ghost" onClick={loadMe} disabled={loading}>
            Refresh
          </button>
        </div>

        {msg && <div className="small" style={{ marginTop: 12 }}>{msg}</div>}
      </div>

      <div className="card">
        <div className="h2">Your share link</div>

        {shareLink ? (
          <>
            <div className="cardSoft" style={{ marginTop: 12 }}>
              <div className="small" style={{ wordBreak: "break-all" }}>
                <b>{shareLink}</b>
              </div>
            </div>

            <div className="row" style={{ marginTop: 12, gap: 10 }}>
              <button className="btn" onClick={copyLink}>Copy link</button>
              <a className="btn ghost" href={shareLink} target="_blank" rel="noreferrer">
                Test link
              </a>
            </div>

            <hr className="hr" />

            <div className="small">
              When someone visits using your link, we store the referral code
              locally and later you can credit it to signups/purchases.
            </div>
          </>
        ) : (
          <div className="small" style={{ marginTop: 12 }}>
            Save a code to generate a link.
          </div>
        )}

        <div className="small" style={{ marginTop: 12 }}>
          Current stored ref on this browser: <b>{getRefCode() || "none"}</b>
        </div>
      </div>
    </div>
  );
}
