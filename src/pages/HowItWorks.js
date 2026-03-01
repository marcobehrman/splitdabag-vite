import React from "react";

export default function HowItWorks() {
  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">How it works • Rules & flow</div>
        <h2 className="h2" style={{ marginTop: 10 }}>The Split Da Bag flow</h2>
        <p className="small">
          This is the simple version (MVP). We can tighten compliance language later.
        </p>

        <hr className="hr" />

        <div className="cardSoft">
          <div className="h2">1) Artist creates a project</div>
          <div className="small" style={{ marginTop: 6 }}>
            Pick a package tier (Bronze/Silver/Gold/Platinum), set share cap + share price, upload promo assets,
            and set a presale date (locked once published).
          </div>
        </div>

        <div className="cardSoft" style={{ marginTop: 12 }}>
          <div className="h2">2) Fans buy shares during presale</div>
          <div className="small" style={{ marginTop: 6 }}>
            Fans support projects early. Payouts (if any) come from the investor pool tied to that project.
          </div>
        </div>

        <div className="cardSoft" style={{ marginTop: 12 }}>
          <div className="h2">3) Withdrawals unlock by tier + milestones</div>
          <div className="small" style={{ marginTop: 6 }}>
            Bronze: can sell early but withdrawals start only after masters uploaded + presale locked (then 30/40/30).
            <br />
            Silver: early trigger up to 20% until music submitted.
            <br />
            Gold: early trigger up to 40% (admin verified).
            <br />
            Platinum: early trigger up to 50% + booking setup.
          </div>
        </div>

        <div className="cardSoft" style={{ marginTop: 12 }}>
          <div className="h2">4) Revenue splits are transparent</div>
          <div className="small" style={{ marginTop: 6 }}>
            “Investor %” scales with how many shares were actually sold. Unsold investor portion stays with the artist.
          </div>
        </div>

        <div className="cardSoft" style={{ marginTop: 12 }}>
          <div className="h2">Affiliate rule</div>
          <div className="small" style={{ marginTop: 6 }}>
            Affiliates earn from the platform fee only (not from artist revenue, not from investor payouts).
            If both an artist affiliate + fan affiliate are involved, the affiliate pool splits 50/50.
          </div>
        </div>
      </div>

      <div className="card">
        <div className="h2">What we build next</div>
        <div className="small" style={{ marginTop: 10, lineHeight: 1.65 }}>
          <ul>
            <li>Project public pages with purchase flow</li>
            <li>Uploads (artwork / promo / masters) via Supabase Storage</li>
            <li>Withdrawal request workflow + admin approvals</li>
            <li>Stripe webhooks → real ledgering + affiliate tracking</li>
          </ul>
        </div>

        <hr className="hr" />

        <div className="badge warn">Disclosure</div>
        <div className="small" style={{ marginTop: 8 }}>
          MVP is planning UI. Real payments and payout promises require legal + compliance.
        </div>
      </div>
    </div>
  );
}
