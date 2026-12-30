export interface FocusItem {
  title: string;
  tag?: string;
  summary: string;
  details?: string[];
  bullets?: string[];
  objectives?: string[];
  reachPercent?: number;
}

export interface CommitteeData {
  slug: 'scoph' | 'scora' | 'scome' | 'scorp';
  code: string;
  fullName: string;
  tagline: string;
  theme: 'scoph' | 'scora' | 'scome' | 'scorp';
  colorHex: string;
  badgeBgClass: string;
  accentBarClass: string;
  accentTextClass: string;
  logoUrl: string;
  founded?: string;
  shortDescription: string;
  brief: string;
  vision: string;
  mission: string;
  history?: string;
  focusHeading: string;
  focusItems: FocusItem[];
  extraSection?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    items: FocusItem[];
  };
  galleryImages?: { src: string; alt: string }[];
}

export const STANDING_COMMITTEES: CommitteeData[] = [
  {
    slug: 'scoph',
    code: 'SCOPH',
    fullName: 'Standing Committee on Public Health',
    tagline: 'Welcome to the Orange World!',
    theme: 'scoph',
    colorHex: '#F47D3B',
    badgeBgClass: 'bg-sc-scoph text-white',
    accentBarClass: 'bg-sc-scoph',
    accentTextClass: 'text-[#C85A17]',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/SCOPH_logo_vertical_orange-1.png',
    founded: '1952',
    shortDescription:
      'Bringing together medical students to learn, build skills, cooperate, and address public health, global health policy, and health promotion.',
    brief:
      "The Standing Committee on Public Health (SCOPH) brings together medical students from all over the world to learn, build skills, cooperate, explore, and share ideas on public health, global health policy, health promotion, and community education. Since its founding as SCOSH in 1952 — renamed SCOH in 1963 and SCOPH in 1983 — SCOPHeroes across Egypt have implemented impactful community-based initiatives at local, national, and international levels.",
    vision:
      'Medical students attain the optimal skills and knowledge to contribute to their full potential toward making healthier communities, both as medical students and as future healthcare providers.',
    mission:
      'The Standing Committee on Public Health promotes the development of medical students regarding public health issues through an international knowledge-sharing network, project management, community-based learning, capacity building, advocacy, exchange placements, and external learning opportunities.',
    focusHeading: 'Our Focus Areas & Projects',
    focusItems: [
      {
        title: 'Climate Change',
        tag: 'National Priority',
        summary:
          'IFMSA-Egypt aligns national and local efforts with climate advocacy, sustainable physical events, and high-level stakeholder engagement.',
        details: [
          'Developed the official Recommendations for Sustainable & Climate Friendly Physical Events utilized across meetings and activities.',
          'Runs an Advocacy Working Group (AWG) presenting policy documents and calls to action on climate change and health, including representation at COP27 and COY17 in Sharm El-Sheikh.',
        ],
      },
      {
        title: 'Bridging Gaps in Health (BGH)',
        tag: 'Focus Area',
        summary:
          'Promotes innovation within healthcare advocacy, tackling systemic gaps in Egypt and supporting student-led initiatives.',
        details: [
          'Focuses on critical priorities for future healthcare workers including climate change, antimicrobial resistance (AMR), and universal health coverage (UHC).',
        ],
      },
      {
        title: 'Non-Communicable Diseases (NCDs)',
        tag: 'Focus Area',
        summary:
          'Promotes prevention of the commonest non-communicable diseases through holistic, community-centered education.',
        details: [
          'Equips future doctors to communicate preventive health messages effectively before educating the wider Egyptian public on NCD risk factors and healthy living.',
        ],
      },
      {
        title: 'Mental Health',
        tag: 'Project',
        summary:
          'Educates and advocates on depression, anxiety, OCD, and burnout while challenging stigma and misconceptions across society.',
        details: [
          'Participates in campaigns such as Movember to address men’s mental well-being alongside broader community dialogue — building a better world, one healthy mind at a time.',
        ],
      },
    ],
    extraSection: {
      eyebrow: 'Capacity Building',
      heading: 'SCOPH Events & International Workshops',
      intro:
        'SCOPH empowers students across Egypt through international Pre-Winter Camp workshops, Sub-Regional Trainings (SRTs), national trainings, and online competency modules.',
      items: [
        {
          title: 'International Workshops',
          tag: 'SRTs & Pre-WC',
          summary: 'Delivered during IFMSA-Egypt Pre-Winter Camps and Sub-Regional Trainings.',
          bullets: [
            'Public Health Leadership Training (PHLT)',
            'Mental Health Essentials for Future Healthcare Professionals (MHE)',
            'From A to P: Advocacy and Policy-Making (AtoP)',
            'PHLT for Trainers (PHLT-T)',
            'Activity Management Online Course (AMOC)',
            'One Health Workshop',
            'Public Health from Knowledge to Action (PHKA)',
          ],
        },
        {
          title: 'National Workshops & Online Modules',
          tag: 'National',
          summary:
            'Dedicated national workshops covering Mental Health, NCDs, Climate Change, and Bridging Gaps in Health — complemented by online competency modules preparing SCOPH leaders to run local and national activities.',
        },
      ],
    },
    galleryImages: [
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/1.jpg',
        alt: 'SCOPH public health outreach activity in Egypt',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/2.jpg',
        alt: 'SCOPH community awareness campaign',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/2-1-scaled.jpg',
        alt: 'SCOPH workshop participants',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/AM22-SCOPH-Fair-1-1024x1024-452x452.jpg',
        alt: 'IFMSA-Egypt at the AM22 SCOPH Fair',
      },
    ],
  },
  {
    slug: 'scora',
    code: 'SCORA',
    fullName: 'Standing Committee on Sexual & Reproductive Health including HIV/AIDS',
    tagline: 'Promoting SRHR, dignity, and positive change in every community.',
    theme: 'scora',
    colorHex: '#BD202A',
    badgeBgClass: 'bg-sc-scora text-white',
    accentBarClass: 'bg-sc-scora',
    accentTextClass: 'text-sc-scora',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Scora-t.png',
    founded: '1992',
    shortDescription:
      'Passionate SCORAngels committed to promoting sexual and reproductive health and rights and reducing stigma and discrimination.',
    brief:
      'Formed in 1992 to act on HIV and sexually transmitted infections (STIs) and combat stigma and discrimination, SCORA gathers passionate members — SCORAngels — across Egypt. Their work is structured around two national projects (Anti-FGM and Family Planning) and three focus areas (Reproductive Health, GBV & Gender Equity, and HIV/AIDS & other STIs).',
    vision:
      'A world where every individual is empowered to exercise their sexual and reproductive health and rights equally, free from stigma and discrimination.',
    mission:
      'To provide members with the tools necessary to advocate for sexual and reproductive health and rights within their communities in a culturally respectful manner — through capacity building on Comprehensive Sexuality Education, best-practice exchange, policy drafting, and external partnerships.',
    focusHeading: 'SCORA National Work',
    focusItems: [
      {
        title: 'Anti-FGM Project',
        tag: 'Project',
        summary:
          'Increases advocacy to eliminate female genital mutilation while equipping youth with tools to support and protect women and girls.',
        details: [
          'Builds on two decades of progress in lifting the silence around FGM — acknowledging there is still an enormous amount of work left to do. We start now.',
        ],
      },
      {
        title: 'Family Planning Project',
        tag: 'Project',
        summary:
          'Debunks myths surrounding family planning and empowers individuals and couples to make informed decisions about their health.',
        details: [
          'Covers contraception, infertility care, and birth spacing — improving individual well-being and strengthening communities as a whole.',
        ],
      },
      {
        title: 'Reproductive Health',
        tag: 'Focus Area',
        summary:
          'Covers physical, mental, and social well-being related to sex and reproduction — from maternal and adolescent health to comprehensive sexuality education.',
      },
      {
        title: 'GBV & Gender Equity',
        tag: 'Focus Area',
        summary:
          'Addresses Gender-Based Violence (domestic violence, intimate partner violence, harassment, trafficking) alongside Gender Equity (equal rights, responsibilities, and opportunities across all genders).',
      },
      {
        title: 'HIV, AIDS & other STIs',
        tag: 'Focus Area',
        summary:
          'Equips medical and paramedical students with updated clinical knowledge, counseling, and sexual history taking skills while eliminating stigma and discrimination against people living with HIV (PLHIV) in healthcare services.',
      },
    ],
    extraSection: {
      eyebrow: 'Exchange & Training',
      heading: 'SCORA Exchange Egypt (SXC) & International Workshops',
      intro:
        'SCORA X-Change (SXC) is a unilateral exchange program exploring social and healthcare approaches to SRHR. Engage as a hosting LC, organizing committee, SWG, sessions team, or national/international participant.',
      items: [
        {
          title: 'IPET',
          tag: 'Workshop',
          summary:
            'International Peer Education Training — empowers medical students in communication, group dynamics, and youth prevention programming with focus on adolescents and hard-to-reach youth.',
        },
        {
          title: 'IPAS',
          tag: 'Workshop',
          summary:
            'Women’s Reproductive Rights and Access to Safe Abortion — covers reproductive rights, laws and policies, barriers including stigma, safe methods, and referral for abortion-related complications.',
        },
        {
          title: 'TACSE',
          tag: 'Workshop',
          summary:
            'Training on Advanced Comprehensive Sexuality Education — equips facilitators to design, adapt, evaluate, and lead CSE sessions locally, nationally, and internationally.',
        },
        {
          title: 'TSRHRT',
          tag: 'Workshop',
          summary:
            'Training SRHR Trainers — builds facilitation, session design, and non-formal education skills to certify qualified SRHR trainers across IFMSA.',
        },
        {
          title: 'V2V',
          tag: 'Workshop',
          summary:
            'Violence to Victory — examines historic and social factors of GBV and equips advocates with a human-rights-based response strategy.',
        },
        {
          title: 'HEAT',
          tag: 'Workshop',
          summary:
            'HIV Education and Advocacy Training — a cohesive 3-day training covering the medical, social, and advocacy dimensions of HIV/AIDS and stigma reduction.',
        },
      ],
    },
    galleryImages: [
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IAHW-Sohag-1-1024x577-645x369.jpg',
        alt: 'SCORA International Adolescent Health Week event in Sohag',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/CSE-2-1024x766-600x449.jpg',
        alt: 'SCORA Comprehensive Sexuality Education session',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/WAD-Celebration-1024x766-600x449.jpg',
        alt: 'SCORA World AIDS Day celebration',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/IMG_5191-e1675871578560-1024x960-580x581.jpeg',
        alt: 'SCORA advocacy team in Egypt',
      },
    ],
  },
  {
    slug: 'scome',
    code: 'SCOME',
    fullName: 'Standing Committee on Medical Education',
    tagline: 'Implementing an optimal learning environment for future physicians.',
    theme: 'scome',
    colorHex: '#100016',
    badgeBgClass: 'bg-sc-scome text-white ring-1 ring-white/20',
    accentBarClass: 'bg-sc-scome',
    accentTextClass: 'text-sc-scome',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/SCOME_Vertical_dark-1.png',
    founded: '1951',
    shortDescription:
      'Dedicated to transforming medical education and building clinical and soft skills for competent future doctors.',
    brief:
      'Medical education and clinical skills training shape both the quality of future doctors and the quality of healthcare itself. SCOME aims to create an optimal learning environment where medical students actively participate in improving their education — building sustainable change for themselves, future generations, patients, and communities.',
    vision:
      'Medical students attain optimal professional and personal development to reach their full potential as future doctors for better healthcare worldwide.',
    mission:
      'To serve as the framework in which medical students worldwide contribute to the development of medical education — convening in SCOME to share, learn, and improve education for personal and professional growth.',
    history:
      'SCOME was one of IFMSA’s founding standing committees in 1951. Acting as a discussion forum and capacity-building hub, it empowers medical students to understand education systems and advocate to participate as true stakeholders in decision-making.',
    focusHeading: 'Focus Areas & National Project',
    focusItems: [
      {
        title: '1. Better Medical Education (How to Educate)',
        tag: 'Focus Area',
        summary:
          'Transforms undergraduate and postgraduate medical education so students become active partners — not merely consumers — alongside faculty and leadership.',
        objectives: [
          'Provide knowledge on Accreditation, Quality Assurance, and WFME standards.',
          'Promote social accountability as the core of educational improvement.',
          'Equip students with tools to advance community-based medical curricula.',
          'Introduce emerging topics: non-formal medical education, AI in medicine, and patient involvement.',
          'Advocate for socially accountable, transformative medical education and meaningful student involvement.',
        ],
      },
      {
        title: '2. Skilled Medical Practitioners',
        tag: 'Focus Area',
        summary:
          'Bridges the practical gap in clinical and soft skills so graduates deliver competent, efficient, and up-to-date patient care.',
        objectives: [
          'Deliver clinical and soft skills training for students and graduates.',
          'Implement competency-based models as assessment tools.',
          'Advocate for integrating practical skills directly into medical curricula.',
          'Run competency-based hands-on workshops, guides, and skill databases.',
          'Build emergency readiness through regular Basic and Advanced Life Support (BLS/ALS) workshops.',
        ],
      },
      {
        title: 'Evidence-Based Medicine (EBM)',
        tag: 'National Project',
        summary:
          'Integrates clinical expertise, patient values, and the best available scientific evidence to elevate patient care.',
        objectives: [
          'Build medical students’ capacity in Evidence-Based Medicine.',
          'Strengthen critical appraisal and literature assessment skills.',
          'Raise awareness about open access among Egyptian medical students.',
        ],
      },
    ],
  },
  {
    slug: 'scorp',
    code: 'SCORP',
    fullName: 'Standing Committee on Human Rights and Peace',
    tagline: 'Advocating for dignity, equality, and peace without discrimination.',
    theme: 'scorp',
    colorHex: '#5F903F',
    badgeBgClass: 'bg-sc-scorp text-white',
    accentBarClass: 'bg-sc-scorp',
    accentTextClass: 'text-[#3F6626]',
    logoUrl:
      'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/SCORP_logo_vertical_green-2.png',
    founded: '1983 (Egypt: 2007)',
    shortDescription:
      'Uniting medical students striving for an equal, peaceful, and inclusive world grounded in human rights and solidarity.',
    brief:
      'Human rights belong to everyone, and future healthcare workers hold a vital voice in empowering communities. SCORP works across two focus areas — Health Equity and Gender-Based Violence & Gender Equity — and one national project, Together Against Stigma (TAS), empowering right-holders and capacitating duty-bearers so everyone can live with dignity and without discrimination.',
    vision:
      'To be the most renowned, recognized, respected, and sustainable human rights advocacy entity by and for medical students in Egypt.',
    mission:
      'To embed the principles of human rights advocacy in the daily lives of medical students through human rights education, fostering a non-discriminatory, diverse, and inclusive environment where human rights and peace are actively promoted.',
    history:
      'Founded internationally in 1983 as the Standing Committee on Refugees, it evolved into Refugees and Peace in 1995 and Human Rights and Peace in 2005. In Egypt, SCORP was initiated in 2007 to unite medical students around humanitarian issues and human rights projects nationwide.',
    focusHeading: 'Our Focus Areas & Project',
    focusItems: [
      {
        title: 'Health Equity',
        tag: 'Focus Area',
        summary:
          'Promotes distributive justice, non-discrimination, equality, and the universal right to the highest attainable standard of health, education, and living standards.',
      },
      {
        title: 'Gender-Based Violence & Gender Equity',
        tag: 'Focus Area',
        summary:
          'Combats violence directed against a person because of their gender (domestic violence, harassment, trafficking) while advancing equal rights, responsibilities, and opportunities for all genders.',
      },
      {
        title: 'Together Against Stigma (TAS)',
        tag: 'Project',
        summary:
          'Examines stigma and discrimination in healthcare settings and how they impact access to quality care.',
        details: [
          'Covers medical ethics, patients’ and doctors’ rights and duties, the doctor-patient relationship, vulnerable groups, and how climate change intersects with stigma in healthcare.',
        ],
      },
    ],
    galleryImages: [
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/01/IMG_0861-1024x768-600x450.jpg',
        alt: 'SCORP human rights advocacy session',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/01/IMG_1365-1024x768-606x524.jpg',
        alt: 'SCORP workshop and student discussion',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/01/IMG_3257-1024x768-580x486.jpg',
        alt: 'SCORP members collaborating at a national gathering',
      },
      {
        src: 'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/01/IMG_1362-1-1024x768-1281x552.jpg',
        alt: 'SCORP Egypt group photo',
      },
    ],
  },
];

export function getStandingCommitteeBySlug(slug: string): CommitteeData | undefined {
  return STANDING_COMMITTEES.find((item) => item.slug === slug);
}
