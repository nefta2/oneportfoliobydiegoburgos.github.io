/**
 * Single source of truth for anything that needs the site's absolute origin:
 * metadataBase, canonicals, the sitemap, robots.txt and the JSON-LD graph.
 * If the domain changes, change it here only.
 */
export const SITE_URL = 'https://oneportfoliobydiegoburgos.vercel.app';

export const SITE_NAME = 'One Portfolio by Diego Burgos';

export const AUTHOR_NAME = 'Diego Burgos';

export const AUTHOR_JOB_TITLE = 'Product Engineer';

export const AUTHOR_TAGLINE =
	'React · TypeScript · UX Engineering · AI-Assisted Development';

export const AUTHOR_LOCATION = 'Panama City, Panama';

export const CURRENT_EMPLOYER = 'Intech Ideas International';

export const SITE_DESCRIPTION =
	'Portfolio of Diego Burgos, a Product Engineer and frontend developer with 3+ years building user-facing web products, from Figma design to shipping in React and TypeScript.';

/** Shown as text and used to build the `mailto:` / `tel:` links. */
export const CONTACT = {
	email: 'diego240102@gmail.com',
	phoneDisplay: '+507 6833-5788',
	phoneHref: 'tel:+50768335788',
} as const;

/** Used for JSON-LD `sameAs` — the profiles that identify the same person. */
export const SOCIAL_LINKS = {
	github: 'https://github.com/nefta2',
	linkedin: 'https://www.linkedin.com/in/dnba',
} as const;
