// Seminole Electric Cooperative — publicly disclosed facility & service data
// Source: seminole-electric.com (Generation, Members pages) — verified [date of build]
// NOTE: Precise transmission line routing is not publicly published by Seminole
// (standard for critical infrastructure). This layer shows facility locations
// and county-level member cooperative service territory only.

const SEMINOLE_FACILITIES = [
  {n:"Seminole Generating Station (SGS)", type:"Coal-fired generation", cap:"714 MW", lat:29.7858, lng:-81.7245, county:"Putnam", notes:"2,000 acres, north of Palatka, ~60 mi south of Jacksonville"},
  {n:"Seminole Combined Cycle Facility (SCCF)", type:"Natural gas generation", cap:"1,183 MW", lat:29.7870, lng:-81.7200, county:"Putnam", notes:"Adjacent to SGS, opened 2023"},
  {n:"Richard J. Midulla Generating Station (MGS)", type:"Natural gas generation", cap:"624 MW + 314 MW peaking", lat:27.5350, lng:-81.8350, county:"Hardee/Polk line", notes:"Natural gas primary fuel"},
  {n:"Cooperative Solar — Putnam (Tupelo)", type:"Solar", cap:"~75 MW (portion of 298 MW total)", lat:29.6300, lng:-81.8200, county:"Putnam", notes:"One of four cooperative solar sites"},
  {n:"Cooperative Solar — Columbia County", type:"Solar", cap:"portion of 298 MW total", lat:30.1900, lng:-82.6200, county:"Columbia", notes:"One of four cooperative solar sites"},
  {n:"Cooperative Solar — Gadsden County", type:"Solar", cap:"portion of 298 MW total", lat:30.5700, lng:-84.6300, county:"Gadsden", notes:"One of four cooperative solar sites"},
  {n:"Cooperative Solar — Gilchrist County", type:"Solar", cap:"portion of 298 MW total", lat:29.7400, lng:-82.7800, county:"Gilchrist", notes:"One of four cooperative solar sites"},
  {n:"Seminole HQ", type:"Headquarters", cap:"—", lat:28.0631, lng:-82.4994, county:"Hillsborough", notes:"16313 N Dale Mabry Hwy, Tampa"},
];

// Member distribution cooperatives — county centroids (approximate, for reference only)
const MEMBER_COOPS = [
  {coop:"Clay Electric Cooperative", county:"Duval (partial border)", lat:30.33, lng:-81.66, relevant:true},
  {coop:"Clay Electric Cooperative", county:"Clay", lat:29.78, lng:-81.87, relevant:true},
  {coop:"Clay Electric Cooperative", county:"St. Johns (partial)", lat:29.91, lng:-81.39, relevant:true},
  {coop:"Clay Electric Cooperative", county:"Putnam", lat:29.63, lng:-81.85, relevant:true},
  {coop:"Clay Electric Cooperative", county:"Flagler", lat:29.47, lng:-81.30, relevant:true},
  {coop:"Clay Electric Cooperative", county:"Bradford", lat:29.95, lng:-82.17, relevant:false},
  {coop:"Clay Electric Cooperative", county:"Baker", lat:30.33, lng:-82.28, relevant:false},
  {coop:"Clay Electric Cooperative", county:"Columbia", lat:30.19, lng:-82.62, relevant:false},
  {coop:"Clay Electric Cooperative", county:"Union", lat:29.99, lng:-82.35, relevant:false},
  {coop:"Clay Electric Cooperative", county:"Alachua", lat:29.68, lng:-82.36, relevant:false},
  {coop:"Clay Electric Cooperative", county:"Gilchrist", lat:29.74, lng:-82.78, relevant:false},
  {coop:"Clay Electric Cooperative", county:"Levy", lat:29.30, lng:-82.78, relevant:false},
  {coop:"Clay Electric Cooperative", county:"Marion", lat:29.20, lng:-82.10, relevant:true},
  {coop:"Clay Electric Cooperative", county:"Volusia", lat:29.05, lng:-81.20, relevant:true},
  {coop:"Central Florida Electric Cooperative", county:"Alachua", lat:29.68, lng:-82.36, relevant:false},
  {coop:"Central Florida Electric Cooperative", county:"Dixie", lat:29.55, lng:-83.10, relevant:false},
  {coop:"Central Florida Electric Cooperative", county:"Gilchrist", lat:29.74, lng:-82.78, relevant:false},
  {coop:"Central Florida Electric Cooperative", county:"Levy", lat:29.30, lng:-82.78, relevant:false},
  {coop:"SECO Energy", county:"Citrus", lat:28.86, lng:-82.46, relevant:true},
  {coop:"SECO Energy", county:"Hernando", lat:28.55, lng:-82.42, relevant:true},
  {coop:"SECO Energy", county:"Lake", lat:28.76, lng:-81.71, relevant:true},
  {coop:"SECO Energy", county:"Levy", lat:29.30, lng:-82.78, relevant:false},
  {coop:"SECO Energy", county:"Marion", lat:29.20, lng:-82.10, relevant:true},
  {coop:"SECO Energy", county:"Pasco", lat:28.32, lng:-82.43, relevant:true},
  {coop:"SECO Energy", county:"Sumter", lat:28.71, lng:-82.08, relevant:true},
  {coop:"Withlacoochee River Electric Cooperative", county:"Citrus", lat:28.86, lng:-82.46, relevant:true},
  {coop:"Withlacoochee River Electric Cooperative", county:"Hernando", lat:28.55, lng:-82.42, relevant:true},
  {coop:"Withlacoochee River Electric Cooperative", county:"Pasco", lat:28.32, lng:-82.43, relevant:true},
  {coop:"Withlacoochee River Electric Cooperative", county:"Polk", lat:27.97, lng:-81.70, relevant:true},
  {coop:"Withlacoochee River Electric Cooperative", county:"Sumter", lat:28.71, lng:-82.08, relevant:true},
  {coop:"Peace River Electric Cooperative", county:"Brevard", lat:28.27, lng:-80.73, relevant:true},
  {coop:"Peace River Electric Cooperative", county:"DeSoto", lat:27.19, lng:-81.81, relevant:false},
  {coop:"Peace River Electric Cooperative", county:"Hardee", lat:27.50, lng:-81.81, relevant:false},
  {coop:"Peace River Electric Cooperative", county:"Highlands", lat:27.30, lng:-81.36, relevant:false},
  {coop:"Peace River Electric Cooperative", county:"Hillsborough", lat:27.96, lng:-82.30, relevant:true},
  {coop:"Peace River Electric Cooperative", county:"Manatee", lat:27.48, lng:-82.35, relevant:true},
  {coop:"Peace River Electric Cooperative", county:"Osceola", lat:28.10, lng:-81.13, relevant:true},
  {coop:"Peace River Electric Cooperative", county:"Polk", lat:27.97, lng:-81.70, relevant:true},
  {coop:"Peace River Electric Cooperative", county:"Sarasota", lat:27.20, lng:-82.33, relevant:true},
  {coop:"Peace River Electric Cooperative", county:"Indian River", lat:27.66, lng:-80.53, relevant:true},
  {coop:"Glades Electric Cooperative", county:"Glades", lat:26.96, lng:-81.18, relevant:false},
  {coop:"Glades Electric Cooperative", county:"Hendry", lat:26.58, lng:-81.20, relevant:false},
  {coop:"Glades Electric Cooperative", county:"Highlands", lat:27.30, lng:-81.36, relevant:false},
  {coop:"Glades Electric Cooperative", county:"Okeechobee", lat:27.24, lng:-80.86, relevant:false},
];
