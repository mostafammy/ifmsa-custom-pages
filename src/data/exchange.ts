export interface Testimonial {
  name: string;
  country?: string;
  quote: string;
  avatar?: string;
  program?: string;
}

export interface ExchangeScoreCriterion {
  label: string;
  weight: string;
  items: string[];
}

export const EXCHANGE_LOGO =
  'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/scopescore-1024x470-428x197.png';

export const EXCHANGE_STATS = [
  { value: '15,000+', label: 'Annual Exchanges Worldwide' },
  { value: '100', label: 'Participating Countries' },
  { value: '4 Weeks', label: 'Clinical Clerkships' },
  { value: '6–8 Weeks', label: 'Research Exchanges' },
];

export const EXCHANGE_INTRO =
  'IFMSA-Egypt participates in both the Professional Exchange (SCOPE) and Research Exchange (SCORE) programs of IFMSA. Through the IFMSA network, exchanges operate bilaterally between Egyptian medical students and IFMSA member organizations around the world. Students are offered a spot in the department or research project of their choice, along with lodging, meals, and a rich social program. Each student is paired with a tutor and receives an official SCOPE or SCORE certificate upon securing at least 80% attendance.';

export const EXCHANGE_HISTORY =
  'IFMSA was created in 1951 to foster cooperation and collaboration among medical students by breaking down social barriers through dialogue and clinical exchanges via the Standing Committee on Professional Exchange (SCOPE). The Standing Committee on Research Exchange (SCORE) was founded in 1991 as the Standing Committee on Electives Exchanges (SCOEE) and renamed SCORE in 1998. Each year, more than 15,000 medical students embark on a journey to explore healthcare delivery and health systems in different cultural and social settings.';

export const SCOPE_MISSION =
  'SCOPE aims to promote cultural understanding and cooperation amongst medical students and all health professionals through the facilitation of international student exchanges. It gives students the opportunity to learn about global health and works to have its exchanges accredited by medical faculties across the world.';

export const SCORE_MISSION =
  'SCORE offers future physicians an opportunity to experience research and diversity in countries all over the world, providing a network of locally and internationally active students who facilitate access to research exchange projects. SCORE develops both culturally sensitive students and skilled researchers intent on shaping the world of science.';

export const INCOMING_DETAILS = {
  lead: 'IFMSA-Egypt Incomings Division arranges comprehensive medical and social programs for international students across Egyptian university hospitals, complete with sightseeing, boarding, lodging, and dedicated contact persons throughout the clerkship.',
  conditions: [
    'Duration: 4 weeks (clinical clerkships) and 6–8 weeks (research clerkships).',
    'Working hours: Five hours a day, five days a week (weekend: Thursday and Friday).',
    'Attendance: Complete at least three weeks (80%+) to earn an official certificate.',
    'Logbook: Bring your home NMO or university Academic Quality logbook.',
  ],
  departments: [
    'Internal Medicine (Cardiology, Hematology, Pulmonology)',
    'Surgery (General, Cardiovascular, Plastic, Orthopedics)',
    'Gynecology & Obstetrics',
    'Tropical Medicine',
    'Emergency Medicine',
    'Radiology',
    'Pathology',
    'Dermatology',
    'Ophthalmology',
  ],
  documents: [
    'Curriculum Vitae (CV)',
    'Motivation Letter',
    'Copy of Passport',
    'Personal Portrait Photo',
    'Any additional documents required by the hosting Local Committee',
  ],
  hospitality: [
    'Accommodation at student hostels or university dormitories arranged by the Local Committee.',
    'Two or three meals per day provided depending on the hosting Local Committee.',
    'Dedicated Contact Person (CP) assigned to support every incoming student.',
    'Annual National Social Program plus unforgettable National Weekends bringing incoming students across Egypt together.',
    'Tip: Bring your ISIC card for 50% discounts on Egypt tourist attraction entry fees.',
  ],
};

export const OUTGOING_CRITERIA: ExchangeScoreCriterion[] = [
  {
    label: 'Written Exam',
    weight: '60%',
    items: [
      'English language skills',
      'General knowledge',
      'Medical knowledge',
      'Egyptology (history & current events)',
      'Intelligence quotient (IQ)',
    ],
  },
  {
    label: 'Oral Interview',
    weight: '30%',
    items: [
      'Spoken English (pronunciation & vocabulary)',
      'Proficiency & representation',
      'Open-mindedness & acceptance of diversity',
      'Extra spoken languages beyond English and Arabic',
    ],
  },
  {
    label: 'Extracurricular Bonus',
    weight: '+10 pts',
    items: [
      'Verified extracurricular or teamwork activities',
      'Active engagement within IFMSA-Egypt and/or a Local Committee',
    ],
  },
];

