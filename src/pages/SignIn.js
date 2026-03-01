import React, { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionEmail, setSessionEmail] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadSession() {
      const { data } = await supabase.auth.getSession();
      const sess = data?.session;
      if (!mounted) return;
      setSessionEmail(sess?.user?.email || "");
    }

    loadSession();

    const { data: sub } = supabase.auth.onAuthStateChange(() => {
      loadSession();
    });

    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe();
    };
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pw,
      });

      if (error) throw error;

      // If user isn't confirmed, session may be null
      if (!data?.session) {
        setMsg(
          "Signed in but no session was created. This usually means your email is not confirmed yet."
        );
      } else {
        setMsg("✅ Logged in. Redirecting to Buy Shares...");
        window.location.href = "/buy";
      }
    } catch (err) {
      setMsg(err?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function onLogout() {
    setMsg("");
    await supabase.auth.signOut();
    setMsg("Logged out.");
  }

  return (
    <div className="card" style={{ maxWidth: 520, margin: "0 auto" }}>
      <div className="badge good">Login</div>
      <h2 className="h2" style={{ marginTop: 10 }}>
        Sign in
      </h2>

      {sessionEmail ? (
        <div style={{ marginTop: 10 }}>
          <div className="small">
            ✅ Logged in as <b>{sessionEmail}</b>
          </div>
          <button className="btn ghost" style={{ marginTop: 10 }} onClick={onLogout}>
            Sign out
          </button>
        </div>
      ) : (
        <div className="small" style={{ marginTop: 10 }}>
          Not logged in.
        </div>
      )}

      <form onSubmit={onSubmit} style={{ marginTop: 12 }}>
        <div className="label">Email</div>
        <input
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />

        <div className="label" style={{ marginTop: 12 }}>
          Password
        </div>
        <input
          className="input"
          type="password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          autoComplete="current-password"
        />

        <div className="row" style={{ marginTop: 14, gap: 10 }}>
          <button className="btn" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
          <a className="btn ghost" href="/forgot">
            Forgot password
          </a>
        </div>

        {msg && (
          <div className="small" style={{ marginTop: 10, whiteSpace: "pre-wrap" }}>
            {msg}
          </div>
        )}
      </form>
    </div>
  );
}
