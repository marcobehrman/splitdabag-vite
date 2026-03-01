import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";

export default function BuyShares() {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [shares, setShares] = useState(1);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      setMsg("");
      const { data, error } = await supabase
        .from("projects")
        .select("id,title,share_price_cents,total_shares,shares_sold")
        .order("created_at", { ascending: false });

      if (error) {
        setMsg(error.message);
        return;
      }
      setProjects(data || []);
      if ((data || []).length) setProjectId((data || [])[0].id);
    })();
  }, []);

  const selected = useMemo(
    () => projects.find((p) => p.id === projectId) || null,
    [projects, projectId]
  );

  const pricePerShare = (selected?.share_price_cents || 0) / 100;
  const available = Math.max(
    0,
    (selected?.total_shares || 0) - (selected?.shares_sold || 0)
  );

  const total = Math.max(0, Number(shares) || 0) * pricePerShare;

  async function startCheckout() {
    setMsg("");

    const qty = Math.max(1, Math.floor(Number(shares) || 1));
    if (!selected) return;
    if (qty > available) {
      setMsg(`Only ${available} shares left for this project.`);
      return;
    }

    setLoading(true);
    try {
      // Require login so the Edge Function can attach the buyer to the purchase.
      const {
        data: { session },
      } = await supabase.auth.getSession();

      const token = session?.access_token;
      if (!token) {
        setMsg("Please log in before checking out.");
        return;
      }

      const { data, error } = await supabase.functions.invoke(
        "create-checkout-session",
        {
          body: {
            projectId: selected.id,
            shares: qty,
            // IMPORTANT: in prod, pass your real domain
            success_url: `${window.location.origin}/success`,
            cancel_url: `${window.location.origin}/buy`,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (error) throw error;
      if (!data?.url) throw new Error("Missing checkout URL");

      window.location.href = data.url;
    } catch (e) {
      const message = e?.message || String(e);
      if (message === "Failed to fetch") {
        setMsg(
          "Checkout request failed (browser blocked it). This is usually a CORS/origin mismatch or the Edge Function isn't deployed. Make sure the Supabase function 'create-checkout-session' is deployed, and that the function allows your exact site origin (splitdabag.com vs www.splitdabag.com)."
        );
      } else {
        setMsg(message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="heroPage"
      style={{ backgroundImage: "url(/images/buy-hero.jpg)" }}
    >
      <div className="heroInner">
        <div className="heroCard" style={{ maxWidth: 760 }}>
          <h2 style={{ marginTop: 0 }}>Buy Shares</h2>

          {msg && (
            <div
              style={{
                marginBottom: 12,
                padding: 10,
                border: "1px solid rgba(212,175,55,0.25)",
                borderRadius: 10,
                background: "rgba(0,0,0,0.25)",
              }}
            >
              {msg}
            </div>
          )}

          <div style={{ marginBottom: 12 }}>
            <div style={{ marginBottom: 6, fontSize: 13, opacity: 0.85 }}>
              Project
            </div>
            <select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              style={{ width: "100%", padding: 10, borderRadius: 10 }}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title || p.id}
                </option>
              ))}
            </select>
          </div>

          {selected && (
            <div style={{ marginBottom: 14, fontSize: 14, lineHeight: 1.5 }}>
              <div>
                <b>Available:</b> {available}
              </div>
              <div>
                <b>Price per share:</b> ${pricePerShare.toFixed(2)}
              </div>
            </div>
          )}

          <div style={{ marginBottom: 12 }}>
            <div style={{ marginBottom: 6, fontSize: 13, opacity: 0.85 }}>
              Shares to buy
            </div>
            <input
              type="number"
              min="1"
              value={shares}
              onChange={(e) => setShares(e.target.value)}
              style={{ width: "100%", padding: 10, borderRadius: 10 }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <b>Total:</b> ${total.toFixed(2)}
          </div>

          <button
            className="btn btnPrimary"
            onClick={startCheckout}
            disabled={loading || !selected}
            style={{
              width: "100%",
              justifyContent: "center",
              padding: "12px 14px",
              cursor: "pointer",
            }}
          >
            {loading ? "Starting checkout…" : "Checkout with Stripe"}
          </button>
        </div>
      </div>
    </div>
  );
}
