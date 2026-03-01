import React, { useState } from "react";
import { supabase } from "../supabase";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendReset(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`
    });

    setLoading(false);
    if (error) return setMsg(error.message);
    setMsg("✅ If that email exists, a reset link was sent.");
  }

  return (
    <div className="card" style={{ maxWidth: 520, margin: "0 auto" }}>
      <div className="badge warn">Reset</div>
      <h2 className="h2" style={{ marginTop: 10 }}>Forgot password</h2>

      <form onSubmit={sendReset} style={{ marginTop: 12 }}>
        <div className="label">Email</div>
        <input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} />

        <div className="row" style={{ marginTop: 14 }}>
          <button className="btn" disabled={loading}>
            {loading ? "Sending…" : "Send reset link"}
          </button>
        </div>

        {msg && <div className="small" style={{ marginTop: 10 }}>{msg}</div>}
      </form>
    </div>
  );
}
