import React, { useState } from "react";
import { STB } from "../stbConfig";

export default function Admin() {
  const [platformFeePct, setPlatformFeePct] = useState(STB.platformFeePct);
  const [affiliateCut, setAffiliateCut] = useState(STB.affiliateCutOfPlatformFeePct);

  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">Admin (demo)</div>
        <h2 className="h2" style={{ marginTop: 10 }}>Global settings</h2>
        <p className="small">
          Right now this is only a UI mock. Later you’ll store these in a database and lock this page behind login.
        </p>

        <hr className="hr" />

        <div className="grid3">
          <div>
            <div className="label">Platform fee % (global)</div>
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
              value={affiliateCut}
              onChange={(e) => setAffiliateCut(Number(e.target.value || 0))}
            />
          </div>

          <div className="cardSoft">
            <div className="small">
              Later: Save button → writes to DB → calculators auto-update.
              <br />
              For now: STB config file is your “source of truth”.
            </div>
          </div>
        </div>

        <div className="cardSoft" style={{ marginTop: 12 }}>
          <div className="badge warn">Important</div>
          <div className="small" style={{ marginTop: 8 }}>
            Platform fee applies to: share buys, resells, listing fees, partner fees.
            <br />
            No platform fee on withdrawals.
          </div>
        </div>
      </div>

      <div className="card">
        <div className="h2">Current config (file)</div>
        <div className="small">
          Platform fee: <b>{STB.platformFeePct}%</b><br/>
          Affiliate cut: <b>{STB.affiliateCutOfPlatformFeePct}%</b><br/>
          Min withdrawal: <b>${STB.minWithdrawalUsd}</b><br/>
          Single listing: <b>${STB.listing.singleUsd}</b><br/>
          Album listing: <b>${STB.listing.albumUsd}</b>
        </div>
      </div>
    </div>
  );
}
