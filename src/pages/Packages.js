import React from "react";
import { CONFIG } from "../config";

const money = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);

export default function Packages() {
  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">Packages</div>
        <h1 className="h1" style={{ marginTop: 10 }}>Choose your tier</h1>
        <p className="small">
          Tiers control what you can upload to start fundraising and how withdrawals unlock.
          Presale dates lock once set.
        </p>

        <hr className="hr" />

        <div className="grid3">
          <div className="cardSoft">
            <div className="badge">BRONZE</div>
            <div className="h2" style={{ marginTop: 8 }}>For everyone</div>
            <div className="small" style={{ lineHeight: 1.7 }}>
              Single: <b>{money(CONFIG.listingFeeSingleBronze)}</b><br/>
              Album: <b>{money(CONFIG.listingFeeAlbumBronze)}</b><br/><br/>
              <b>Can sell shares</b> after artwork + promo + masters uploaded.<br/>
              <b>Withdrawals locked</b> until masters uploaded + presale locked.<br/>
              Then: <b>{CONFIG.presaleLockedPct}/{CONFIG.milestoneMidPct}/{CONFIG.finalReleasePct}</b>
            </div>
          </div>

          <div className="cardSoft">
            <div className="badge">SILVER</div>
            <div className="h2" style={{ marginTop: 8 }}>Established (20k+)</div>
            <div className="small" style={{ lineHeight: 1.7 }}>
              Single: <b>{money(CONFIG.listingFeeSingleSilver)}</b><br/>
              Album: <b>{money(CONFIG.listingFeeAlbumSilver)}</b><br/><br/>
              Can raise with artwork + promo (no masters needed at start).<br/>
              Early withdrawal cap: <b>{CONFIG.earlyWithdrawCaps.silver}%</b> until music submitted.<br/>
              After music submitted: <b>{CONFIG.presaleLockedPct}/{CONFIG.milestoneMidPct}/{CONFIG.finalReleasePct}</b>
            </div>
          </div>

          <div className="cardSoft">
            <div className="badge">GOLD</div>
            <div className="h2" style={{ marginTop: 8 }}>Proven (100k+)</div>
            <div className="small" style={{ lineHeight: 1.7 }}>
              Entry: <b>{money(CONFIG.listingFeeGold)}</b><br/><br/>
              Early withdrawal cap: <b>{CONFIG.earlyWithdrawCaps.gold}%</b> until music submitted.<br/>
              Includes “Where to spend the money” directory (legit options, no guarantees).<br/>
              After music submitted: <b>{CONFIG.presaleLockedPct}/{CONFIG.milestoneMidPct}/{CONFIG.finalReleasePct}</b>
            </div>
          </div>

          <div className="cardSoft" style={{ gridColumn: "span 3" }}>
            <div className="badge">PLATINUM</div>
            <div className="h2" style={{ marginTop: 8 }}>Top tier + Booking Setup</div>
            <div className="small" style={{ lineHeight: 1.7 }}>
              Entry: <b>{money(CONFIG.listingFeePlatinum)}</b><br/>
              Early withdrawal cap: <b>{CONFIG.earlyWithdrawCaps.platinum}%</b> until music submitted.<br/>
              Includes booking setup + partner-ready profile + routing tools.<br/>
              After music submitted: <b>{CONFIG.presaleLockedPct}/{CONFIG.milestoneMidPct}/{CONFIG.finalReleasePct}</b>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="badge warn">Important</div>
        <div className="small" style={{ lineHeight: 1.7 }}>
          This is a planning prototype UI. If you accept payments or promise returns, consult counsel for
          securities + payments compliance. Also build fraud/chargeback holds before same-day payouts.
        </div>
      </div>
    </div>
  );
}
