export interface NavChild {
  label: string;
  shortLabel?: string;
  href: string;
  dotColor?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface SocialLink {
  name: string;
  href: string;
  path: string;
}

export function withBase(path: string, basePath = ''): string {
  if (!path) return basePath ? `${basePath}/` : '/';
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }
  const cleanBase = basePath.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (!cleanBase) {
    return cleanPath;
  }
  if (cleanPath === '/') {
    return `${cleanBase}/`;
  }
  return `${cleanBase}${cleanPath}`;
}

export const BRAND_LOGO_URL =
  'https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/11/IFMSA-Egypt-Logo-Horizontal-768x133.png';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Exchange', href: '/exchange/' },
  {
    label: 'Standing Committees',
    href: '/standing-committees/',
    children: [
      {
        label: 'SCOPH — Public Health',
        shortLabel: 'SCOPH',
        href: '/standing-committees/scoph/',
        dotColor: 'bg-sc-scoph',
      },
      {
        label: 'SCORA — Sexual & Reproductive Health',
        shortLabel: 'SCORA',
        href: '/standing-committees/scora/',
        dotColor: 'bg-sc-scora',
      },
      {
        label: 'SCOME — Medical Education',
        shortLabel: 'SCOME',
        href: '/standing-committees/scome/',
        dotColor: 'bg-sc-scome',
      },
      {
        label: 'SCORP — Human Rights & Peace',
        shortLabel: 'SCORP',
        href: '/standing-committees/scorp/',
        dotColor: 'bg-sc-scorp',
      },
    ],
  },
  {
    label: 'Support Divisions',
    href: '/support-divisions/',
    children: [
      {
        label: 'Capacity Building (CBSD)',
        shortLabel: 'CBSD',
        href: '/support-divisions/cbsd/',
      },
      {
        label: 'Projects (PSD)',
        shortLabel: 'PSD',
        href: '/support-divisions/psd/',
      },
      {
        label: 'Publications & New Tech (PNSD)',
        shortLabel: 'PNSD',
        href: '/support-divisions/pnsd/',
      },
      {
        label: 'Fundraising (FSD)',
        shortLabel: 'FSD',
        href: '/support-divisions/fsd/',
      },
      {
        label: 'Research (RSD)',
        shortLabel: 'RSD',
        href: '/support-divisions/rsd/',
      },
    ],
  },
  { label: 'Alumni', href: '/alumni/' },
];

export const FOOTER_LINKS = NAV_ITEMS.map(({ label, href }) => ({ label, href }));

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/IFMSA.Egypt',
    path: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z',
  },
  {
    name: 'X / Twitter',
    href: 'https://twitter.com/ifmsa_egypt',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/ifmsa_egypt',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@IFMSAEgyptChannel',
    path: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
];
