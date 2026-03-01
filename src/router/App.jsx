import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";

import Home from "../pages/Home.jsx";
import Projects from "../pages/Projects.jsx";
import Artists from "../pages/Artists.jsx";
import BuyShares from "../pages/BuyShares.jsx";
import Success from "../pages/Success.jsx";
import Login from "../pages/Login.jsx";
import Signup from "../pages/Signup.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import ArtistDashboard from "../pages/ArtistDashboard.jsx";
import Admin from "../pages/Admin.jsx";
import NotFound from "../pages/NotFound.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/artists" element={<Artists />} />
        <Route path="/buy" element={<BuyShares />} />
        <Route path="/success" element={<Success />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/artist" element={<ProtectedRoute><ArtistDashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute requireRole="admin"><Admin /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
