import React from "react";
import { Link, NavLink } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Layout({ children }) {
  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <>
      <header className="nav">
        <div className="navInner">
          <Link to="/" className="brand">SplitDaBag</Link>
          <nav className="navLinks">
            <NavLink className="link" to="/projects">Projects</NavLink>
            <NavLink className="link" to="/artists">Artists</NavLink>
            <NavLink className="link" to="/buy">Buy</NavLink>
            <NavLink className="link" to="/dashboard">Dashboard</NavLink>
            <NavLink className="link" to="/login">Login</NavLink>
            <NavLink className="btn" to="/signup">Get Started</NavLink>
            <button onClick={signOut} className="btnGhost" style={{ cursor: "pointer" }}>Sign out</button>
          </nav>
        </div>
      </header>
      {children}
    </>
  );
}
