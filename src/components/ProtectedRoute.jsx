import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getSessionUser, getMyProfile } from "../lib/auth";

export default function ProtectedRoute({ children, requireRole }) {
  const [ready, setReady] = useState(false);
  const [ok, setOk] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    (async () => {
      const user = await getSessionUser();
      if (!user) { setOk(false); setReady(true); return; }
      const profile = await getMyProfile();
      if (requireRole && profile?.role !== requireRole) { setOk(false); setReady(true); return; }
      setOk(true); setReady(true);
    })();
  }, [requireRole]);

  if (!ready) return <div className="container"><div className="notice">Loading…</div></div>;
  if (!ok) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return children;
}
