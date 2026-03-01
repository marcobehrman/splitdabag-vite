import React, { useState } from "react";
import { supabase } from "../supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function signIn() {
    setMsg("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMsg(error.message);
    else window.location.href = "/buy";
  }

  async function signUp() {
    setMsg("");
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setMsg(error.message);
    else setMsg("Signup success. Check your email if confirmation is enabled.");
  }

  return (
    <div style={{ maxWidth: 420, margin: "40px auto" }}>
      <h2>Login</h2>
      {msg && <div style={{ background: "#ffd9d9", padding: 10 }}>{msg}</div>}
      <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="email" style={{ width:"100%", padding:10, marginTop:10 }} />
      <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="password" type="password" style={{ width:"100%", padding:10, marginTop:10 }} />
      <div style={{ display:"flex", gap:10, marginTop:10 }}>
        <button onClick={signIn} style={{ padding:"10px 16px" }}>Login</button>
        <button onClick={signUp} style={{ padding:"10px 16px" }}>Sign Up</button>
      </div>
    </div>
  );
}
