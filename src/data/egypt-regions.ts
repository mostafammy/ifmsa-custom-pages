export type RegionId = 'cairo' | 'alexandria' | 'delta' | 'canal-sinai' | 'upper-egypt';

export interface LocalCommitteePin {
  id: string;
  acronym: string;
  name: string;
  shortName: string;
  city: string;
  regionId: RegionId;
  governorateId: string;
  x: number;
  y: number;
}

export interface EgyptRegion {
  id: RegionId;
  name: string;
  shortLabel: string;
  summary: string;
  zoomViewBox: string;
  committees: LocalCommitteePin[];
}

export interface MapZoomPreset {
  id: 'full' | 'north' | 'cairo' | 'upper';
  label: string;
  viewBox: string;
}

export interface LegacyMilestone {
  year: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  photo: string;
  photoAlt: string;
}

export const MAP_ZOOM_PRESETS: MapZoomPreset[] = [
  { id: 'full', label: 'Full Egypt', viewBox: '0 0 640 580' },
  { id: 'north', label: 'Delta & Cairo', viewBox: '198 4 297 238' },
  { id: 'cairo', label: 'Cairo Close-up', viewBox: '297 76 95 80' },
  { id: 'upper', label: 'Upper Egypt', viewBox: '235 117 262 373' },
];

