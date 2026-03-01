import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import BuyShares from "./pages/BuyShares";
import Success from "./pages/Success";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Artists from "./pages/Artists";
import Projects from "./pages/Projects";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div className="App">
      <header style={header}>
        <Link to="/" style={brand}>
          <span style={{ fontWeight: 900, letterSpacing: 0.5 }}>SplitDaBag</span>
        </Link>
        <nav style={nav}>
          <Link to="/projects" style={navLink}>Projects</Link>
          <Link to="/artists" style={navLink}>Artists</Link>
          <Link to="/buy" style={navLink}>Buy</Link>
          <Link to="/login" style={navLink}>Login</Link>
          <Link to="/signup" style={cta}>Get Started</Link>
        </nav>
      </header>

      <main style={{ minHeight: "calc(100vh - 74px)" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/buy" element={<BuyShares />} />
          <Route path="/success" element={<Success />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

const header = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 18px",
  borderBottom: "1px solid rgba(201,162,74,0.18)",
  background: "#0b0b0c",
  position: "sticky",
  top: 0,
  zIndex: 10,
};

const brand = {
  color: "#C9A24A",
  textDecoration: "none",
  fontSize: 18,
};

const nav = { display: "flex", alignItems: "center", gap: 14 };

const navLink = {
  color: "rgba(255,255,255,0.86)",
  textDecoration: "none",
  fontSize: 14,
};

const cta = {
  padding: "8px 12px",
  borderRadius: 999,
  background: "#C9A24A",
  color: "#0b0b0c",
  textDecoration: "none",
  fontWeight: 800,
  fontSize: 14,
};
