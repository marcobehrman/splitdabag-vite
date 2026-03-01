import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabase";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function onSignup(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) throw error;

      // Some projects require email confirmation
      if (data?.user && !data?.session) {
        setMsg("Signup successful. Check your email to confirm your account.");
      } else {
        setMsg("Signup successful. You can now log in.");
      }
    } catch (err) {
      setMsg(err?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="heroPage" style={{ backgroundImage: "url(/images/signup-hero.jpg)" }}>
      <div className="heroInner">
        <div className="heroCard" style={{ maxWidth: 520 }}>
          <h1 className="heroTitle">Sign up</h1>
          <p className="heroSub">
            Invite-only private beta. If your Supabase Auth is set to email
            confirmation, you’ll get a verification email.
          </p>

          <form onSubmit={onSignup}>
            <div style={{ marginBottom: 12 }}>
              <label>Email</label>
              <input
                style={{ display: "block", width: "100%", padding: 10, borderRadius: 10 }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                type="email"
                required
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label>Password</label>
              <input
                style={{ display: "block", width: "100%", padding: 10, borderRadius: 10 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                type="password"
                required
              />
            </div>

            <button
              className="btn btnPrimary"
              type="submit"
              disabled={loading}
              style={{ width: "100%", justifyContent: "center" }}
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          {msg && (
            <div style={{ marginTop: 14, whiteSpace: "pre-wrap", opacity: 0.95 }}>
              {msg}
            </div>
          )}

          <div style={{ marginTop: 16, opacity: 0.85 }}>
            <Link to="/" style={{ color: "#ffd764" }}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
