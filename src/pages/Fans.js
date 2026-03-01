import React, { useMemo, useState } from "react";

const money = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(
    isFinite(n) ? n : 0
  );

export default function Fans() {
  const [monthlyNet, setMonthlyNet] = useState(5000);
  const [investorSplitPct, setInvestorSplitPct] = useState(35);

  const [totalShares, setTotalShares] = useState(10000);
  const [sharesSold, setSharesSold] = useState(1000);

  const [sharePrice, setSharePrice] = useState(5);
  const [sharesYouBuy, setSharesYouBuy] = useState(100);

  const safeSharesSold = useMemo(
    () => Math.min(Math.max(0, sharesSold), Math.max(0, totalShares)),
    [sharesSold, totalShares]
  );
  const soldRatio = useMemo(
    () => (totalShares > 0 ? safeSharesSold / totalShares : 0),
    [safeSharesSold, totalShares]
  );

  const effectiveInvestorPct = useMemo(
    () => investorSplitPct * soldRatio,
    [investorSplitPct, soldRatio]
  );

  const investorPool = useMemo(
    () => monthlyNet * (effectiveInvestorPct / 100),
    [monthlyNet, effectiveInvestorPct]
  );

  const payoutPerShareMonthly = useMemo(() => {
    if (safeSharesSold <= 0) return 0;
    return investorPool / safeSharesSold;
  }, [investorPool, safeSharesSold]);

  const yourMonthly = useMemo(
    () => payoutPerShareMonthly * Math.max(0, sharesYouBuy),
    [payoutPerShareMonthly, sharesYouBuy]
  );
  const yourYearly = useMemo(() => yourMonthly * 12, [yourMonthly]);

  const yourCost = useMemo(
    () => Math.max(0, sharesYouBuy) * Math.max(0, sharePrice),
    [sharesYouBuy, sharePrice]
  );

  const sharesRemaining = useMemo(
    () => Math.max(0, totalShares - safeSharesSold),
    [totalShares, safeSharesSold]
  );

  const raisedEstimate = useMemo(
    () => safeSharesSold * Math.max(0, sharePrice),
    [safeSharesSold, sharePrice]
  );

  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">For Fans • Quick calculator</div>
        <h2 className="h2" style={{ marginTop: 10 }}>Estimate your share payout</h2>
        <p className="small">
          This is not a promise. Results depend on real net receipts and reporting cycles.
          Investor payouts apply only to the portion of shares actually sold.
        </p>

        <div className="grid3" style={{ marginTop: 12 }}>
          <div>
            <div className="label">Monthly Net Receipts (USD)</div>
            <input
              className="input"
              type="number"
              value={monthlyNet}
              onChange={(e) => setMonthlyNet(Math.max(0, Number(e.target.value || 0)))}
            />
          </div>

          <div>
            <div className="label">Investor Split % (target)</div>
            <input
              className="input"
              type="number"
              value={investorSplitPct}
              onChange={(e) => setInvestorSplitPct(Number(e.target.value || 0))}
            />
          </div>

          <div>
            <div className="label">Total Shares Offered (Cap)</div>
            <input
              className="input"
              type="number"
              value={totalShares}
              onChange={(e) => setTotalShares(Math.max(0, Number(e.target.value || 0)))}
            />
          </div>

          <div>
            <div className="label">Shares Sold (so far)</div>
            <input
              className="input"
              type="number"
              value={sharesSold}
              onChange={(e) => setSharesSold(Math.max(0, Number(e.target.value || 0)))}
            />
          </div>

          <div>
            <div className="label">Share Price (USD)</div>
            <input
              className="input"
              type="number"
              value={sharePrice}
              onChange={(e) => setSharePrice(Math.max(0, Number(e.target.value || 0)))}
            />
          </div>

          <div>
            <div className="label">Shares You Buy</div>
            <input
              className="input"
              type="number"
              value={sharesYouBuy}
              onChange={(e) => setSharesYouBuy(Math.max(0, Number(e.target.value || 0)))}
            />
          </div>

          <div className="cardSoft" style={{ gridColumn: "span 3" }}>
            <div className="small">
              Shares remaining: <b>{sharesRemaining.toLocaleString()}</b> • Raised (estimate):{" "}
              <b>{money(raisedEstimate)}</b> • Sold ratio: <b>{(soldRatio * 100).toFixed(1)}%</b>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="h2">Estimated Results</div>

        <div className="grid3" style={{ marginTop: 12 }}>
          <div className="kpi">
            <div>
              <div className="k">Investor pool (monthly)</div>
              <div className="v">{money(investorPool)}</div>
            </div>
          </div>

          <div className="kpi">
            <div>
              <div className="k">Payout per sold share (monthly)</div>
              <div className="v">{money(payoutPerShareMonthly)}</div>
            </div>
          </div>

          <div className="kpi">
            <div>
              <div className="k">Your payout (monthly)</div>
              <div className="v">{money(yourMonthly)}</div>
            </div>
          </div>
        </div>

        <div className="grid3" style={{ marginTop: 12 }}>
          <div className="kpi">
            <div>
              <div className="k">Your payout (yearly)</div>
              <div className="v">{money(yourYearly)}</div>
            </div>
          </div>

          <div className="kpi">
            <div>
              <div className="k">Your cost (shares × price)</div>
              <div className="v">{money(yourCost)}</div>
            </div>
          </div>

          <div className="kpi">
            <div>
              <div className="k">Effective investor % of revenue</div>
              <div className="v">{effectiveInvestorPct.toFixed(2)}%</div>
            </div>
          </div>
        </div>

        <hr className="hr" />

        <div className="small">
          Investor payout scales with <b>shares sold / total shares</b>. If only 10% of shares sell,
          the investor pool behaves like ~10% of the investor split.
        </div>

        <div className="cardSoft" style={{ marginTop: 12 }}>
          <div className="badge warn">Disclosure</div>
          <div className="small" style={{ marginTop: 8 }}>
            Planning only — no guaranteed returns.
          </div>
        </div>
      </div>
    </div>
  );
}
