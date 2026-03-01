import React, { useMemo, useState } from "react";

const money = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(
    isFinite(n) ? n : 0
  );

export default function Artists() {
  const [monthlyNet, setMonthlyNet] = useState(5000);
  const [sharePrice, setSharePrice] = useState(5);
  const [totalShares, setTotalShares] = useState(10000);
  const [sharesSold, setSharesSold] = useState(1000);
  const [artistSplit, setArtistSplit] = useState(60);
  const [investorSplit, setInvestorSplit] = useState(35);
  const [platformFee, setPlatformFee] = useState(5);

  const calc = useMemo(() => {
    const total = Number(totalShares) || 0;
    const sold = Math.max(0, Math.min(total, Number(sharesSold) || 0));
    const price = Number(sharePrice) || 0;
    const cap = total * price;
    const raised = sold * price;
    const soldRatio = total ? sold / total : 0;

    const net = Number(monthlyNet) || 0;
    const totalPct =
      (Number(artistSplit) || 0) +
      (Number(investorSplit) || 0) +
      (Number(platformFee) || 0);

    // Normalize if user types totals not equal to 100
    const a = totalPct ? (Number(artistSplit) || 0) / totalPct : 0;
    const i = totalPct ? (Number(investorSplit) || 0) / totalPct : 0;
    const p = totalPct ? (Number(platformFee) || 0) / totalPct : 0;

    // Investors only get paid on the portion actually sold
    const investorPaidPct = i * soldRatio;
    const artistKeepsUnSoldPct = i * (1 - soldRatio);

    const artistMonthly = net * (a + artistKeepsUnSoldPct);
    const investorMonthly = net * investorPaidPct;
    const platformMonthly = net * p;

    return {
      total,
      sold,
      cap,
      raised,
      soldRatio,
      totalPct,
      artistMonthly,
      investorMonthly,
      platformMonthly,
      artistYearly: artistMonthly * 12,
      investorYearly: investorMonthly * 12,
      platformYearly: platformMonthly * 12,
      perShareMonthly: sold ? investorMonthly / sold : 0,
      remaining: Math.max(0, total - sold),
    };
  }, [monthlyNet, sharePrice, totalShares, sharesSold, artistSplit, investorSplit, platformFee]);

  return (
    <div
      className="heroPage"
      style={{ backgroundImage: "url(/images/artists-hero.jpg)" }}
    >
      <div className="heroInner">
        <div className="heroCard">
          <h1 className="heroTitle">For Artists</h1>
          <p className="heroSub">
            Quick earnings estimator for the private beta. Investor payouts scale
            with how many shares actually sell. Unsold investor portion stays
            with the artist (your fairness rule).
          </p>

          <div className="grid2">
            <div className="card">
              <div className="muted" style={{ fontWeight: 800, marginBottom: 8 }}>
                Project calculator
              </div>

              <label className="label">Monthly Net Receipts (USD)</label>
              <input
                className="input"
                value={monthlyNet}
                type="number"
                onChange={(e) => setMonthlyNet(Number(e.target.value))}
              />
              <div className="muted">
                Net after distributor/DSP fees + approved adjustments.
              </div>

              <label className="label">Share Price (USD)</label>
              <input
                className="input"
                value={sharePrice}
                type="number"
                onChange={(e) => setSharePrice(Number(e.target.value))}
              />

              <label className="label">Total Shares Offered (Cap)</label>
              <input
                className="input"
                value={totalShares}
                type="number"
                onChange={(e) => setTotalShares(Number(e.target.value))}
              />

              <label className="label">Shares Sold (so far)</label>
              <input
                className="input"
                value={sharesSold}
                type="number"
                onChange={(e) => setSharesSold(Number(e.target.value))}
              />

              <div className="muted" style={{ marginTop: 10 }}>
                Shares remaining: {calc.remaining} • Raised (estimate): {money(calc.raised)} •
                Sold ratio: {(calc.soldRatio * 100).toFixed(1)}%
              </div>
            </div>

            <div className="card">
              <div className="muted" style={{ fontWeight: 800, marginBottom: 8 }}>
                Split settings
              </div>

              <label className="label">Artist Split % (min 51%)</label>
              <input
                className="input"
                value={artistSplit}
                type="number"
                onChange={(e) => setArtistSplit(Number(e.target.value))}
              />

              <label className="label">Investor Split % (target)</label>
              <input
                className="input"
                value={investorSplit}
                type="number"
                onChange={(e) => setInvestorSplit(Number(e.target.value))}
              />

              <label className="label">Platform Fee %</label>
              <input
                className="input"
                value={platformFee}
                type="number"
                onChange={(e) => setPlatformFee(Number(e.target.value))}
              />

              <div className="muted" style={{ marginTop: 10 }}>
                Validation: Total split = {calc.totalPct.toFixed(0)}% • Artist ≥ 51%: {artistSplit >= 51 ? "✅" : "⚠️"}
              </div>

              <div className="divider" />

              <div style={{ display: "grid", gap: 8 }}>
                <div>
                  <strong>Artist payout (monthly):</strong> {money(calc.artistMonthly)}
                </div>
                <div>
                  <strong>Investor pool (monthly):</strong> {money(calc.investorMonthly)}
                </div>
                <div>
                  <strong>Platform fee (monthly):</strong> {money(calc.platformMonthly)}
                </div>
                <div className="muted">
                  Investor pool per sold share (monthly): {money(calc.perShareMonthly)}
                </div>
              </div>

              <div className="divider" />

              <div style={{ display: "grid", gap: 8 }}>
                <div>
                  <strong>Artist payout (yearly):</strong> {money(calc.artistYearly)}
                </div>
                <div>
                  <strong>Investor pool (yearly):</strong> {money(calc.investorYearly)}
                </div>
                <div>
                  <strong>Platform fee (yearly):</strong> {money(calc.platformYearly)}
                </div>
              </div>
            </div>
          </div>

          <p className="muted" style={{ marginTop: 14 }}>
            Note: Real payouts depend on DSP reports, holds/chargebacks, and your
            accounting rules.
          </p>
        </div>
      </div>
    </div>
  );
}
