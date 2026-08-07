// Seminole Electric Cooperative — FLS Site Selection Engagement
// Generating facilities: coordinates verified via Google Maps / Global Energy Monitor.
// Site candidates: sourced from First Amendment Exhibit A (7/31/2026) and
// Marion County property search appended to Exhibit A (dated 6/16/2026).
// Built: June 2026. Updated: August 2026.

const SEMINOLE_FACILITIES = [
  // EXISTING GENERATING ASSETS
  {
    n: "Seminole Generating Station (SGS) — Coal Unit",
    type: "Coal-fired generation",
    cap: "717 MW (Unit 2; Unit 1 retired Jan 2024)",
    lat: 29.733883, lng: -81.632400,
    county: "Putnam",
    layer: "SEC Existing Asset",
    color: "#f59e0b",
    notes: "890 N US Hwy 17, Palatka FL 32177. Coordinates verified via Global Energy Monitor.",
    source: "gem.wiki, EIA Form 860"
  },
  {
    n: "Seminole Combined Cycle Facility (SCCF)",
    type: "Natural gas combined cycle",
    cap: "1,183 MW",
    lat: 29.727602611335577, lng: -81.63026852787804,
    county: "Putnam",
    layer: "SEC Existing Asset",
    color: "#f59e0b",
    notes: "Adjacent to SGS, opened 2023. Coordinates verified by user via Google Maps.",
    source: "User-verified, Google Maps"
  },
  {
    n: "Richard J. Midulla Generating Station (MGS)",
    type: "Natural gas combined cycle + peaking turbines",
    cap: "853 MW (543 MW CCU1 + 4x62 MW gas turbines)",
    lat: 27.64111689347427, lng: -81.96196910159178,
    county: "Hardee",
    layer: "SEC Existing Asset",
    color: "#f59e0b",
    notes: "6697 N County Rd 663, Bowling Green FL 33834. Coordinates verified by user via Google Maps.",
    source: "User-verified, Google Maps"
  },
  {
    n: "Shady Hills Combined Cycle Facility (SHCCF)",
    type: "Natural gas combined cycle",
    cap: "573 MW (winter rating)",
    lat: 28.366432358127053, lng: -82.55901229273826,
    county: "Pasco",
    layer: "SEC Existing Asset",
    color: "#f59e0b",
    notes: "14240 Merchant Energy Way, Pasco County. Acquired Dec 2024. Coordinates verified by user via Google Maps.",
    source: "User-verified, Google Maps; Florida PSC filings"
  },
  // SUBSEQUENT REDUCED FEE SITES - GILCHRIST COUNTY
  // Source: First Amendment Exhibit A, eff. 7/31/2026
  {
    n: "Doonan Parcel 01 — Gilchrist County",
    type: "Subsequent Reduced Fee Site",
    cap: "20.003 acres",
    lat: 29.7970, lng: -82.8415,
    county: "Gilchrist",
    layer: "Subsequent Reduced Fee - Gilchrist",
    color: "#06b6d4",
    notes: "Parcel 17-08-15-0000-0002-0015. William & Cynthia Doonan, Bell FL 32619. NON AG ACREAGE (9900). Near NW CR 340.",
    source: "First Amendment Exhibit A, 7/31/2026"
  },
  {
    n: "Doonan Parcel 02 — Gilchrist County",
    type: "Subsequent Reduced Fee Site",
    cap: "20.003 acres",
    lat: 29.7950, lng: -82.8411,
    county: "Gilchrist",
    layer: "Subsequent Reduced Fee - Gilchrist",
    color: "#06b6d4",
    notes: "Parcel 17-08-15-0000-0002-0010. William & Cynthia Doonan, Bell FL 32619. NON AG ACREAGE (9900). Contiguous with Parcel 01.",
    source: "First Amendment Exhibit A, 7/31/2026"
  },
  // SUBSEQUENT REDUCED FEE SITES - LIBERTY COUNTY
  // Source: First Amendment Exhibit A, eff. 7/31/2026
  {
    n: "National Salvage Parcel 01 — Liberty County",
    type: "Subsequent Reduced Fee Site",
    cap: "25.99 acres",
    lat: 30.4030, lng: -84.9760,
    county: "Liberty",
    layer: "Subsequent Reduced Fee - Liberty",
    color: "#f97316",
    notes: "Parcel 002-2S-6W-00880-001. National Salvage & Service LLC, Clear Creek IN. Use: 001000 COMMERCIAL. NE SR 20 corridor.",
    source: "First Amendment Exhibit A, 7/31/2026"
  },
  {
    n: "National Salvage Parcel 02 — Liberty County (POWER PLANT)",
    type: "Subsequent Reduced Fee Site — Power Plant",
    cap: "105.95 acres",
    lat: 30.4010, lng: -84.9745,
    county: "Liberty",
    layer: "Subsequent Reduced Fee - Liberty",
    color: "#f97316",
    notes: "Parcel 003-2S-6W-00891-001. National Salvage & Service LLC. Use: 004110 POWER PLANT. Pre-designated 106-ac site. PRIORITY.",
    source: "First Amendment Exhibit A, 7/31/2026"
  },
  {
    n: "National Salvage Parcel 03 — Liberty County (Utility)",
    type: "Subsequent Reduced Fee Site",
    cap: "0.52 acres",
    lat: 30.3990, lng: -84.9780,
    county: "Liberty",
    layer: "Subsequent Reduced Fee - Liberty",
    color: "#f97316",
    notes: "Parcel 018-1S-5W-00105-001. National Salvage & Service LLC. Use: 009100 UTILITY. NE SR 20 corridor.",
    source: "First Amendment Exhibit A, 7/31/2026"
  },
  // MARION COUNTY PROPERTY SEARCH - PRICED
  // Source: Property Search 6/16/2026, appended to First Amendment Exhibit A
  { n: "I-75 Commerce Center", type: "Marion County Search — Priced", cap: "$44,400,000", lat: 29.0790, lng: -82.1694, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "9880 SW 27th Ave, Ocala FL 34471. Listing #19682727.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Lake Louise", type: "Marion County Search — Priced", cap: "73.72 ac | $10,000,000", lat: 29.1570, lng: -82.1403, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "SW 32nd St, Ocala FL 34471. Listing #19531072.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Forest High Intersection", type: "Marion County Search — Priced", cap: "18 ac | $3,950,000", lat: 29.1520, lng: -82.0900, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "Maricamp Rd & SE 49th Terrace, Ocala FL 34480. Listing #19188364.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Liberty Crossings 9.20 Acres", type: "Marion County Search — Priced", cap: "9.2 ac | $3,500,000", lat: 29.0847, lng: -82.2021, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "SW 95th St & SW 49th Ave, Ocala FL 34476. Listing #19177671.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Skylark Crossing Residential", type: "Marion County Search — Priced", cap: "14.75 ac | $1,595,000", lat: 29.2006, lng: -82.1033, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "NE 25th Ave & NE 14th St, Ocala FL 34470. Listing #19177737.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Apts / Townhomes / Condominiums", type: "Marion County Search — Priced", cap: "11.37 ac | $1,595,000", lat: 29.2006, lng: -82.1116, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "NE 14th St & NE 19th Ave, Ocala FL 34470. Listing #19682919.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Retail Development Opportunity", type: "Marion County Search — Priced", cap: "$1,500,000", lat: 29.2659, lng: -82.1675, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "US Hwy 301 & 441 & NW 77th St, Ocala FL 34475. Listing #19962960.", source: "Marion County Property Search, 6/16/2026" },
  { n: "2 Acres Commercial Outparcel", type: "Marion County Search — Priced", cap: "2.0 ac | $1,500,000", lat: 29.1400, lng: -82.0950, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "SE Maricamp Road (SR 484), Ocala FL 34480. Listing #19862991.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Oakcrest 27.20 Acres", type: "Marion County Search — Priced", cap: "27.2 ac | $1,260,000", lat: 29.2152, lng: -82.1157, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "NE 28th St, Ocala FL 34479. Listing #19880732.", source: "Marion County Property Search, 6/16/2026" },
  { n: "1.6 Acres Commercial", type: "Marion County Search — Priced", cap: "1.57 ac | $1,075,000", lat: 29.1100, lng: -82.1000, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "US HWY 27-301-441 & Belleview Beltway, Ocala FL 34480. Listing #22626777.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Laurel Commons Commercial Outparcels", type: "Marion County Search — Priced", cap: "1.18 ac | $895,000", lat: 29.0910, lng: -82.1860, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "SW Highway 200, Ocala FL 34476. Listing #19917692.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Palm Cay 1.17 Acres", type: "Marion County Search — Priced", cap: "1.17 ac | $795,000", lat: 29.0695, lng: -82.2674, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "SR 200 & SW 106th Pl, Ocala FL. Listing #22629797.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Maricamp Market Center", type: "Marion County Search — Priced", cap: "$750,000", lat: 29.1380, lng: -82.0495, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "Maricamp Road (CR 464), Ocala FL 34472. Listing #19966500.", source: "Marion County Property Search, 6/16/2026" },
  { n: "1.41 Commercial Outparcel", type: "Marion County Search — Priced", cap: "1.41 ac | $695,000", lat: 29.2116, lng: -82.1271, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "NE Jacksonville Road & NE 8th Ave, Ocala FL 34479. Listing #19682946.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Freedom Crossings North", type: "Marion County Search — Priced", cap: "1.01 ac | $659,995", lat: 29.0846, lng: -82.2187, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "SW 95th St & SW 60th Ave, Ocala FL 34476. Listing #19177346.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Baseline Crossings Outparcels", type: "Marion County Search — Priced", cap: "1.07 ac | $650,000", lat: 29.0883, lng: -82.0557, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "9200 SE 58th Ave, Ocala FL 34480. Listing #19177927.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Heather Island Market Center", type: "Marion County Search — Priced", cap: "0.78 ac | $595,000", lat: 29.1167, lng: -82.0272, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "Maricamp Road, Ocala FL 34472. Listing #19177919.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Liberty Crossings Commercial", type: "Marion County Search — Priced", cap: "1.62 ac | $595,000", lat: 29.0847, lng: -82.2031, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "SW 49th Ave & SW 95th St, Ocala FL 34476. Listing #19172630.", source: "Marion County Property Search, 6/16/2026" },
  { n: "1 Acre NE Jacksonville Rd Outparcel", type: "Marion County Search — Priced", cap: "1.04 ac | $395,000", lat: 29.2095, lng: -82.1309, county: "Marion", layer: "Marion County Search", color: "#22c55e", notes: "NE Jacksonville Rd (CR 200A), Ocala FL 34470. Listing #19862477.", source: "Marion County Property Search, 6/16/2026" },
  // MARION COUNTY PROPERTY SEARCH - UNPRICED
  { n: "504 Emerald Road", type: "Marion County Search — Unpriced", cap: "7.52 acres", lat: 29.0984, lng: -82.0048, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "504 Emerald Rd, Ocala FL 34472. Listing #22504347.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Zuber Crossing — 20 Acres", type: "Marion County Search — Unpriced", cap: "19.79 acres", lat: 29.1871, lng: -82.1404, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "SR 326 & CR 25A, Ocala FL. Listing #22626957.", source: "Marion County Property Search, 6/16/2026" },
  { n: "4 Acres Forestry Site", type: "Marion County Search — Unpriced", cap: "4.0 acres", lat: 29.1880, lng: -82.1184, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "Silver Springs Blvd, Ocala FL 34470.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Skylark Crossing Commercial Outparcels", type: "Marion County Search — Unpriced", cap: "1.47 acres", lat: 29.2010, lng: -82.1043, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "1400 NE 25th Ave, Ocala FL 34470.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Baldwin Property", type: "Marion County Search — Unpriced", cap: "~45 acres", lat: 29.2390, lng: -82.1685, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "I-75 / NW 49th St Interchange, Ocala FL 34475. Listing #19801988.", source: "Marion County Property Search, 6/16/2026" },
  { n: "568 Acres — I-75 (Amazon/Chewy Adjacent)", type: "Marion County Search — Unpriced | HIGH PRIORITY", cap: "568 acres", lat: 29.2040, lng: -82.1800, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "I-75 corridor, Ocala FL. Largest tract in search — only generation-scale site in Marion County.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Santos Commercial", type: "Marion County Search — Unpriced", cap: "5.95 acres", lat: 29.1063, lng: -82.0912, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "S HWY 441 & SE 80th St, Ocala FL 34480.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Rayonier Tract — Reddick", type: "Marion County Search — Unpriced", cap: "Acreage TBD", lat: 29.3650, lng: -82.2000, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "343 NW Hwy 225 & NW 125th St, Reddick FL 32686. Raydient/Rayonier timber tract.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Evergreen Village — 105 Acres", type: "Marion County Search — Unpriced", cap: "105.4 acres", lat: 29.2300, lng: -82.1100, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "NE 35th St, Ocala FL 34470 & 34479. 105.4 ac generation-scale site.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Sutton Ranch — 77 Acres", type: "Marion County Search — Unpriced | ANNOTATED TARGET", cap: "77 acres", lat: 29.2090, lng: -82.1309, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "NE Jacksonville Road (CR 200A), Ocala FL 34470. ANNOTATED: 'I think this may be the property being discussed.' Likely primary Marion County target.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Neighborhood Business Park at Palm Cay", type: "Marion County Search — Unpriced", cap: "57.47 acres", lat: 29.0689, lng: -82.2668, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "8940 SW SR 200, Ocala FL 34481. Listing #19903282.", source: "Marion County Property Search, 6/16/2026" },
  { n: "Silver Springs Crossing", type: "Marion County Search — Unpriced", cap: "1.34 acres", lat: 29.2126, lng: -82.0618, county: "Marion", layer: "Marion County Search", color: "#94a3b8", notes: "East Highway 40, Ocala FL 34474. Listing #19082255.", source: "Marion County Property Search, 6/16/2026" },
];

// Member co-op county boundaries and solar sites still pending verification.
const MEMBER_COOPS = [];
