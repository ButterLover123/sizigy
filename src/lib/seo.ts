import { absoluteUrl, isConfigured, siteConfig } from '#lib/site-config.js';
import { faqs, locations, services } from '#lib/content.js';

export type Crumb = {
	name: string;
	path: string;
};

export function pageTitle(title: string): string {
	if (title.includes(siteConfig.businessName)) return title;
	return `${title} | ${siteConfig.businessName}`;
}

export function localBusinessJsonLd() {
	const data: Record<string, unknown> = {
		'@context': 'https://schema.org',
		'@type': ['AutoRepair', 'LocalBusiness'],
		name: siteConfig.businessName,
		alternateName: siteConfig.alternateName,
		description:
			'Sizigy PEVU (Precision Electronics Vehicle Upfitting) provides mobile automotive lighting installation for underglow, interior LEDs, ambient cabin lighting, and custom 12V wiring. Service comes to your driveway or garage in Lawrence, Topeka, and the Kansas City Metro.',
		url: absoluteUrl('/'),
		areaServed: [
			{
				'@type': 'City',
				name: 'Lawrence',
				containedInPlace: { '@type': 'State', name: 'Kansas' }
			},
			{
				'@type': 'City',
				name: 'Topeka',
				containedInPlace: { '@type': 'State', name: 'Kansas' }
			},
			{
				'@type': 'City',
				name: 'Kansas City',
				containedInPlace: { '@type': 'State', name: 'Kansas' }
			},
			{
				'@type': 'City',
				name: 'Kansas City',
				containedInPlace: { '@type': 'State', name: 'Missouri' }
			}
		],
		hasOfferCatalog: offerCatalogJsonLd()
	};

	if (isConfigured(siteConfig.phone)) data.telephone = siteConfig.phone;
	if (isConfigured(siteConfig.email)) data.email = siteConfig.email;

	const sameAs = [siteConfig.instagramUrl, siteConfig.tiktokUrl].filter(isConfigured);
	if (sameAs.length > 0) data.sameAs = sameAs;

	return data;
}

export function offerCatalogJsonLd() {
	return {
		'@type': 'OfferCatalog',
		name: `${siteConfig.businessName} lighting installation services`,
		itemListElement: services.map((service) => ({
			'@type': 'Offer',
			itemOffered: {
				'@type': 'Service',
				name: service.name,
				description: service.description,
				url: absoluteUrl(service.href),
				provider: {
					'@type': 'AutoRepair',
					name: siteConfig.businessName
				},
				areaServed: siteConfig.serviceAreas
			}
		}))
	};
}

export function serviceJsonLd(slug: string) {
	const service = services.find((item) => item.slug === slug);
	if (!service) return null;

	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: service.name,
		description: service.description,
		url: absoluteUrl(service.href),
		serviceType: service.name,
		provider: {
			'@type': 'AutoRepair',
			name: siteConfig.businessName,
			url: absoluteUrl('/')
		},
		areaServed: [
			'Lawrence, KS',
			'Topeka, KS',
			'Kansas City, KS',
			'Kansas City, MO'
		],
		offers: {
			'@type': 'Offer',
			availability: 'https://schema.org/InStock',
			url: absoluteUrl('/quote')
		}
	};
}

export function locationJsonLd(slug: string) {
	const location = locations.find((item) => item.slug === slug);
	if (!location) return null;

	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: `Mobile automotive lighting installation in ${location.name}`,
		description: location.description,
		url: absoluteUrl(location.href),
		provider: {
			'@type': 'AutoRepair',
			name: siteConfig.businessName,
			url: absoluteUrl('/')
		},
		areaServed: location.region
	};
}

export function faqJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer
			}
		}))
	};
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: crumbs.map((crumb, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: crumb.name,
			item: absoluteUrl(crumb.path)
		}))
	};
}

export function jsonLdScript(data: unknown): string {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}