export const OUTGOING_FACTS = [
  'The largest student-run exchange program in the world — nearly 100 countries across 6 continents.',
  'Open to any medical student studying at a Faculty of Medicine in Egypt, whether currently an IFMSA-Egypt member or not.',
  'Candidates are ranked in descending order by total score; highest-scoring students select their preferred destination first.',
  'Five IFMSA regions available: EMR, Africa, Americas, Europe, and Asia.',
  'Program fees vary by Local Committee — contact your LEO or LORE for current cycles.',
];

export const EXCHANGE_GALLERY = [
  {
    src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/WhatsApp-Image-2026-09-23-at-2.06.15-AM-jpeg-580x673.webp',
    alt: 'IFMSA-Egypt exchange students during a hospital rotation and cultural visit',
  },
  {
    src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/85d6ccce-b5f5-4de0-99d3-a51acaeeae33-1024x768-580x673.jpg',
    alt: 'Incoming exchange students exploring Egypt together',
  },
  {
    src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/WhatsApp-Image-2026-09-23-at-2.06.13-AM-scaled-600x816.webp',
    alt: 'IFMSA-Egypt clinical exchange cohort',
  },
  {
    src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/MM22-Exchange-Fair-1-1024x1024-470x470.jpg',
    alt: 'IFMSA-Egypt team representing at the March Meeting Exchange Fair',
  },
];

export const EXCHANGE_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Claudia',
    country: 'Italy',
    program: 'Clinical Exchange',
    avatar:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/d575e435-ce72-4a12-af9f-c55d1c535f07-783x1024-100x100.jpg',
    quote:
      'The training was very good — foreign students entered all operating theatres and the doctors were very open to explaining each operation. Every day was full with an amazing social program, monuments, and Egyptian food. The Contact Persons are fantastic: helpful, kind, and always with us. One of the best experiences of my life.',
  },
  {
    name: 'Tereza',
    country: 'Czech Republic',
    program: 'Clinical Exchange — Tanta',
    avatar:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_6637-768x1024-100x100.jpg',
    quote:
      'My academic experience in Tanta was more than amazing. I was assigned to general surgery, and my heart ignited for anesthesia — a kind doctor explained everything and invited me to try intubation, central line placement, spinal anesthesia, and fluid management in trauma. I am truly grateful for how much hands-on learning I gained.',
  },
  {
    name: 'Gabriela',
    country: 'Brazil',
    program: 'Clinical Exchange — Ain Shams',
    avatar:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_0392-757x1024-100x100.jpg',
    quote:
      'My exchange in Egypt was undoubtedly the most enriching experience of my life! From the general surgery routine at Ain Shams Specialized Hospital to the Pyramids, temples, Dahab, Marsa Alam, and lifelong friendships — thank you all, Shukran Egypt!',
  },
  {
    name: 'Sirine',
    country: 'Tunisia',
    program: 'Clinical Exchange — MUST',
    avatar:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_5291-794x1024-100x100.jpg',
    quote:
      'During the month I attended many surgeries, and the surgeons translated every step into English. The highlight was a Tetralogy of Fallot repair on a baby. Our Contact Persons came with us daily and planned a wonderful social program across Alexandria, Dahab, Ras Shetan, Sokhna, and Khan el-Khalili.',
  },
  {
    name: 'Sofia Schauffer',
    country: 'Brazil',
    program: 'Research Exchange — Tanta',
    quote:
      'My research exchange in Tanta with the Cardiology and Public Health departments was life-changing. I visited hospital wards to collect patient data, analyzed investigations under close tutor supervision, attended operations, and presented a complete research report. Everyone was welcoming, making Egypt feel like home.',
  },
  {
    name: 'Bilal',
    country: 'Czech Republic',
    program: 'Clinical Exchange — Kafr El-Sheikh',
    quote:
      'I shadowed internal medicine and surgery doctors in Kafr El-Sheikh for a month — witnessing brain tumor surgery, endoscopies, emergency cases, and outpatient clinics. After hospital rotations, our guides showed us Cairo, Dahab, and Alexandria. It remains one of my favorite experiences ever.',
  },
];

export const EXCHANGE_PARTNER = {
  name: 'VivaMedix',
  logo: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/VivaMedix-355x224.png',
  description:
    'Our workshop was equipped with suturing kits from VivaMedix, an Egypt-based manufacturer and supplier of original medical supplies — providing suturing kits and surgical training pads matching the quality standards of IFMSA-Egypt events.',
};
