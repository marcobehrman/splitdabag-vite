import React, { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { hero } from "../lib/assets";

export default function Signup() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [loading,setLoading]=useState(false);
  const [msg,setMsg]=useState("");

  async function onSignup(e){
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try{
      const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${siteUrl}/dashboard` }
      });
      if (error) throw error;

      if (data?.user && !data?.session) {
        setMsg("Signup successful. Check your email to confirm your account.");
      } else {
        setMsg("Signup successful. You can now log in.");
      }
    }catch(err){
      setMsg(err?.message || String(err));
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="hero" style={{ backgroundImage: `url(${hero("signup-hero.jpg")})` }}>
      <div className="card" style={{ width:"min(520px,100%)" }}>
        <h2 className="h2">Create your account</h2>
        <p className="p">Join the beta. Start investing and supporting artists.</p>

        <form onSubmit={onSignup}>
          <label className="fieldLabel">Email</label>
          <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />

          <label className="fieldLabel">Password</label>
          <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />

          <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginTop: 16 }}>
            <button className="btn" disabled={loading} style={{ cursor:"pointer" }}>
              {loading ? "Creating account..." : "Create account"}
            </button>
            <Link className="btnGhost" to="/login">Already have one?</Link>
          </div>
        </form>

        {msg && <div className="notice">{msg}</div>}
      </div>
    </div>
  );
}
