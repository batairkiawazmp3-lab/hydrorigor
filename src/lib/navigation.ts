import { sectionDefinitions } from './sections.ts';

export interface NavigationLink {
  label: string;
  href: `/${string}`;
  description: string;
}

export const startLink = {
  label: 'Start Here',
  href: '/start/',
  description: 'Choose a useful first path through HydroRigor.',
} as const satisfies NavigationLink;

export const searchLink = {
  label: 'Search',
  href: '/search/',
  description: 'Search every HydroRigor guide and tool.',
} as const satisfies NavigationLink;

export const toolNavigation = [
  {
    label: 'pH & EC Target Reference',
    href: '/tools/ph-ec-targets/',
    description: 'pH, EC and ppm targets for 25 crops, each with its source, plus where published ranges disagree.',
  },
  {
    label: 'Nutrient Mixing Calculator',
    href: '/tools/nutrient-mixing-calculator/',
    description: 'Scale a manufacturer label dose in mL, teaspoons or grams to your reservoir, at full or half strength.',
  },
] as const satisfies readonly NavigationLink[];

export const sectionNavigation = sectionDefinitions.map((section) => ({
  label: section.navLabel,
  href: `/${section.slug}/` as const,
  description: section.description,
})) satisfies NavigationLink[];

export const primaryNavigation = [
  startLink,
  ...sectionNavigation,
  searchLink,
] satisfies NavigationLink[];

export const trustNavigation = [
  {
    label: 'About',
    href: '/about/',
    description: 'Who runs HydroRigor and how it approaches evidence.',
  },
  {
    label: 'Testing Methodology',
    href: '/testing-methodology/',
    description: 'How products and data are evaluated, and what counts as evidence.',
  },
  {
    label: 'Editorial Policy',
    href: '/editorial-policy/',
    description: 'Standards for sourcing, corrections, updates, and responsible AI assistance.',
  },
  {
    label: 'Affiliate Disclosure',
    href: '/affiliate-disclosure/',
    description: 'How compensated links are disclosed and kept separate from conclusions.',
  },
  {
    label: 'Privacy Policy',
    href: '/privacy/',
    description: 'What the site collects, why, and who processes it.',
  },
  {
    label: 'Contact',
    href: '/contact/',
    description: 'Corrections, reader feedback, and partnership inquiries.',
  },
] as const satisfies readonly NavigationLink[];

export const requiredPublicRoutes = [
  '/',
  startLink.href,
  ...sectionNavigation.flatMap(({ href }) => (
    href === '/tools/' ? [href, ...toolNavigation.map((tool) => tool.href)] : [href]
  )),
  ...trustNavigation.map(({ href }) => href),
  // Author profile (owner-approved 2026-12-06); linked from About and every author box, not the nav.
  '/about/najeeb/',
  searchLink.href,
] as const;
