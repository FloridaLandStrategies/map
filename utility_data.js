// Seminole Electric Cooperative — VERIFIED facility locations only
// Coordinates sourced from Global Energy Monitor plant tracker (gem.wiki),
// cross-referenced against EIA Form 860 generator data. Marked "(exact)" by source.
// Built: June 2026. Unverified facilities (solar sites, HQ) intentionally omitted
// rather than estimated — see chat for details on what was dropped and why.

const SEMINOLE_FACILITIES = [
  {
    n: "Seminole Generating Station (SGS) & Combined Cycle Facility (SCCF)",
    type: "Coal (Unit 2) + Natural gas combined cycle",
    cap: "717 MW coal + 1,183 MW gas combined cycle",
    lat: 29.733883, lng: -81.632400,
    county: "Putnam",
    notes: "890 N US Hwy 17, Palatka, FL 32177. Unit 1 (coal) retired Jan 2024. Coordinates verified via Global Energy Monitor plant tracker.",
    source: "gem.wiki, EIA Form 860"
  },
  {
    n: "Richard J. Midulla Generating Station (MGS)",
    type: "Natural gas combined cycle + peaking turbines",
    cap: "853 MW (543 MW CCU1 + 4×62 MW gas turbines)",
    lat: 27.641667, lng: -81.962500,
    county: "Hardee",
    notes: "Bowling Green, Hardee County. Coordinates verified via Global Energy Monitor plant tracker.",
    source: "gem.wiki, EIA Form 860"
  },
];

// NOTE: Cooperative Solar sites (Columbia, Gadsden, Gilchrist, Putnam/Tupelo counties),
// Seminole HQ (Tampa), and member cooperative county-level service territory markers
// were removed from this layer because precise coordinates could not be independently
// verified in this build. Adding them back requires either:
//   1) Verified coordinates from Seminole/member co-op GIS data, or
//   2) Manual geocoding (Google Maps "copy coordinates") of confirmed addresses
const MEMBER_COOPS = [];
