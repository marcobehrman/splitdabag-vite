import React, { useMemo, useState } from "react";

const money = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(
    isFinite(n) ? n : 0
  );

export default function Affiliates() {
  const [platformFeePct, setPlatformFeePct] = useState(7);
  const [affiliateCutPct, setAffiliateCutPct] = useState(20);
  const [txnAmount, setTxnAmount] = useState(1000);

  const [hasArtistAffiliate, setHasArtistAffiliate] = useState(true);
  const [hasFanAffiliate, setHasFanAffiliate] = useState(false);

  const [recruitedNewAffiliate, setRecruitedNewAffiliate] = useState(false);

  const platformFee = useMemo(
    () => txnAmount * (platformFeePct / 100),
    [txnAmount, platformFeePct]
  );

  const affiliatePool = useMemo(
    () => platformFee * (affiliateCutPct / 100),
    [platformFee, affiliateCutPct]
  );

  const platformNet = useMemo(
    () => platformFee - affiliatePool,
    [platformFee, affiliatePool]
  );

  const splitCount = useMemo(
    () => (hasArtistAffiliate ? 1 : 0) + (hasFanAffiliate ? 1 : 0),
    [hasArtistAffiliate, hasFanAffiliate]
  );

  const perAffiliate = useMemo(() => {
    if (splitCount === 0) return 0;
    return affiliatePool / splitCount;
  }, [affiliatePool, splitCount]);

  const recruiterBonus = useMemo(
    () => (recruitedNewAffiliate ? 10 : 0),
    [recruitedNewAffiliate]
  );

  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">Affiliate program • Paid from platform fee</div>
        <h2 className="h2" style={{ marginTop: 10 }}>Affiliate rules (official)</h2>

        <div className="small" style={{ lineHeight: 1.6 }}>
          <ul style={{ marginTop: 8 }}>
            <li><b>Affiliates earn 20% of the platform fee</b> (not from artist revenue, not from investor payouts).</li>
            <li>If both an <b>artist affiliate</b> and <b>fan affiliate</b> are involved, the affiliate pool splits <b>50/50</b>.</li>
            <li><b>$10 recruiter bonus</b> (one-time) after the new affiliate becomes “active”.</li>
            <li>Withdrawals: minimum <b>$20</b> (later).</li>
          </ul>
        </div>

        <hr className="hr" />

        <h2 className="h2">Affiliate calculator</h2>

        <div className="grid3" style={{ marginTop: 12 }}>
          <div>
            <div className="label">Transaction amount</div>
            <input
              className="input"
              type="number"
              value={txnAmount}
              onChange={(e) => setTxnAmount(Math.max(0, Number(e.target.value || 0)))}
            />
            <div className="small" style={{ marginTop: 6 }}>
              Example: listing fee, booking fee, share purchase fee, etc.
            </div>
          </div>

          <div>
            <div className="label">Platform fee %</div>
            <input
              className="input"
              type="number"
              value={platformFeePct}
              onChange={(e) => setPlatformFeePct(Number(e.target.value || 0))}
            />
          </div>

          <div>
            <div className="label">Affiliate % of platform fee</div>
            <input
              className="input"
              type="number"
              value={affiliateCutPct}
              onChange={(e) => setAffiliateCutPct(Number(e.target.value || 0))}
            />
          </div>
        </div>

        <hr className="hr" />

        <div className="cardSoft">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div className="badge">Who was involved?</div>
            <div className="row">
              <label className="badge">
                <input
                  type="checkbox"
                  checked={hasArtistAffiliate}
                  onChange={(e) => setHasArtistAffiliate(e.target.checked)}
                />
                Artist affiliate
              </label>
              <label className="badge">
                <input
                  type="checkbox"
                  checked={hasFanAffiliate}
                  onChange={(e) => setHasFanAffiliate(e.target.checked)}
                />
                Fan affiliate
              </label>
            </div>
          </div>

          <div className="small" style={{ marginTop: 10 }}>
            If both are checked, the affiliate pool splits 50/50.
          </div>

          <div className="row" style={{ marginTop: 12 }}>
            <label className="badge">
              <input
                type="checkbox"
                checked={recruitedNewAffiliate}
                onChange={(e) => setRecruitedNewAffiliate(e.target.checked)}
              />
              I recruited an affiliate who became active (+$10 one-time)
            </label>
          </div>
        </div>

        <hr className="hr" />

        <div className="grid3">
          <div className="kpi"><div><div className="k">Platform fee</div><div className="v">{money(platformFee)}</div></div></div>
          <div className="kpi"><div><div className="k">Affiliate pool</div><div className="v">{money(affiliatePool)}</div></div></div>
          <div className="kpi"><div><div className="k">Platform keeps</div><div className="v">{money(platformNet)}</div></div></div>
        </div>

        <div className="grid3" style={{ marginTop: 12 }}>
          <div className="kpi"><div><div className="k">Affiliate payout (each)</div><div className="v">{money(perAffiliate)}</div></div></div>
          <div className="kpi"><div><div className="k">Recruiter bonus</div><div className="v">{money(recruiterBonus)}</div></div></div>
          <div className="kpi"><div><div className="k">Total earned (example)</div><div className="v">{money(perAffiliate + recruiterBonus)}</div></div></div>
        </div>

        <div className="cardSoft" style={{ marginTop: 14 }}>
          <div className="badge warn">Clarity</div>
          <div className="small" style={{ marginTop: 8 }}>
            Affiliates are paid from platform fees only. Fans are paid from shares only.
          </div>
        </div>
      </div>

      <div className="card">
        <div className="h2">Tracking (next)</div>
        <div className="small" style={{ marginTop: 10 }}>
          Next we add:
          <ul>
            <li>Ref link captured in URL (?ref=Ryan)</li>
            <li>Saved in Supabase referrals table</li>
            <li>Stripe webhook inserts commission events</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
