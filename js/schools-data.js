// Julian's University Guide — structured shortlist data for the direction questionnaire.
// Facts are taken only from the site's own school pages and the weekly report of 14 December 2026
// (PJATK: official pja.edu.pl pages, checked 14 December 2026).
// Direction weights are editorial judgements of programme fit (0 = no fit, 3 = core focus), not official data.
// Directions: business (Business/Management), entrepreneurship, design (Design/Media/Communication), hospitality.
window.JULIAN_SCHOOLS = [
  {
    id: "john-cabot", name: "John Cabot University", page: "john-cabot.html",
    city: "Rome", country: "Italy", countryKey: "italy", citySize: "large",
    tier: "top", tierLabel: "Top pick", defaultOrder: 1,
    programmes: "BA Business Administration, International Business, Marketing, Communications, Art & Design",
    meta: ["Rome", "4 years", "€23,700 (2027–28)"],
    blurb: "US-accredited, so the Italian 3-AP rule does not apply; test-optional. Regular Decision 1 March 2027.",
    directions: { business: 3, entrepreneurship: 1, design: 2.5, hospitality: 0 },
    peopleFacing: 0.5, applied: 0.5,
    entryFlags: []
  },
  {
    id: "aur", name: "American University of Rome", page: "aur.html",
    city: "Rome", country: "Italy", countryKey: "italy", citySize: "large",
    tier: "top", tierLabel: "Top pick", defaultOrder: 2,
    programmes: "BS Business Administration · BA Communication & Digital Media",
    meta: ["Rome", "4 years", "€11,000/semester (2026–27)"],
    blurb: "Test-optional; GPA guideline 2.5 with conditional acceptance possible. Rolling: Regular round 1 February 2027.",
    directions: { business: 3, entrepreneurship: 1, design: 2.5, hospitality: 0 },
    peopleFacing: 0.5, applied: 0.5,
    entryFlags: ["May need a GPA-equivalence statement (guideline 2.5)"]
  },
  {
    id: "richmond", name: "Richmond American University London", page: "richmond.html",
    city: "London", country: "United Kingdom", countryKey: "uk", citySize: "large",
    tier: "top", tierLabel: "Top pick", defaultOrder: 3,
    programmes: "Business Enterprise & Innovation, Communications & Media, Advertising & PR, Film, International Business",
    meta: ["London", "4 years", "£18,200 (Sept 2027)"],
    blurb: "UK + US dual degree; GPA guideline 2.8; rolling admissions.",
    directions: { business: 2.5, entrepreneurship: 2.5, design: 3, hospitality: 0 },
    peopleFacing: 0.5, applied: 0.5,
    entryFlags: ["May need a GPA-equivalence statement (guideline 2.8)"]
  },
  {
    id: "hotelschool-the-hague", name: "Hotelschool The Hague", page: "hotelschool-the-hague.html",
    city: "The Hague / Amsterdam", country: "Netherlands", countryKey: "netherlands", citySize: "large",
    tier: "top", tierLabel: "Top pick", defaultOrder: 4,
    programmes: "BA Hospitality Management",
    meta: ["The Hague / Amsterdam", "4 years", "€4,641 + €8,611 Skotel (EEA)"],
    blurb: "US diploma route with a 3.0 GPA guideline; selection with tests and interview. Applications close 1 May 2027.",
    directions: { business: 2, entrepreneurship: 1, design: 0, hospitality: 3 },
    peopleFacing: 1, applied: 1,
    entryFlags: ["May need a GPA-equivalence statement (guideline 3.0)"]
  },
  {
    id: "buas", name: "BUas (Breda)", page: "buas.html",
    city: "Breda", country: "Netherlands", countryKey: "netherlands", citySize: "medium",
    tier: "top", tierLabel: "Top pick", defaultOrder: 5,
    programmes: "Hotel Management · Creative Business",
    meta: ["Breda", "4 years", "€2,771–3,750 a year"],
    blurb: "Selection programmes: Studielink by 1 May 2027. Open Day 23 January 2027.",
    directions: { business: 1.5, entrepreneurship: 1.5, design: 2.5, hospitality: 3 },
    peopleFacing: 0.8, applied: 1,
    entryFlags: []
  },
  {
    id: "hmsm-maastricht", name: "Hotel Management School Maastricht", page: "hmsm-maastricht.html",
    city: "Maastricht", country: "Netherlands", countryKey: "netherlands", citySize: "medium",
    tier: "solid", tierLabel: "Solid option", defaultOrder: 6,
    programmes: "Bachelor Hotel Management (English)",
    meta: ["Maastricht", "4 years"],
    blurb: "Studielink by 1 May 2027. Intro webinars 9 and 19 January 2027.",
    directions: { business: 2, entrepreneurship: 1, design: 0, hospitality: 3 },
    peopleFacing: 1, applied: 1,
    entryFlags: ["Confirm the US diploma route"]
  },
  {
    id: "regents", name: "Regent's University London", page: "regents.html",
    city: "London", country: "United Kingdom", countryKey: "uk", citySize: "large",
    tier: "solid", tierLabel: "Solid option", defaultOrder: 7,
    programmes: "BA (Hons) Business and Entrepreneurship with Foundation",
    meta: ["London", "4 years with Foundation", "£29,950 (Sept 2027)"],
    blurb: "BA Business and Entrepreneurship with Foundation. US diploma guideline 2.0 GPA; scholarships up to £8,000.",
    directions: { business: 2.5, entrepreneurship: 3, design: 0.5, hospitality: 0 },
    peopleFacing: 0.5, applied: 0.5,
    entryFlags: ["Foundation-year route"]
  },
  {
    id: "kozminski", name: "Kozminski University", page: "kozminski.html",
    city: "Warsaw", country: "Poland", countryKey: "poland", citySize: "large",
    tier: "solid", tierLabel: "Solid option", defaultOrder: 8,
    programmes: "Bachelor in Management (management, finance, marketing, entrepreneurship)",
    meta: ["Warsaw", "3 years", "PLN 19,400/semester (yr 1)"],
    blurb: "Bachelor in Management, in English. Applications open 1 February 2027.",
    directions: { business: 3, entrepreneurship: 2, design: 0.5, hospitality: 0 },
    peopleFacing: 0.5, applied: 0.5,
    entryFlags: []
  },
  {
    id: "oxford-brookes", name: "Oxford Brookes (conditional)", page: "oxford-brookes.html",
    city: "Oxford", country: "United Kingdom", countryKey: "uk", citySize: "medium",
    tier: "conditional", tierLabel: "Conditional", defaultOrder: 9,
    programmes: "BSc (Hons) International Hospitality and Tourism Management",
    meta: ["Oxford", "3–4 years", "£18,500 (2027–28)"],
    blurb: "US route lists 3.0 GPA plus SAT/APs/ACT, a likely blocker unless the IB certificates are accepted. UCAS by 13 January 2027.",
    directions: { business: 1.5, entrepreneurship: 0.5, design: 0, hospitality: 3 },
    peopleFacing: 0.9, applied: 0.8,
    entryFlags: ["Likely blocker: US route lists SAT, APs or ACT"]
  },
  {
    id: "webster-leiden", name: "Webster University Leiden", page: "webster-leiden.html",
    city: "Leiden", country: "Netherlands", countryKey: "netherlands", citySize: "medium",
    tier: "new", tierLabel: "New · 14 Dec", defaultOrder: 10,
    programmes: "BS Business Administration",
    meta: ["Leiden", "4 years", "€17,695 (2027–28)"],
    blurb: "US-accredited campus. GPA-equivalent guideline 2.5; rolling admission. Julian may qualify to apply.",
    directions: { business: 3, entrepreneurship: 1, design: 0.5, hospitality: 0 },
    peopleFacing: 0.5, applied: 0.5,
    entryFlags: ["Admissions converts grades to a GPA equivalent (guideline 2.5)"]
  },
  {
    id: "nhl-stenden", name: "NHL Stenden Hospitality Management", page: "nhl-stenden.html",
    city: "Leeuwarden", country: "Netherlands", countryKey: "netherlands", citySize: "medium",
    tier: "new", tierLabel: "New · 14 Dec", defaultOrder: 11,
    programmes: "Hospitality Management",
    meta: ["Leeuwarden", "4 years", "€2,771 (2027–28, EU)"],
    blurb: "A lower-cost Dutch hospitality bachelor's; diplomas assessed individually. Julian may qualify to apply.",
    directions: { business: 1.5, entrepreneurship: 0.5, design: 0, hospitality: 3 },
    peopleFacing: 1, applied: 1,
    entryFlags: ["Diploma assessed individually"]
  },
  {
    id: "pjatk", name: "Polish-Japanese Academy of Information Technology (PJATK)", page: "pjatk.html",
    city: "Warsaw", country: "Poland", countryKey: "poland", citySize: "large",
    tier: "new", tierLabel: "New · design", defaultOrder: 12,
    programmes: "BA Graphic Design and Multimedia Art (English-taught, New Media Arts)",
    meta: ["Warsaw", "3 years", "PLN 24,000 a year (2026/27)"],
    blurb: "Art and design degree taught in English. Admission by art portfolio and interview; no SAT. Enrolment 5 April – 30 September 2027.",
    directions: { business: 0, entrepreneurship: 0.5, design: 3, hospitality: 0 },
    peopleFacing: 0.2, applied: 0.9,
    entryFlags: ["Art portfolio and interview required"]
  },
  {
    id: "babson", name: "Babson BS Business Administration", page: "babson.html",
    city: "Wellesley, Boston area", country: "United States", countryKey: "usa", citySize: "medium",
    tier: "reach", tierLabel: "Reach", defaultOrder: 13,
    programmes: "BS Business Administration (entrepreneurship focus)",
    meta: ["Boston area", "4 years"],
    blurb: "Test-optional but highly selective. Early Decision II (binding) or Regular Decision: 4 January 2027.",
    directions: { business: 2.5, entrepreneurship: 3, design: 0, hospitality: 0 },
    peopleFacing: 0.5, applied: 0.6,
    entryFlags: ["Reach: highly selective"]
  }
];
