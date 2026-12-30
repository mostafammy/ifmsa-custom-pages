import type { FocusItem } from './standing-committees';

export interface DivisionData {
  slug: 'cbsd' | 'psd' | 'pnsd' | 'fsd' | 'rsd';
  code: string;
  fullName: string;
  tagline: string;
  logoUrl: string;
  founded?: string;
  stats?: { value: string; label: string }[];
  shortDescription: string;
  brief: string;
  vision: string;
  mission: string;
  missionBullets?: string[];
  history?: string;
  sections: {
    eyebrow?: string;
    heading: string;
    intro?: string;
    items: FocusItem[];
    collapsible?: boolean;
  }[];
  publications?: { title: string; doi: string }[];
  galleryImages?: { src: string; alt: string }[];
}

export const SUPPORT_DIVISIONS: DivisionData[] = [
  {
    slug: 'cbsd',
    code: 'CBSD',
    fullName: 'Capacity Building Support Division',
    tagline: 'Empowering generations of medical students through non-formal education.',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/CBSD-Logo-Vertical-1.png',
    shortDescription:
      'Empowers IFMSA-Egypt with the competencies needed to pursue its goals and sustain organizational capacity across generations.',
    brief:
      'Voted into existence at the General Assembly of the 11th Winter Camp — transitioning from the Training Support Division (TSD) to the Capacity Building Support Division (CBSD) — the division adopts an integrated capacity building model that drives personal development and leadership continuity across every Local Committee in Egypt.',
    vision:
      'A federation where all members possess the necessary skills to achieve our shared vision in global health and youth empowerment.',
    mission:
      'To empower the federation with needed competencies and sustain its capacity across generations through:',
    missionBullets: [
      'Peer and non-formal education across in-person and remote workshops, webinars, online trainings, and tailored CB strategies.',
      'Developing a qualified database of trainers skilled in non-formal education through trainer education and professional development.',
      'Maintaining leadership capacity aligned with the federation’s strategy through continuous education on up-to-date methodologies.',
    ],
    sections: [
      {
        eyebrow: 'Flagship Programs',
        heading: 'Sub-Regional Trainings (SRTs) & National Events',
        intro:
          'IFMSA-Egypt hosts multiple international SRTs per term for neighboring NMOs, averaging 25 participants per workshop (275+ beneficiaries per term).',
        items: [
          {
            title: 'IFMSA-Egypt Pre-Winter Camp',
            tag: 'Annual Pre-GA',
            summary:
              'Held prior to the Second General Assembly for over 13 consecutive years — organizing six to eight official IFMSA international workshops for participants across the region.',
          },
          {
            title: 'IFMSA-Egypt CLEOPATrain',
            tag: 'International SRT',
            summary:
              '“The Pharaoh was the first to train” — hosted six times as a signature blend of capacity building and cultural exchange, running five international workshops per edition.',
          },
          {
            title: 'The Wave System',
            tag: 'Award-Winning Model',
            summary:
              'A staged three-wave capacity building curriculum guiding Local Committee members from onboarding fundamentals through handover leadership.',
            details: [
              '2020/2021: 4 waves culminating in 290 local sessions.',
              '2021/2022: 3 waves delivering 495 sessions to 9,729 attendees across 20 Local Committees.',
            ],
          },
          {
            title: 'National CB Fair',
            tag: 'NGA Showcase',
            summary:
              'A dedicated National General Assembly platform where Local Committees showcase, exchange, and compete on their most sustainable and innovative capacity building initiatives.',
          },
          {
            title: 'AM22 CB Fair Winner',
            tag: 'Global Recognition',
            summary:
              'IFMSA-Egypt won 1st Place (“Most Sustainable Project”) at the inaugural Capacity Building Fair during the IFMSA August Meeting 2022 in Turkey for the Wave System.',
          },
        ],
      },
    ],
    galleryImages: [
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_6168-scaled.jpg',
        alt: 'CBSD training cohort in Egypt',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/TNT-2020-scaled.jpg',
        alt: 'Training of New Trainers (TNT) 2020 participants',
      },
    ],
  },
  {
    slug: 'psd',
    code: 'PSD',
    fullName: 'Project Support Division',
    tagline: 'Driving quality, impact assessment, and excellence across every activity.',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/PSD-Logo-Vertical-1-194x197.png',
    stats: [
      { value: '3.0M+', label: 'Combined Reach (21–22)' },
      { value: '15,000+', label: 'Members Capacitated' },
      { value: '450+', label: 'Local & National Sessions' },
      { value: '3', label: 'International Awards' },
    ],
    shortDescription:
      'Responsible for IFMSA-Egypt’s Focus Areas and Projects development, ensuring high-quality activities management nationwide.',
    brief:
      'The Project Support Division (PSD) oversees IFMSA-Egypt’s Focus Areas, national projects, and Activities Management quality standards — helping Local Committees design, evaluate, sustain, and showcase high-impact community initiatives nationally and internationally.',
    vision:
      'A country where medical students are empowered to participate and lead activities and projects that create tangible impact, drive positive change, and shape global health leadership.',
    mission:
      'To educate members in Activity Management, translate student ideas into structured projects, coordinate cross-committee collaboration, and empower Local Committees to launch, sustain, and elevate impactful activities.',
    sections: [
      {
        eyebrow: '2021–2022 Impact',
        heading: 'Focus Areas in Numbers',
        intro: 'Select any focus area to inspect its highlight activity and documented 2021–2022 reach.',
        collapsible: true,
        items: [
          {
            title: 'Better Medical Education',
            tag: '844,220 Reach',
            reachPercent: 100,
            summary: 'Highlight: Beyond Accreditation Activity',
            bullets: [
              'Total reach: 844,220',
              'Members capacitated: 1,353',
              'Online reach: 832,658 | Physical reach: 509',
              'Sessions: 53 local, 11 national',
            ],
          },
          {
            title: 'Gender-Based Violence & Gender Equity',
            tag: '471,825 Reach',
            reachPercent: 56,
            summary: 'Highlight: 16 Days of Activism',
            bullets: [
              'Total reach: 471,825',
              'Members capacitated: 1,411',
              'Online reach: 469,669 | Physical reach: 705',
              'Sessions: 29 local',
            ],
          },
          {
            title: 'Non-Communicable Diseases',
            tag: '362,146 Reach',
            reachPercent: 43,
            summary: 'Highlight: World Kidney Day',
            bullets: [
              'Total reach: 362,146',
              'Members capacitated: 2,337',
              'Online reach: 342,944 | Physical reach: 16,865',
              'Sessions: 49 local, 14 national (3 enrolled internationally)',
            ],
          },
          {
            title: 'Reproductive Health',
            tag: '315,311 Reach',
            reachPercent: 37,
            summary: 'Highlight: CSE Camp',
            bullets: [
              'Total reach: 315,311',
              'Members capacitated: 864',
              'Online reach: 310,784 | Physical reach: 2,364',
              'Sessions: 26 local',
            ],
          },
          {
            title: 'Bridging Gaps in Health',
            tag: '199,460 Reach',
            reachPercent: 24,
            summary: 'Highlight: Climate Change & Health WHO Workshop',
            bullets: [
              'Total reach: 199,460',
              'Members capacitated: 1,344',
              'Online reach: 250,382 | Physical reach: 14,480',
              'Sessions: 48 local, 18 national',
            ],
          },
          {
            title: 'HIV/AIDS & Other STIs',
            tag: '90,150 Reach',
            reachPercent: 11,
            summary: 'Highlight: Counseling Workshop',
            bullets: [
              'Total reach: 90,150',
              'Members capacitated: 636',
              'Online reach: 87,850 | Physical reach: 1,635',
              'Sessions: 22 local',
            ],
          },
          {
            title: 'Skilled Medical Practitioners',
            tag: '53,150 Reach',
            reachPercent: 7,
            summary: 'Highlight: From Body to Soul',
            bullets: [
              'Total reach: 53,150',
              'Members capacitated: 1,500',
              'Online reach: 550K | Physical reach: 830',
              'Sessions: 48 local',
            ],
          },
          {
            title: 'Health Equity',
            tag: '30,000 Reach',
            reachPercent: 4,
            summary: 'Expanding equitable healthcare literacy across local communities.',
            bullets: [
              'Total reach: 30,000',
              'Members capacitated: 600',
              'Online reach: 20,200 | Physical reach: 5,600',
              'Sessions: 20 local',
            ],
          },
        ],
      },
      {
        eyebrow: 'National Projects',
        heading: 'Projects in Numbers (2021–2022)',
        collapsible: true,
        items: [
          {
            title: 'Mental Health',
            tag: '250,000 Reach',
            reachPercent: 100,
            summary: 'Highlight: Mental Health – WHO Workshop',
            bullets: [
              'Total reach: 250,000',
              'Members capacitated: 2,350',
              'Online reach: 245,000 | Physical reach: 4,700',
              '18 physical campaigns | 82 local sessions',
            ],
          },
          {
            title: 'Together Against Stigma (TAS)',
            tag: '121,200 Reach',
            reachPercent: 48,
            summary: 'Highlight: TAS Workshop',
            bullets: [
              'Total reach: 121,200',
              'Members capacitated: 1,432',
              'Online reach: 116.7K | Physical reach: 3,000',
              '32 local sessions',
            ],
          },
          {
            title: 'Anti-FGM',
            tag: '113,959 Reach',
            reachPercent: 46,
            summary: 'Highlight: Anti-FGM Summit',
            bullets: [
              'Total reach: 113,959',
              'Members capacitated: 480',
              'Online reach: 112,552 | Physical reach: 927',
              '23 local sessions',
            ],
          },
          {
            title: 'Family Planning',
            tag: '99,500 Reach',
            reachPercent: 40,
            summary: 'Highlight: Family Planning TOT',
            bullets: [
              'Total reach: ~99,500',
              'Members capacitated: 221',
              'Online reach: 98,902 | Physical reach: 240',
              '19 local sessions',
            ],
          },
          {
            title: 'Evidence-Based Medicine',
            tag: '24,550 Reach',
            reachPercent: 10,
            summary: 'Advancing clinical appraisal and open-access literacy.',
            bullets: [
              'Total reach: 24,550',
              'Members capacitated: 500',
              'Online reach: 23,000 | Physical reach: 200',
              '26 local sessions',
            ],
          },
        ],
      },
      {
        eyebrow: 'Training & Recognition',
        heading: 'SMART Workshop & International Awards',
        items: [
          {
            title: 'SMART Workshop',
            tag: 'Flagship Training',
            summary:
              'A cross-committee workshop strengthening project & activity management, Theory of Change, sustainability, strategic planning, evaluation, and impact assessment.',
          },
          {
            title: 'International Achievements (2021–2022)',
            tag: 'Awards',
            summary: 'Recognized globally across IFMSA activity fairs and awards.',
            bullets: [
              '1st Place — AM22 SCOPH Fair (Climate Change & Health)',
              '3rd Place — Rex Crossley Awards 2022 (Mental Health)',
              '3rd Place — EMR18 Activities Fair (Gender-Based Violence)',
            ],
          },
        ],
      },
    ],
    galleryImages: [
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/AM22-SCOPH-Fair-1024x342-774x261.png',
        alt: 'IFMSA-Egypt PSD winning presentation at AM22 SCOPH Fair',
      },
    ],
  },
  {
    slug: 'pnsd',
    code: 'PNSD',
    fullName: 'Publications & New Technologies Support Division',
    tagline: 'Shaping IFMSA-Egypt’s voice, corporate identity, and digital presence.',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/PNSD-Logo-Vertical-151x200.png',
    shortDescription:
      'Maintains IFMSA-Egypt’s online and offline presence, promotional materials, publications, and corporate identity.',
    brief:
      'The Publications & New Technologies Support Division (PNSD) stewards IFMSA-Egypt’s presence both online and offline — producing publications, promotional materials, and digital experiences while upholding corporate identity and building member skills in public relations, social media, and content creation.',
    vision:
      'To continuously assure the authentic representation of IFMSA-Egypt in alignment with IFMSA’s vision and mission, maintaining and regularly evolving IFMSA-Egypt’s corporate identity.',
    mission:
      'To develop and implement a clear strategy for promoting IFMSA-Egypt and its work — managing promotional materials, social media presence, digital platforms, and corporate identity standards.',
    sections: [
      {
        eyebrow: 'Signature Training',
        heading: 'PRACT — Public Relations, Advocacy & Communication Training',
        intro:
          'PRACT is PNSD’s flagship training equipping members across five core communication competencies.',
        items: [
          {
            title: 'Public Relations & Marketing',
            tag: 'Competency 01',
            summary: 'Foundational knowledge to represent initiatives clearly and build public trust.',
          },
          {
            title: 'Communication Guidelines',
            tag: 'Competency 02',
            summary: 'Consistent brand voice, messaging discipline, and corporate identity alignment.',
          },
          {
            title: 'Online Communication',
            tag: 'Competency 03',
            summary: 'Strategic digital presence and audience engagement across platforms.',
          },
          {
            title: 'Content Creation',
            tag: 'Competency 04',
            summary: 'Visual storytelling, publication design, and accessible campaign materials.',
          },
          {
            title: 'Advocacy',
            tag: 'Competency 05',
            summary: 'Translating student health priorities into compelling public advocacy narratives.',
          },
        ],
      },
    ],
    galleryImages: [
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_1666-1024x576-853x458.jpg',
        alt: 'PNSD workshop and communication team in Egypt',
      },
    ],
  },
  {
    slug: 'fsd',
    code: 'FSD',
    fullName: 'Fundraising Support Division',
    tagline: 'Building financial sustainability for student-led health impact.',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/FSD-Logo-Vertical-1.png',
    founded: '2016',
    shortDescription:
      'Boosts and diversifies IFMSA-Egypt’s financial resources while training Local Committees in budgeting and fundraising.',
    brief:
      'The Fundraising Support Division (FSD) is responsible for boosting and diversifying IFMSA-Egypt’s financial resources — safeguarding the sustainability of events and projects through sponsorships, grants, merchandise, and financial management training for Local Committees.',
    vision:
      'To guarantee the financial sustainability of IFMSA-Egypt, giving the organization resilience and adaptability under any circumstances.',
    mission:
      'To diversify fundraising opportunities in alignment with projects and activities while capacitating members with practical financial management skills.',
    history:
      'Established as an independent division in 2016, FSD has since secured 10+ sponsorships and 2 grants, delivered 5 TOTs producing 20+ trainers, published 2 editions of the FR Manual, and rebranded IFMSA-Egypt’s merchandise line twice.',
    sections: [
      {
        eyebrow: 'Mandate',
        heading: 'Scope of Work',
        items: [
          {
            title: 'Fundraising Strategy',
            tag: '01',
            summary: 'Develops IFMSA-Egypt’s annual fundraising roadmap aligned with national priorities.',
          },
          {
            title: 'Sponsorships & Grants',
            tag: '02',
            summary: 'Identifies partners, negotiates sponsorships, and prepares grant applications in IFMSA-Egypt’s name.',
          },
          {
            title: 'Official Merchandise',
            tag: '03',
            summary: 'Designs, produces, and manages distribution of IFMSA-Egypt’s official merchandise line.',
          },
          {
            title: 'Local Committee Capacity Building',
            tag: '04',
            summary: 'Delivers training in fundraising, financial management, and budgeting across Egyptian Local Committees.',
          },
        ],
      },
    ],
  },
  {
    slug: 'rsd',
    code: 'RSD',
    fullName: 'Research Support Division',
    tagline: 'Advancing evidence-based student action, open science, and medical research.',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/RSD-Logo-Vertical-1.png',
    shortDescription:
      'Supervises research education, scientific publications, impact assessment, and SCORE exchange project quality across Egypt.',
    brief:
      'The Research Support Division (RSD) undertakes and supervises all research-related work in IFMSA-Egypt — from providing scientific evidence for activity planning and impact assessment to research capacity building, open science advocacy, and initiating SCORE exchange research projects.',
    vision:
      'To ensure IFMSA-Egypt and medical students across Egypt can generate and apply rigorous research for health development and global health.',
    mission:
      'To advance research education, scientific opportunities, team capacity building, advocacy, and external research collaboration across IFMSA-Egypt.',
    sections: [
      {
        eyebrow: 'Core Mandate',
        heading: 'Objectives & Focus Areas',
        items: [
          {
            title: 'National Research & Publications',
            tag: 'Mandate',
            summary: 'Develops, implements, and publishes national multicenter studies under IFMSA-Egypt and its student authors.',
          },
          {
            title: 'Capacity Building & Trainers Pool',
            tag: 'Mandate',
            summary: 'Runs TOTs, National Camps, webinars, simplified manuals, and a quality-assured trainers pool supporting Local Committees.',
          },
          {
            title: '5 RSD Focus Areas',
            tag: 'Structure',
            summary: 'Research Activities · Research Education & CB · Access to Research Opportunities · Research Exchange (SCORE) · Operations.',
          },
          {
            title: 'RSD National Team Structure',
            tag: 'Leadership',
            summary: 'RSDD · RSDD General Assistant (GA) · Capacity Building DA (CBDA) · Local Committees DA (LCsDA) · Activity DA (ADA).',
          },
        ],
      },
      {
        eyebrow: 'Activities & Support',
        heading: 'Workshops, Weekends & Small Working Groups',
        items: [
          {
            title: 'TNRT (Training of New Research Trainers)',
            tag: 'Flagship TOT',
            summary:
              'Combines research education with facilitation and soft skills training to develop qualified research trainers advancing research advocacy across IFMSA.',
          },
          {
            title: 'RSDDs Weekend',
            tag: 'Onboarding',
            summary:
              'Orients local RSDDs on roles, expectations, focus areas, research IOGs and frameworks, soft skills, and cross-LC collaboration.',
          },
          {
            title: 'SWGs (Small Working Groups)',
            tag: 'Collaboration',
            summary:
              'Goal-oriented student teams producing manuals, toolkits, research activities, and national projects on structured timelines.',
          },
          {
            title: 'Internal Operations & SC Support',
            tag: 'Evidence',
            summary:
              'Supports IFMSA-Egypt with needs/baseline assessments, situational & stakeholder analyses, competency models, proposal writing, and evidence-based advocacy alongside SCOME and SCORE.',
          },
        ],
      },
    ],
    publications: [
      {
        title: 'Break the Silence: Knowledge and Attitude Towards Sexual and Reproductive Health Among Egyptian Youth',
        doi: '10.1007/10597-020-00641-4',
      },
      {
        title: "Knowledge, attitudes, and practices of Egypt's future physicians towards antimicrobial resistance (KAP-AMR study): a multicenter cross-sectional study",
        doi: '10.1007/11356-020-08534-5',
      },
    ],
    galleryImages: [
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/46d51dca-9ab9-4a9a-9dab-0b0904047ee4-1024x768-600x450.jpeg',
        alt: 'RSD research training session',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Screenshot-32-1024x576-606x524.png',
        alt: 'RSD team presentation',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_6382-1024x768-600x450.jpg',
        alt: 'RSD workshop participants collaborating',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_6392-1024x768-600x450.jpg',
        alt: 'RSD national gathering',
      },
    ],
  },
];

export function getSupportDivisionBySlug(slug: string): DivisionData | undefined {
  return SUPPORT_DIVISIONS.find((item) => item.slug === slug);
}
