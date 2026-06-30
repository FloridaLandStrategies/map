// Seminole Electric Cooperative — VERIFIED facility locations only
// Coordinates: user-verified via Google Maps where noted, otherwise sourced
// from Global Energy Monitor plant tracker (gem.wiki). Built: June 2026.
// Solar sites, HQ, and member co-op boundaries omitted — not yet verified.

const SEMINOLE_FACILITIES = [
  {
    n: "Seminole Generating Station (SGS) — Coal Unit",
    type: "Coal-fired generation",
    cap: "717 MW (Unit 2; Unit 1 retired Jan 2024)",
    lat: 29.733883, lng: -81.632400,
    county: "Putnam",
    notes: "890 N US Hwy 17, Palatka, FL 32177. Coordinates verified via Global Energy Monitor plant tracker.",
    source: "gem.wiki, EIA Form 860"
  },
  {
    n: "Seminole Combined Cycle Facility (SCCF)",
    type: "Natural gas combined cycle",
    cap: "1,183 MW",
    lat: 29.727602611335577, lng: -81.63026852787804,
    county: "Putnam",
    notes: "Adjacent to SGS, opened 2023. Coordinates verified by user via Google Maps.",
    source: "User-verified, Google Maps"
  },
  {
    n: "Richard J. Midulla Generating Station (MGS)",
    type: "Natural gas combined cycle + peaking turbines",
    cap: "853 MW (543 MW CCU1 + 4×62 MW gas turbines)",
    lat: 27.64111689347427, lng: -81.96196910159178,
    county: "Hardee",
    notes: "Bowling Green, Hardee County. Coordinates verified by user via Google Maps.",
    source: "User-verified, Google Maps"
  },
  {
    n: "Shady Hills Combined Cycle Facility (SHCCF)",
    type: "Natural gas combined cycle",
    cap: "573 MW (winter rating)",
    lat: 28.366432358127053, lng: -82.55901229273826,
    county: "Pasco",
    notes: "14240 Merchant Energy Way, Pasco County. Built by Shady Hills Energy Center LLC (GE subsidiary) under tolling agreement; Seminole acquired SHEC outright in December 2024. Interconnects to Duke Energy Florida 230kV system. Coordinates verified by user via Google Maps.",
    source: "User-verified, Google Maps; Florida PSC filings"
  },
];

// Member co-op county boundaries and solar sites still pending verification.
const MEMBER_COOPS = [];
