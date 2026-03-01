export const CONFIG = {
  // Listing fees
  listingFeeSingleBronze: 50,
  listingFeeAlbumBronze: 100,

  listingFeeSingleSilver: 125,
  listingFeeAlbumSilver: 250,

  listingFeeGold: 500,
  listingFeePlatinum: 1000,

  // Platform
  platformFeePctDefault: 7,
  minWithdrawalUsd: 20,

  // Affiliate
  affiliateCutPctOfPlatformFee: 20,

  // Upload lead time recommendation
  minUploadLeadDays: 60,

  // Standard schedule after music submitted
  presaleLockedPct: 30,
  milestoneMidPct: 40,
  finalReleasePct: 30,

  // Early withdraw caps (before music submitted)
  earlyWithdrawCaps: {
    silver: 20,
    gold: 30,
    platinum: 50,
  },

  // Bronze special rule
  bronzeWithdrawBeforeUnlockPct: 0,
};

// Optional: if you have a separate backend API.
// Leave blank to disable.
export const BACKEND_BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL || "";