export const EGYPT_REGIONS: EgyptRegion[] = [
  {
    id: 'alexandria',
    name: "Alexandria & North Coast",
    shortLabel: "Alexandria",
    summary: "Mediterranean academic hub connecting historic public training hospitals with coastal student initiatives.",
    zoomViewBox: '198 4 297 238',
    committees: [
      { id: "assa-alex", acronym: "ASSA", name: "ASSA — Alexandria", shortName: "ASSA-Alex", city: "Alexandria", regionId: "alexandria", governorateId: "alexandria", x: 277.1, y: 52.2 },
      { id: "anssa-alex", acronym: "ANSSA", name: "ANSSA — Alexandria National", shortName: "ANSSA-Alex", city: "Borg El Arab", regionId: "alexandria", governorateId: "alexandria", x: 261.2, y: 69.1 },
      { id: "amsa-aast", acronym: "AMSA", name: "AMSA — Arab Academy (AAST)", shortName: "AMSA-AAST", city: "El Alamein", regionId: "alexandria", governorateId: "matrouh", x: 230.1, y: 71.8 },
    ],
  },
  {
    id: 'delta',
    name: "Nile Delta",
    shortLabel: "Nile Delta",
    summary: "Our densest regional network \u2014 13 active Local Committees powering community outreach, exchanges, and SRTs.",
    zoomViewBox: '254 14 157 103',
    committees: [
      { id: "dmsa-damietta", acronym: "DMSA", name: "DMSA — Damietta", shortName: "DMSA-Damietta", city: "Damietta", regionId: "delta", governorateId: "damietta", x: 373.2, y: 38.4 },
      { id: "dusss-damietta", acronym: "DUSSS", name: "DUSSS — Damietta", shortName: "DUSSS-Damietta", city: "New Damietta", regionId: "delta", governorateId: "damietta", x: 360.5, y: 30.9 },
      { id: "hmsa-horus", acronym: "HMSA", name: "HMSA — Horus", shortName: "HMSA-Horus", city: "New Damietta", regionId: "delta", governorateId: "damietta", x: 354.8, y: 41.4 },
      { id: "nmssa-new-mansoura", acronym: "NMSSA", name: "NMSSA — New Mansoura", shortName: "NMSSA", city: "New Mansoura", regionId: "delta", governorateId: "dakahlia", x: 350.0, y: 34.1 },
      { id: "dsss-delta", acronym: "DSSS", name: "DSSS — Delta", shortName: "DSSS-Delta", city: "Gamasa", regionId: "delta", governorateId: "dakahlia", x: 342.2, y: 40.8 },
      { id: "kmsa-kfs", acronym: "KMSA", name: "KMSA — Kafr El-Sheikh", shortName: "KMSA-KFS", city: "Kafr El-Sheikh", regionId: "delta", governorateId: "kafr-el-sheikh", x: 326.8, y: 57.1 },
      { id: "mssa-mansoura", acronym: "MSSA", name: "MSSA — Mansoura", shortName: "MSSA-Mansoura", city: "Mansoura", regionId: "delta", governorateId: "dakahlia", x: 347.6, y: 60.9 },
      { id: "tssa-tanta", acronym: "TSSA", name: "TSSA — Tanta", shortName: "TSSA-Tanta", city: "Tanta", regionId: "delta", governorateId: "gharbiyya", x: 329.7, y: 74.8 },
      { id: "zmssa-zagazig", acronym: "ZMSSA", name: "ZMSSA — Zagazig", shortName: "ZMSSA-Zagazig", city: "Zagazig", regionId: "delta", governorateId: "al-sharqia", x: 354.0, y: 85.6 },
      { id: "mssa-menofia", acronym: "MSSA", name: "MSSA — Menoufia", shortName: "MSSA-Menoufia", city: "Shibin El Kom", regionId: "delta", governorateId: "monufia", x: 330.1, y: 87.5 },
      { id: "mnssa-manoufia", acronym: "MNSSA", name: "MNSSA — Menoufia National", shortName: "MNSSA-Menoufia", city: "Menoufia", regionId: "delta", governorateId: "monufia", x: 320.3, y: 94.5 },
      { id: "bsss-benha", acronym: "BSSS", name: "BSSS — Benha", shortName: "BSSS-Benha", city: "Benha", regionId: "delta", governorateId: "qalyubia", x: 338.6, y: 92.2 },
      { id: "bmssa-benha-national", acronym: "BMSSA", name: "BMSSA — Benha National", shortName: "BMSSA-Benha", city: "Obour / Benha", regionId: "delta", governorateId: "qalyubia", x: 352.2, y: 102.0 },
    ],
  },
  {
    id: 'cairo',
    name: "Greater Cairo & Giza",
    shortLabel: "Cairo & Giza",
    summary: "9 historic public faculties and leading private medical schools at the heart of IFMSA-Egypt national operations.",
    zoomViewBox: '297 76 95 80',
    committees: [
      { id: "sss-kasr", acronym: "SSS", name: "SSS — Kasr Al-Ainy", shortName: "SSS-Kasr Al-Ainy", city: "Cairo", regionId: "cairo", governorateId: "cairo", x: 339.7, y: 116.9 },
      { id: "ausss-ain-shams", acronym: "AUSSS", name: "AUSSS — Ain Shams", shortName: "AUSSS-Ain Shams", city: "Cairo", regionId: "cairo", governorateId: "cairo", x: 346.1, y: 107.8 },
      { id: "amsa-azhar", acronym: "AMSA", name: "AMSA — Azhar Cairo", shortName: "AMSA-Azhar", city: "Nasr City, Cairo", regionId: "cairo", governorateId: "cairo", x: 357.6, y: 114.2 },
      { id: "mtisss-modern", acronym: "MTISSS", name: "MTISSS — Modern University", shortName: "MTISSS-MTI", city: "Maadi, Cairo", regionId: "cairo", governorateId: "cairo", x: 350.1, y: 126.8 },
      { id: "hmsa-helwan", acronym: "HMSA", name: "HMSA — Helwan", shortName: "HMSA-Helwan", city: "Helwan, Cairo", regionId: "cairo", governorateId: "cairo", x: 347.9, y: 138.8 },
      { id: "busss-buc", acronym: "BUSSS", name: "BUSSS — BUC", shortName: "BUSSS-BUC", city: "Badr City, Cairo", regionId: "cairo", governorateId: "cairo", x: 380.4, y: 108.3 },
      { id: "nguma-new-giza", acronym: "NGUMA", name: "NGUMA — New Giza", shortName: "NGUMA-New Giza", city: "Giza", regionId: "cairo", governorateId: "giza", x: 327.7, y: 120.4 },
      { id: "mmsa-must", acronym: "MMSA", name: "MMSA — MUST", shortName: "MMSA-MUST", city: "6th of October", regionId: "cairo", governorateId: "giza", x: 317.0, y: 124.8 },
      { id: "osss-o6u", acronym: "OSSS", name: "OSSS — O6U", shortName: "OSSS-O6U", city: "6th of October", regionId: "cairo", governorateId: "giza", x: 313.0, y: 117.2 },
    ],
  },
  {
    id: 'canal-sinai',
    name: "Suez Canal & Sinai",
    shortLabel: "Canal & Sinai",
    summary: "Bridge between Africa and Asia, expanding global health representation across the Canal cities and South Sinai.",
    zoomViewBox: '359 12 171 235',
    committees: [
      { id: "pmsa-portsaid", acronym: "PMSA", name: "PMSA — Port Said", shortName: "PMSA-Port Said", city: "Port Said", regionId: "canal-sinai", governorateId: "port-said", x: 392.9, y: 48.7 },
      { id: "scmsa-suez-canal", acronym: "SCMSA", name: "SCMSA — Suez Canal", shortName: "SCMSA-Suez Canal", city: "Ismailia", regionId: "canal-sinai", governorateId: "ismailia", x: 391.4, y: 85.1 },
      { id: "smsa-suez", acronym: "SMSA", name: "SMSA — Suez", shortName: "SMSA-Suez", city: "Suez", regionId: "canal-sinai", governorateId: "suez", x: 404.9, y: 119.5 },
      { id: "gusss-galala", acronym: "GUSSS", name: "GUSSS — Galala", shortName: "GUSSS-Galala", city: "Ain Sokhna", regionId: "canal-sinai", governorateId: "suez", x: 395.0, y: 144.6 },
      { id: "kmsa-king-salman", acronym: "KMSA", name: "KMSA — King Salman", shortName: "KMSA-KSIU", city: "El-Tor, South Sinai", regionId: "canal-sinai", governorateId: "south-sinai", x: 457.0, y: 213.5 },
    ],
  },
  {
    id: 'upper-egypt',
    name: "Upper Egypt & New Valley",
    shortLabel: "Upper Egypt",
    summary: "Reaching across the Nile Valley and Western Desert oases to advance health equity in underserved communities.",
    zoomViewBox: '235 117 262 373',
    committees: [
      { id: "fmsa-fayoum", acronym: "FMSA", name: "FMSA — Fayoum", shortName: "FMSA-Fayoum", city: "Fayoum", regionId: "upper-egypt", governorateId: "faiyum", x: 322.0, y: 155.4 },
      { id: "bmsa-beni-suef", acronym: "BMSA", name: "BMSA — Beni Suef", shortName: "BMSA-Beni Suef", city: "Beni Suef", regionId: "upper-egypt", governorateId: "beni-suef", x: 334.4, y: 168.1 },
      { id: "nmsa-nahda", acronym: "NMSA", name: "NMSA — Nahda", shortName: "NMSA-Nahda", city: "Beni Suef", regionId: "upper-egypt", governorateId: "beni-suef", x: 343.7, y: 176.4 },
      { id: "msss-minya", acronym: "MSSS", name: "MSSS — Minya", shortName: "MSSS-Minya", city: "Minya", regionId: "upper-egypt", governorateId: "minya", x: 317.5, y: 220.7 },
      { id: "assa-assiut", acronym: "ASSA", name: "ASSA — Assiut", shortName: "ASSA-Assiut", city: "Assiut", regionId: "upper-egypt", governorateId: "asyut", x: 338.6, y: 271.3 },
      { id: "nvmsa-new-valley", acronym: "NVMSA", name: "NVMSA — New Valley", shortName: "NVMSA", city: "El-Kharga", regionId: "upper-egypt", governorateId: "new-valley", x: 308.2, y: 366.3 },
      { id: "smsa-sohag", acronym: "SMSA", name: "SMSA — Sohag", shortName: "SMSA-Sohag", city: "Sohag", regionId: "upper-egypt", governorateId: "sohag", x: 363.4, y: 305.3 },
      { id: "kmsa-kena", acronym: "KMSA", name: "KMSA — Kena", shortName: "KMSA-Kena", city: "Qena", regionId: "upper-egypt", governorateId: "qena", x: 413.0, y: 327.2 },
      { id: "lmsa-luxor", acronym: "LMSA", name: "LMSA — Luxor", shortName: "LMSA-Luxor", city: "Luxor", regionId: "upper-egypt", governorateId: "luxor", x: 409.3, y: 352.7 },
      { id: "amsa-aswan", acronym: "AMSA", name: "AMSA — Aswan", shortName: "AMSA-Aswan", city: "Aswan", regionId: "upper-egypt", governorateId: "aswan", x: 421.9, y: 439.9 },
    ],
  },
];

