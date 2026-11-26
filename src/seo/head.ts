import {
  LAST_MODIFIED,
  SITE_URL,
  knowsAbout,
  profile,
  roles,
  seo,
} from '../content/profile.ts';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** schema.org graph: Person + WebSite + ProfilePage. Built only from visible content. */
export function buildJsonLd() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const current = roles.find((r) => r.periods.some((p) => p.end === null));

  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: profile.jobTitle,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.locality,
      addressCountry: profile.countryCode,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: profile.education.schoolSchemaName,
    },
    knowsAbout,
  };
  if (current) person.worksFor = { '@type': 'Organization', name: current.company };
  if (profile.links.length) person.sameAs = profile.links.map((l) => l.href);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE_URL}/`,
        name: profile.name,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en',
        isPartOf: { '@id': websiteId },
        dateModified: LAST_MODIFIED,
        mainEntity: { '@id': personId },
      },
      person,
    ],
  };
}

/** Every crawler-relevant <head> tag, as static HTML. Injected by the Vite plugin. */
export function renderHead(): string {
  const canonical = `${SITE_URL}/`;
  // JSON.stringify can't produce "</script>", but escape "<" anyway as a guard.
  const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c');

  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta name="author" content="${esc(profile.name)}" />`,

    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${esc(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${seo.ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(seo.ogImageAlt)}" />`,
    `<meta property="og:locale" content="en_PH" />`,
    `<meta property="profile:first_name" content="${esc(profile.givenName)}" />`,
    `<meta property="profile:last_name" content="${esc(profile.familyName)}" />`,

    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.ogImage}" />`,
    `<meta name="twitter:image:alt" content="${esc(seo.ogImageAlt)}" />`,

    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}
