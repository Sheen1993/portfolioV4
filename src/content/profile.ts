/**
 * Single source of truth for everything on the page AND in the structured data.
 * The JSON-LD in src/seo/head.ts is generated from this file, so the two can't drift apart.
 */

export const SITE_URL = 'https://sheenmichaelaking.netlify.app';

/** Update this when page content meaningfully changes (also update public/sitemap.xml). */
export const LAST_MODIFIED = '2026-11-26';

export type ProfileLink = {
  /** Visible link text. Keep it descriptive, e.g. "GitHub profile". */
  label: string;
  href: string;
};

export const profile = {
  name: 'Sheen Michael Aking',
  givenName: 'Sheen Michael',
  familyName: 'Aking',
  jobTitle: 'Software Engineer',
  locality: 'Cebu City',
  country: 'Philippines',
  countryCode: 'PH',
  yearsExperience: '9+',
  /** Shown in the Contact section and emitted as `email` in JSON-LD. */
  email: 'sheenaking2017.sa@gmail.com',
  /**
   * Public profiles. Each entry is shown in the hero/footer AND emitted as `sameAs` in JSON-LD.
   * Add real URLs only, e.g. { label: 'GitHub profile', href: 'https://github.com/…' }.
   */
  links: [] as ProfileLink[],
  education: {
    degree: 'Bachelor of Science in Information Technology',
    school: 'University of Cebu – Banilad Campus',
    /** Exact spelling used for schema.org alumniOf. */
    schoolSchemaName: 'University of Cebu - Banilad Campus',
    place: 'Cebu City, Philippines',
  },
} as const;

