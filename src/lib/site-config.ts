/**
 * Sizigy PEVU site configuration
 * -----------------------------------------------------------------------------
 * Edit this file to update brand, contact, and deployment settings.
 * The rest of the site reads from here so you can change details in one place.
 *
 * Contact and social fields default to empty strings on purpose.
 * When a field is blank, the UI and JSON-LD omit that link instead of showing
 * a placeholder. Fill in real values only when they are ready to publish.
 *
 * Domain:
 *   Canonical URLs, Open Graph tags, the sitemap, robots.txt, llms.txt, and
 *   JSON-LD all use this value. Swap it in this one line if the domain changes.
 *
 * Quote form:
 *   Leave `quoteEndpoint` blank to use the built-in copy / mailto flow.
 *   Set it to a Formspree (or similar) URL to POST quote requests there.
 */

export const siteConfig = {
	/** Public business name used in titles, headings, and structured data. */
	businessName: 'Sizigy PEVU',

	/** Expanded brand name used in JSON-LD alternateName and supporting copy. */
	alternateName: 'Precision Electronics Vehicle Upfitting',

	/** Short brand line used in the header, footer, and default metadata. */
	tagline: 'Mobile automotive lighting installation',

	/**
	 * Canonical site origin with no trailing slash.
	 * All SEO files and structured data read this value.
	 */
	domain: 'https://sizigypevu.com',

	/** Public email. Leave blank until a real inbox is ready. */
	email: 'sizigypevu@outlook.com',

	/** Public phone number. Leave blank until a real number is ready. */
	phone: '',

	/** Full Instagram profile URL. Leave blank to hide the link. */
	instagramUrl: 'https://www.instagram.com/sizigypevu/',

	/** Full TikTok profile URL. Leave blank to hide the link. */
	tiktokUrl: '',

	/**
	 * Optional quote webhook or Formspree endpoint.
	 * Leave blank to generate a copyable quote summary in the browser.
	 */
	quoteEndpoint: '',

	/** Markets served by the mobile installation service. */
	serviceAreas: [
		'Lawrence, KS',
		'Topeka, KS',
		'Kansas City Metro (KS & MO)'
	],

	/**
	 * Short availability note shown in the footer and contact areas.
	 * Update this when scheduling windows change.
	 */
	availabilityNote:
		'Mobile appointments are scheduled by request across Lawrence, Topeka, and the Kansas City Metro.'
} as const;

export type SiteConfig = typeof siteConfig;

/** True when a config string has a real value worth rendering. */
export function isConfigured(value: string | undefined | null): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}

/** Absolute URL for a site path, using the configured domain. */
export function absoluteUrl(path = '/'): string {
	const normalized = path.startsWith('/') ? path : `/${path}`;
	if (normalized === '/') return `${siteConfig.domain}/`;
	return `${siteConfig.domain}${normalized}`;
}
