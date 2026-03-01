// src/stbConfig.js
export const STB = {
  // Rules
  artistMinBaselinePct: 51,

  // Artist unlock schedule (your 30/40/30 idea)
  // Stage 1: presale locked + assets delivered -> % available
  presaleLockedPct: 30,
  milestone2Pct: 40,
  milestone3Pct: 30,

  // Time guidance
  minLeadTimeDaysRecommended: 90,

  // Platform fee rules
  platformFeePrimaryPct: 7, // share purchase, listing fee, partner fee
  platformFeeResalePct: 5,  // share resale (secondary market)

  // Affiliate rules
  affiliateCutOfPlatformFeePct: 20, // 20% of platform fee (NOT artist/investor)

  // Withdrawals
  minWithdrawalUsd: 20,

  // Listing fees
  listing: {
    singleUsd: 50,
    albumUsd: 100,
  },
};