export const seo = {
  title: 'Sheen Michael Aking — Software Engineer in Cebu City, Philippines',
  description:
    'Software engineer with 9+ years building web apps, enterprise systems, e-commerce platforms and Playwright test suites with React, .NET, PHP/Laravel and SQL. Based in Cebu City.',
  ogTitle: 'Sheen Michael Aking — Software Engineer',
  ogImage: `${SITE_URL}/og.png`,
  ogImageAlt: 'Sheen Michael Aking, Software Engineer, Cebu City, Philippines',
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type SkillGroup = { id: string; title: string; summary: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    summary: 'What I write day to day, from typed frontends to stored procedures.',
    items: ['C#', 'PHP (legacy & modern)', 'JavaScript', 'TypeScript', 'SQL', 'Python', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Component frameworks for dashboards, workflows and storefronts.',
    items: ['React', 'Next.js', 'Angular 8', 'Vue 3', 'Tailwind CSS', 'DevExpress', 'jQuery', 'AJAX'],
  },
  {
    id: 'backend',
    title: 'Backend & data',
    summary: 'APIs, services and the databases underneath them.',
    items: [
      '.NET Core (3.1 / 5 / 8)',
      'Node.js',
      'Laravel 6',
      'REST API integration',
      'Microservices',
      'Stored procedures',
      'SQL Server',
      'MySQL',
      'PostgreSQL',
    ],
  },
  {
    id: 'tooling',
    title: 'Tools, QA & DevOps',
    summary: 'Testing, environments, deployment and design handoff.',
    items: [
      'Playwright',
      'PHPUnit',
      'Docker',
      'WSL',
      'Ubuntu / Linux',
      'Git',
      'GitHub',
      'GitLab',
      'Bitbucket',
      'IIS',
      'SSRS',
      'PuTTY',
      'WinSCP',
      'Figma',
    ],
  },
  {
    id: 'ai',
    title: 'AI-assisted development',
    summary: 'Used to speed up delivery and to refactor existing code.',
    items: ['Cursor', 'Claude', 'Gemini'],
  },
];

/** Flat list for schema.org `knowsAbout`. Every entry here is visible in the Stack section. */
export const knowsAbout = skillGroups.flatMap((g) => g.items);

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type FocusArea = 'frontend' | 'backend' | 'qa' | 'ecommerce' | 'cms' | 'systems';

export const focusAreas: { id: FocusArea | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & data' },
  { id: 'qa', label: 'QA & testing' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'cms', label: 'WordPress & CMS' },
  { id: 'systems', label: 'Enterprise systems' },
];

export type Highlight = {
  id: string;
  title: string;
  body: string;
  stack: string[];
  areas: FocusArea[];
};

export type Role = {
  id: string;
  title: string;
  company: string;
  periods: { label: string; start: string; end: string | null; note?: string }[];
  summary: string;
  highlights: Highlight[];
};

export const roles: Role[] = [
  {
    id: 'cody',
    title: 'Software Engineer',
    company: 'Cody Web Development',
    periods: [{ label: 'Aug 2021 – Present', start: '2021-08', end: null }],
    summary:
      'Full-stack and QA work across client products: HR systems, healthcare, finance, e-commerce and education.',
    highlights: [
      {
        id: 'cody-qa',
        title: 'QA and automated testing for an international music school platform',
        body: 'Run functional, smoke and exploratory testing, and build Playwright regression suites that catch breakages before release. Trace bugs to their root cause and report test metrics to the team.',
        stack: ['Playwright'],
        areas: ['qa'],
      },
      {
        id: 'cody-hris',
        title: 'HRIS frontend',
        body: 'Built React interfaces for approval workflows, timesheets, holidays, shifts, overtime and HR dashboards.',
        stack: ['React'],
        areas: ['frontend', 'systems'],
      },
      {
        id: 'cody-queue',
        title: 'Real-time queue management system',
        body: 'Built the React frontend for a live queue system that routes tickets and stays usable during traffic spikes.',
        stack: ['React'],
        areas: ['frontend', 'systems'],
      },
      {
        id: 'cody-replatform',
        title: 'Corporate site replatforming',
        body: 'Moved company sites from Wix to custom WordPress themes built from modular PHP components. Improved PageSpeed and indexing, and ran cross-device, cross-browser and PHP-upgrade testing.',
        stack: ['WordPress', 'PHP', 'Wix migration'],
        areas: ['cms', 'qa'],
      },
      {
        id: 'cody-health',
        title: 'Healthcare web applications',
        body: 'Built Node.js and React features with a focus on usability and data privacy.',
        stack: ['Node.js', 'React'],
        areas: ['frontend', 'backend'],
      },
      {
        id: 'cody-finance',
        title: 'Financial reporting systems',
        body: 'Refactored SQL stored procedures and .NET APIs behind accounting modules to make queries faster and reports more accurate.',
        stack: ['.NET', 'SQL Server', 'Stored procedures'],
        areas: ['backend', 'systems'],
      },
      {
        id: 'cody-ecommerce',
        title: 'E-commerce infrastructure and maintenance',
        body: 'Stabilized a legacy Japanese e-commerce platform and shipped new features on it. Customized WooCommerce, integrated PayPal, Stripe and Amazon Pay, set up GA4, GTM and Meta Pixel tracking, and maintain the Laravel/Blade application behind jaspar.jp.',
        stack: ['Laravel', 'Blade', 'WooCommerce', 'Stripe', 'GA4'],
        areas: ['ecommerce', 'backend', 'cms'],
      },
    ],
  },
  {
    id: 'evotech',
    title: 'Web Developer',
    company: 'Evotech Software Solutions',
    periods: [
      { label: 'Mar 2021 – Oct 2025', start: '2021-03', end: '2025-10', note: 'Part-time' },
      { label: 'Oct 2016 – Feb 2019', start: '2016-10', end: '2019-02', note: 'Full-time' },
    ],
    summary: 'Started here full-time building client sites, then returned part-time for maintenance and app work.',
    highlights: [
      {
        id: 'evotech-scrapers',
        title: 'Python and Playwright scraping scripts',
        body: 'Maintained existing Amazon scraping scripts: fixed breakages and added structured logging so failures are easier to diagnose. (Part-time)',
        stack: ['Python', 'Playwright'],
        areas: ['backend', 'qa'],
      },
      {
        id: 'evotech-laravel',
        title: 'Laravel 6 and Vue 3 applications',
        body: 'Maintained Laravel 6 / Vue 3 apps, kept their PHPUnit tests up to date, and turned Figma designs into working UI. (Part-time)',
        stack: ['Laravel 6', 'Vue 3', 'PHPUnit', 'Figma'],
        areas: ['frontend', 'backend', 'qa'],
      },
      {
        id: 'evotech-wordpress',
        title: 'White-label WordPress sites',
        body: 'Built white-label client sites with Elementor, Divi and custom CSS. (Full-time)',
        stack: ['WordPress', 'Elementor', 'Divi', 'CSS'],
        areas: ['cms', 'frontend'],
      },
    ],
  },
  {
    id: 'npax',
    title: 'Software Engineer',
    company: 'N-PAX Cebu Corporation',
    periods: [{ label: 'Feb 2019 – Aug 2021', start: '2019-02', end: '2021-08' }],
    summary: 'Owned a manufacturing system end to end, including the client relationship.',
    highlights: [
      {
        id: 'npax-autopcr',
        title: 'Auto PCR manufacturing system',
        body: 'Maintained the Auto PCR manufacturing system, including data archiving and housekeeping jobs.',
        stack: [],
        areas: ['systems', 'backend'],
      },
      {
        id: 'npax-docs',
        title: 'Architecture docs, runbooks and client contact',
        body: 'Wrote the technical architecture documentation and runbooks, and was the primary technical contact for the client.',
        stack: [],
        areas: ['systems'],
      },
    ],
  },
];
