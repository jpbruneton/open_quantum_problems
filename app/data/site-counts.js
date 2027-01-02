// Counts printed on the social-share image. The image is an edge function limited to 2 MB on
// Vercel, so it must not import the catalogue data; scripts/catalogue.test.cjs keeps these exact.
export const SITE_COUNTS = { entries: 286, claimedSolved: 103, proposals: 56 };
