import React, { useState } from "react";
import { supabase } from "../supabase";

export default function UpdatePassword() {
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function update(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    const { error } = await supabase.auth.updateUser({ password: pw });

    setLoading(false);
    if (error) return setMsg(error.message);
    setMsg("✅ Password updated. You can now log in.");
  }

  return (
    <div className="card" style={{ maxWidth: 520, margin: "0 auto" }}>
      <div className="badge good">Set new password</div>
      <h2 className="h2" style={{ marginTop: 10 }}>Update password</h2>

      <form onSubmit={update} style={{ marginTop: 12 }}>
        <div className="label">New password</div>
        <input className="input" type="password" value={pw} onChange={(e)=>setPw(e.target.value)} />

        <div className="row" style={{ marginTop: 14 }}>
          <button className="btn" disabled={loading}>
            {loading ? "Saving…" : "Save new password"}
          </button>
        </div>

        {msg && <div className="small" style={{ marginTop: 10 }}>{msg}</div>}
      </form>
    </div>
  );
}
