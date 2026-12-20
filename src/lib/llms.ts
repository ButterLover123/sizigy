import { absoluteUrl, isConfigured, siteConfig } from '#lib/site-config.js';
import { faqs, locations, services } from '#lib/content.js';

function contactLines(): string[] {
	const lines: string[] = [];
	if (isConfigured(siteConfig.email)) lines.push(`- Email: ${siteConfig.email}`);
	if (isConfigured(siteConfig.phone)) lines.push(`- Phone: ${siteConfig.phone}`);
	if (isConfigured(siteConfig.instagramUrl)) lines.push(`- Instagram: ${siteConfig.instagramUrl}`);
	if (isConfigured(siteConfig.tiktokUrl)) lines.push(`- TikTok: ${siteConfig.tiktokUrl}`);
	if (lines.length === 0) {
		lines.push('- Public email, phone, and social profiles are published on the website when configured.');
		lines.push(`- Quote requests: ${absoluteUrl('/quote')}`);
	}
	return lines;
}

export function llmsTxt(): string {
	return `# ${siteConfig.businessName}

> ${siteConfig.businessName} (${siteConfig.alternateName}) provides ${siteConfig.tagline.toLowerCase()} for ${siteConfig.serviceAreas.join(', ')}. The installer comes to the customer's driveway or garage. Quotes are requested through the website; public prices are not listed.

${siteConfig.businessName} installs underglow and exterior accent LEDs, interior footwell lighting, full interior ambient lighting, and custom 12V accessory lighting. The service is mobile: the installer travels to the customer in Lawrence, Kansas; Topeka, Kansas; and the Kansas City Metro in Kansas and Missouri.

## Services

${services.map((service) => `- [${service.name}](${absoluteUrl(service.href)}): ${service.summary}`).join('\n')}

## Locations

${locations.map((location) => `- [${location.name}](${absoluteUrl(location.href)}): ${location.summary}`).join('\n')}

## Key facts

- Mobile model: driveway or garage service; the customer does not drop the vehicle at a public shop address listed on this site.
- Exterior adhesive-mounted strips using 3M VHB need an enclosed garage or ambient temperatures above 45–50°F for reliable curing.
- Customers may bring their own kit or request a bundled kit and install.
- Kansas and Missouri street-use guidance: avoid red/blue or flashing exterior lights on public roads; keep show modes for parked, off-road, or car-show use. This is general guidance, not legal advice.
- Wiring practice: dedicated fuses, clean routing, proper gauge, and non-destructive taps where possible.
- ${siteConfig.availabilityNote}

## Contact

${contactLines().join('\n')}

## Pages

- [Home](${absoluteUrl('/')})
- [Services](${absoluteUrl('/services')})
- [Locations](${absoluteUrl('/locations')})
- [FAQ and KS/MO lighting guide](${absoluteUrl('/faq')})
- [Request a quote](${absoluteUrl('/quote')})
- [Full LLM brief](${absoluteUrl('/llms-full.txt')})
`;
}

export function llmsFullTxt(): string {
	return `# ${siteConfig.businessName} — full brief

> ${siteConfig.businessName} (${siteConfig.alternateName}): ${siteConfig.tagline} for Lawrence, KS, Topeka, KS, and the Kansas City Metro (KS & MO).

## Business

- Name: ${siteConfig.businessName}
- Alternate name: ${siteConfig.alternateName}
- Model: Mobile automotive lighting installation. The installer comes to the customer's driveway or garage.
- Service areas: ${siteConfig.serviceAreas.join('; ')}
- Website: ${absoluteUrl('/')}
- Quote page: ${absoluteUrl('/quote')}
- Pricing: Quote-based. No public prices are listed.
- Availability: ${siteConfig.availabilityNote}

## Contact

${contactLines().join('\n')}

## Services

${services
	.map(
		(service) => `### ${service.name}

${service.description}

${service.summary}

Page: ${absoluteUrl(service.href)}
`
	)
	.join('\n')}
### Underglow / exterior accent details

Install options include bring-your-own-kit labor or a bundled kit plus install. Exterior work includes surface prep, 3M VHB plus mechanical securing, weatherproof routing, and fused relay wiring.

### Interior footwell details

Footwell LEDs are installed with hidden wiring and clean fuse-box, switched, or dome-tied integration. The finished install should have zero dangling wires.

### Full interior ambient details

Ambient lighting can cover the dash, doors, center console, and footwells, with OEM-grade fitment and concealed power routing.

### Custom 12V details

Custom accessory lighting circuits use clean, fused, OEM-grade routing, proper wire gauge, relays, loom protection, and switch integration.

## Locations

${locations
	.map(
		(location) => `### ${location.name}

${location.description}

${location.summary}

Page: ${absoluteUrl(location.href)}
`
	)
	.join('\n')}
## Mobile process

1. The customer requests a quote with vehicle, services, city, kit status, and garage availability.
2. Sizigy PEVU confirms the plan, weather or garage needs, and appointment time.
3. The installer arrives at the driveway or garage, completes the work, and reviews the controls with the customer.

## Cold-weather garage requirement

Exterior adhesive-mounted LED strips that use 3M VHB need a clean, dry surface and enough warmth for the adhesive to cure. Reliable curing generally requires an enclosed garage or ambient temperatures above 45–50°F. Cold, damp driveway conditions can prevent the tape from reaching full strength.

## Kansas and Missouri lighting guidance

This is general practical guidance, not legal advice.

- Avoid red or blue exterior lights on public roadways; those colors are commonly reserved for emergency vehicles.
- Avoid flashing exterior lights on public roads.
- Observe front and rear color expectations for street-driven vehicles.
- Keep show modes, chasing patterns, and decorative colors for parked, off-road, or car-show use.
- Check current Kansas or Missouri rules and local requirements before using decorative lighting on public roads.

## Wiring and craftsmanship

Installs use dedicated fuses, clean routing, proper wire gauge, loom protection where needed, and non-destructive taps where possible. The target is an OEM-grade finish with concealed wiring.

## FAQ

${faqs.map((item) => `### ${item.question}\n\n${item.answer}`).join('\n\n')}
`;
}
