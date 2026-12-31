import { TEAM_2025_2026 } from '../data/about';
import { ALUMNI_TERMS } from '../data/alumni';

export type CommandCategory =
  | 'Page'
  | 'Standing Committee'
  | 'Support Division'
  | 'Official'
  | 'Alumni';

export interface CommandItem {
  title: string;
  subtitle: string;
  category: CommandCategory;
  href: string;
  badgeColor: string;
  keywords?: string;
}

export const PAGE_COMMAND_ITEMS: CommandItem[] = [
  {
    title: 'Home',
    subtitle: 'IFMSA-Egypt — Inspiring Medical Students Since 1969',
    category: 'Page',
    href: '/',
    badgeColor: 'bg-ifmsa-red text-white',
    keywords: 'index main start homepage',
  },
  {
    title: 'About Us',
    subtitle: 'History, vision, mission, local committees & 2025–2026 team',
    category: 'Page',
    href: '/about-us/',
    badgeColor: 'bg-ifmsa-red text-white',
    keywords: 'brief vision mission team officials local committees',
  },
  {
    title: 'Exchange (SCOPE & SCORE)',
    subtitle: 'Clinical & research exchanges across 100 countries',
    category: 'Page',
    href: '/exchange/',
    badgeColor: 'bg-sc-scope text-white',
    keywords: 'scope score incoming outgoing clerkship testimonials',
  },
  {
    title: 'Standing Committees Hub',
    subtitle: 'Explore SCOPH, SCORA, SCOME, and SCORP',
    category: 'Page',
    href: '/standing-committees/',
    badgeColor: 'bg-ifmsa-black text-white',
    keywords: 'committees pillars',
  },
  {
    title: 'SCOPH — Public Health',
    subtitle: 'Climate change, BGH, NCDs, mental health & international workshops',
    category: 'Standing Committee',
    href: '/standing-committees/scoph/',
    badgeColor: 'bg-sc-scoph text-white',
    keywords: 'orange public health scoph phlt',
  },
  {
    title: 'SCORA — Sexual & Reproductive Health',
    subtitle: 'Anti-FGM, Family Planning, GBV, HIV/AIDS & SXC exchange',
    category: 'Standing Committee',
    href: '/standing-committees/scora/',
    badgeColor: 'bg-sc-scora text-white',
    keywords: 'red srhr scora sxc ipet ipas tacse',
  },
  {
    title: 'SCOME — Medical Education',
    subtitle: 'Better Medical Education, Skilled Practitioners & EBM',
    category: 'Standing Committee',
    href: '/standing-committees/scome/',
    badgeColor: 'bg-sc-scome text-white',
    keywords: 'black medical education scome ebm bls',
  },
  {
    title: 'SCORP — Human Rights & Peace',
    subtitle: 'Health Equity, GBV & Gender Equity, Together Against Stigma',
    category: 'Standing Committee',
    href: '/standing-committees/scorp/',
    badgeColor: 'bg-sc-scorp text-white',
    keywords: 'green human rights peace scorp tas',
  },
  {
    title: 'Support Divisions Hub',
    subtitle: 'Explore CBSD, PSD, PNSD, FSD, and RSD',
    category: 'Page',
    href: '/support-divisions/',
    badgeColor: 'bg-ifmsa-black text-white',
    keywords: 'divisions operational backbone',
  },
  {
    title: 'CBSD — Capacity Building',
    subtitle: 'SRTs, Pre-Winter Camp, CLEOPATrain & the Wave System',
    category: 'Support Division',
    href: '/support-divisions/cbsd/',
    badgeColor: 'bg-ifmsa-black text-white',
    keywords: 'training capacity building cbsd srt tnt cleopatrain waves',
  },
  {
    title: 'PSD — Projects',
    subtitle: '3.0M+ combined reach, focus areas, projects & SMART workshop',
    category: 'Support Division',
    href: '/support-divisions/psd/',
    badgeColor: 'bg-ifmsa-black text-white',
    keywords: 'projects activities impact reach psd smart',
  },
  {
    title: 'PNSD — Publications & New Tech',
    subtitle: 'Corporate identity, PR, social media & PRACT training',
    category: 'Support Division',
    href: '/support-divisions/pnsd/',
    badgeColor: 'bg-ifmsa-black text-white',
    keywords: 'publications tech design media pnsd pract',
  },
  {
    title: 'FSD — Fundraising',
    subtitle: 'Sponsorships, grants, merchandise & budgeting since 2016',
    category: 'Support Division',
    href: '/support-divisions/fsd/',
    badgeColor: 'bg-ifmsa-black text-white',
    keywords: 'fundraising finance grants sponsors merch fsd',
  },
  {
    title: 'RSD — Research',
    subtitle: 'National studies, published papers, TNRT & SWGs',
    category: 'Support Division',
    href: '/support-divisions/rsd/',
    badgeColor: 'bg-ifmsa-black text-white',
    keywords: 'research papers doi rsd tnrt swg',
  },
  {
    title: 'Alumni Archive (2020–2025)',
    subtitle: 'Search all 87 past and current Teams of Officials',
    category: 'Page',
    href: '/alumni/',
    badgeColor: 'bg-ifmsa-black text-white',
    keywords: 'alumni past teams officials archive leadership',
  },
];

export function buildCommandIndex(): CommandItem[] {
  const officialItems: CommandItem[] = [];

  for (const group of TEAM_2025_2026) {
    for (const member of group.members) {
      officialItems.push({
        title: member.name,
        subtitle: `${member.role} · 2025–2026 (${group.title})`,
        category: 'Official',
        href: `/alumni/?q=${encodeURIComponent(member.name)}`,
        badgeColor: 'bg-ifmsa-red text-white',
        keywords: `${member.role} ${group.title} 2025 2026 current`,
      });
    }
  }

  for (const term of ALUMNI_TERMS) {
    for (const group of term.groups) {
      for (const member of group.members) {
        officialItems.push({
          title: member.name,
          subtitle: `${member.role} · ${term.label}`,
          category: 'Alumni',
          href: `/alumni/?q=${encodeURIComponent(member.name)}`,
          badgeColor: 'bg-neutral-700 text-white',
          keywords: `${member.role} ${group.title} ${term.label}`,
        });
      }
    }
  }

  return [...PAGE_COMMAND_ITEMS, ...officialItems];
}
