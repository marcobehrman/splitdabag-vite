import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { hero } from "../lib/assets";

export default function Login() {
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from || "/dashboard";

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [msg,setMsg]=useState("");
  const [loading,setLoading]=useState(false);

  async function onLogin(e){
    e.preventDefault();
    try{
      setMsg("");
      setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      nav(from, { replace:true });
    }catch(err){
      setMsg(err?.message || String(err));
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="hero" style={{ backgroundImage: `url(${hero("login-hero.jpg")})` }}>
      <div className="card" style={{ width:"min(520px,100%)" }}>
        <h2 className="h2">Login</h2>
        <p className="p">Sign in to buy shares and view your dashboard.</p>

        <form onSubmit={onLogin}>
          <label className="fieldLabel">Email</label>
          <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />

          <label className="fieldLabel">Password</label>
          <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />

          <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginTop: 16 }}>
            <button className="btn" disabled={loading} style={{ cursor:"pointer" }}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
            <Link className="btnGhost" to="/signup">Create account</Link>
          </div>
        </form>

        {msg && <div className="notice">{msg}</div>}
      </div>
    </div>
  );
}
