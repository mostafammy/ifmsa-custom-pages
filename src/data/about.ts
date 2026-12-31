export interface TeamMember {
  name: string;
  role: string;
  email?: string;
  photo?: string;
}

export interface TeamGroup {
  title: string;
  members: TeamMember[];
}

export const ABOUT_HERO_STATS = [
  { value: '1969', label: 'Founded' },
  { value: '80,000+', label: 'Medical Students' },
  { value: '40', label: 'Local Committees' },
  { value: '4,500+', label: 'Active Members' },
];

export const ABOUT_LOGO_URL =
  'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/11/Logo-2.png';

export const IFMSA_AFFILIATION_LOGO =
  'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/229104019_4255409441164061_8477683645868722520_n.png';

export const ABOUT_BRIEF =
  'IFMSA-Egypt is a non-governmental, non-profit student organization that represents more than 80,000 medical students all over Egypt. IFMSA-Egypt is represented through more than 4,500 medical students in 40 local committees across Egyptian faculties of medicine.';

export const LOCAL_COMMITTEES = [
  'AMSA — Arab Academy (AAST)',
  'AMSA — Aswan',
  'AMSA — Azhar Cairo',
  'ANSSA — Alexandria National',
  'ASSA — Alexandria',
  'ASSA — Assiut',
  'AUSSS — Ain Shams',
  'BMSA — Beni Suef',
  'BMSSA — Benha National',
  'BSSS — Benha',
  'BUSSS — BUC',
  'DMSA — Damietta',
  'DSSS — Delta',
  'DUSSS — Damietta',
  'FMSA — Fayoum',
  'GUSSS — Galala',
  'HMSA — Helwan',
  'HMSA — Horus',
  'KMSA — Kafr El-Sheikh',
  'KMSA — Kena',
  'KMSA — King Salman',
  'LMSA — Luxor',
  'MMSA — MUST',
  'MNSSA — Menoufia National',
  'MSSA — Mansoura',
  'MSSA — Menoufia',
  'MSSS — Minya',
  'MTISSS — Modern University',
  'NGUMA — New Giza',
  'NMSA — Nahda',
  'NMSSA — New Mansoura',
  'NVMSA — New Valley',
  'OSSS — O6U',
  'PMSA — Port Said',
  'SCMSA — Suez Canal',
  'SMSA — Sohag',
  'SMSA — Suez',
  'SSS — Kasr Al-Ainy',
  'TSSA — Tanta',
  'ZMSSA — Zagazig',
];

export const ABOUT_VISION =
  "IFMSA-Egypt serves as the representative organization and leading opportunities hub for medical students in Egypt, making it an integral part of every student's medical journey and a leading youth, health advocacy organization among stakeholders.";

export const ABOUT_MISSION =
  'Our mission is to offer future physicians a comprehensive introduction to global health issues. Through our operations and opportunities, we develop active, efficient, and culturally sensitive medical students, who are empowered and capable of influencing the transnational inequalities that shape the health of our community.';

export const ABOUT_GOALS = [
  'Empowering medical students to use their knowledge and capacities for the benefit of society.',
  'Providing a forum for medical students throughout Egypt to discuss topics related to individual and community health, education, and science; and to formulate policies from such discussions.',
  'Promoting and facilitating professional and research exchange, as well as activities and extracurricular training for medical students; thereby sensitizing them to other cultures and societies and their health problems.',
  'Providing a link between medical students and other organizations, and encouraging their cooperation for the ultimate benefit of society.',
  'Promoting a student-led model of development, aligned with national and global visions for sustainability.',
];

export const AFFILIATION_TEXT =
  "IFMSA-Egypt is a full National Member Organization of the International Federation of Medical Students' Associations (IFMSA). Founded in 1951, IFMSA is one of the world's oldest and largest student-run organizations, representing, connecting, and engaging a network of 1.3 million medical students from 140 national member organizations in 130 countries around the globe.";

export const TEAM_2025_2026: TeamGroup[] = [
  {
    title: "Executive Board",
    members: [
      { name: "Mostafa Bargout", role: "President 25-26", email: "president@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/President.png" },
      { name: "Fadwa Elbaz", role: "Secretary General & Treasurer", email: "sec.gen@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2.png" },
      { name: "Mohamed Ouri", role: "Vice President", email: "vp@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/3.png" },
    ],
  },
  {
    title: "National Exchange Officers",
    members: [
      { name: "Abdelrahman Hashish", role: "NEO-Out", email: "neo-out@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/4.png" },
      { name: "Maram Mansour", role: "NEO-In", email: "neo-in@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/6.png" },
      { name: "Kareem Shawky", role: "NORE", email: "nore@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/5.png" },
    ],
  },
  {
    title: "Standing Committee Officers",
    members: [
      { name: "Hagar Ashry", role: "NPO", email: "npo@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/8.png" },
      { name: "Yara Abdeen", role: "NORA", email: "nora@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/7.png" },
      { name: "Maryem Orabi", role: "NOME", email: "nome@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/10.png" },
      { name: "Ahmed Mahmoud", role: "NORP", email: "norp@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/9.png" },
    ],
  },
  {
    title: "Support Division Directors",
    members: [
      { name: "Sama Elsayed", role: "CBSDD", email: "cbsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/11.png" },
      { name: "Aya Kandil", role: "Interim PSDD", email: "psdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/13.png" },
      { name: "Mahmoud Usama", role: "Interim PNSDD", email: "pnsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/15.png" },
      { name: "Mahmoud Naeemo", role: "FSDD", email: "fsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/12.png" },
      { name: "Rowaydah Alaa", role: "RSDD", email: "rsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/14.png" },
    ],
  },
];