export const ALL_LC_PINS: (LocalCommitteePin & { regionName: string; regionShort: string })[] =
  EGYPT_REGIONS.flatMap((r) =>
    r.committees.map((c) => ({ ...c, regionName: r.name, regionShort: r.shortLabel }))
  );

export const LEGACY_MILESTONES: LegacyMilestone[] = [
  {
    year: '1969',
    label: '1969',
    eyebrow: 'The Foundation',
    title: 'IFMSA-Egypt Is Born',
    description:
      'Founded as a non-political, non-profit student-run organization to represent, connect, and empower Egyptian medical students as a full National Member Organization of IFMSA.',
    highlights: [
      'Full IFMSA National Member Organization',
      'Non-profit & student-governed',
      'Connected to 1.3M+ medical students globally',
    ],
    photo: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_2216-1024x683-689x372.jpeg.webp',
    photoAlt: 'IFMSA-Egypt medical students gathered at the Winter Camp',
  },
  {
    year: '1983–1992',
    label: '1983–92',
    eyebrow: 'Global Standing Committees',
    title: 'Expanding Health & Research Horizons',
    description:
      'IFMSA’s global standing committees evolved into the pillars we lead today: SCOPH (renamed 1983), SCORE (founded 1991 as SCOEE), and SCORA (founded 1992) to champion public health, research exchange, and SRHR.',
    highlights: [
      'SCOPH established in current form (1983)',
      'SCORE Research Exchange launched (1991)',
      'SCORA founded for SRHR & HIV/AIDS (1992)',
    ],
    photo: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/1.jpg',
    photoAlt: 'IFMSA-Egypt SCOPH public health outreach campaign',
  },
  {
    year: '2007',
    label: '2007',
    eyebrow: 'Human Rights & Peace',
    title: 'SCORP Launches in Egypt',
    description:
      'SCORP Egypt was initiated in 2007 to unite medical students across Egyptian universities around humanitarian advocacy, health equity, gender equality, and combating stigma in healthcare.',
    highlights: [
      'National Human Rights & Peace pillar',
      'Together Against Stigma (TAS) project',
      'Advocacy across vulnerable communities',
    ],
    photo: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/01/IMG_0861-1024x768-600x450.jpg',
    photoAlt: 'SCORP Egypt human rights advocacy session',
  },
  {
    year: '2016',
    label: '2016',
    eyebrow: 'Financial Sustainability',
    title: 'Fundraising Support Division Founded',
    description:
      'Established as an independent division to safeguard organizational resilience through sponsorships, grants, official merchandise, and Local Committee financial management training.',
    highlights: [
      '10+ national sponsorships secured',
      '2 grants & 5 TOTs delivered',
      '20+ certified fundraising trainers',
    ],
    photo: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/TNT-2020-scaled.jpg',
    photoAlt: 'IFMSA-Egypt trainers and division leaders at TNT',
  },
  {
    year: '2022',
    label: '2022',
    eyebrow: 'International Recognition',
    title: 'COP27 & Global IFMSA Awards',
    description:
      'IFMSA-Egypt represented medical students at COP27 and COY17 in Sharm El-Sheikh while sweeping top global awards at August Meeting 2022 in Turkey and EMR18.',
    highlights: [
      '1st Place — AM22 SCOPH Fair (Climate Change)',
      '1st Place — AM22 CB Fair (Wave System)',
      '3rd Place — Rex Crossley Awards (Mental Health)',
    ],
    photo: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/AM22-SCOPH-Fair-1-1024x1024-452x452.jpg',
    photoAlt: 'IFMSA-Egypt representing at the AM22 SCOPH Fair',
  },
  {
    year: '2025–2026',
    label: '2025–26',
    eyebrow: 'A New Era',
    title: '40 Local Committees & 80,000+ Students',
    description:
      'Today IFMSA-Egypt spans 40 Local Committees and 4,500+ active members nationwide — representing more than 80,000 future physicians across Egypt with a unified, modern digital platform.',
    highlights: [
      '80,000+ medical students represented',
      '40 Local Committees nationwide',
      '15,000+ global annual exchanges',
    ],
    photo: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_6168-scaled.jpg',
    photoAlt: 'IFMSA-Egypt national cohort and student leaders',
  },
];
