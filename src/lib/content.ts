export const services = [
	{
		slug: 'underglow-installation',
		href: '/services/underglow-installation',
		name: 'Underglow / Exterior Accent LED Installation',
		shortName: 'Underglow & exterior accent LEDs',
		summary:
			'Exterior accent lighting installed with surface prep, 3M VHB plus mechanical securing, weatherproof routing, and fused relay wiring.',
		description:
			'Mobile underglow and exterior accent LED installation for drivers in Lawrence, Topeka, and the Kansas City Metro. Bring your own kit or request a bundled kit and install.'
	},
	{
		slug: 'interior-footwell-lighting',
		href: '/services/interior-footwell-lighting',
		name: 'Interior Footwell LED Lighting',
		shortName: 'Interior footwell LEDs',
		summary:
			'Hidden footwell lighting with clean fuse-box, switched, or dome-tied integration and no dangling wires.',
		description:
			'Interior footwell LED lighting installed at your driveway or garage, with concealed wiring and a factory-like finish.'
	},
	{
		slug: 'interior-ambient-lighting',
		href: '/services/interior-ambient-lighting',
		name: 'Full Interior Ambient Lighting',
		shortName: 'Full interior ambient lighting',
		summary:
			'Dash, door, center console, and footwell ambient lighting with OEM-grade fitment and concealed power routing.',
		description:
			'Full interior ambient lighting for a clean cabin glow across the dash, doors, console, and footwells.'
	},
	{
		slug: 'custom-12v-wiring',
		href: '/services/custom-12v-wiring',
		name: 'Custom 12V Automotive Wiring & Accessory Lighting',
		shortName: 'Custom 12V wiring',
		summary:
			'Clean, fused 12V circuits with proper wire gauge, relays, loom protection, and switch integration.',
		description:
			'Custom 12V automotive wiring and accessory lighting with OEM-grade routing, fusing, and switch integration.'
	}
] as const;

export const locations = [
	{
		slug: 'lawrence-ks',
		href: '/locations/lawrence-ks',
		name: 'Lawrence, KS',
		region: 'Lawrence and Douglas County',
		summary:
			'Mobile automotive lighting installation at your driveway or garage across Lawrence and Douglas County.',
		description:
			'Sizigy PEVU provides mobile underglow, interior LED, ambient lighting, and 12V wiring service in Lawrence, Kansas and Douglas County.'
	},
	{
		slug: 'topeka-ks',
		href: '/locations/topeka-ks',
		name: 'Topeka, KS',
		region: 'Topeka and Shawnee County',
		summary:
			'Mobile automotive lighting installation at your driveway or garage across Topeka and Shawnee County.',
		description:
			'Sizigy PEVU provides mobile underglow, interior LED, ambient lighting, and 12V wiring service in Topeka, Kansas and Shawnee County.'
	},
	{
		slug: 'kansas-city',
		href: '/locations/kansas-city',
		name: 'Kansas City Metro',
		region: 'Kansas City, KS, Kansas City, MO, and surrounding suburbs',
		summary:
			'Mobile automotive lighting installation across the Kansas City Metro, including Kansas City, KS, Kansas City, MO, and nearby suburbs.',
		description:
			'Sizigy PEVU provides mobile underglow, interior LED, ambient lighting, and 12V wiring service across the Kansas City Metro in Kansas and Missouri.'
	}
] as const;

export const quoteAreas = [
	'Lawrence, KS',
	'Topeka, KS',
	'Kansas City Metro (KS)',
	'Kansas City Metro (MO)',
	'Other nearby'
] as const;

export const kitOptions = [
	'Bring my own kit',
	'Need kit recommendation / bundle',
	'Not sure yet'
] as const;

export const garageOptions = ['Yes', 'No', 'Driveway only'] as const;

export const faqs = [
	{
		question: 'How does mobile driveway or garage installation work?',
		answer:
			'Sizigy PEVU comes to you. After you request a quote, we confirm the vehicle, the lighting plan, and whether the work can be done in a driveway or needs an enclosed garage. On appointment day, the installer arrives at your home or another agreed location in Lawrence, Topeka, or the Kansas City Metro, completes the install, and walks you through the controls before leaving.'
	},
	{
		question: 'Why do exterior adhesive-mounted LED strips need a garage or warm weather?',
		answer:
			'Exterior strips that use 3M VHB adhesive need a clean, dry surface and enough warmth for the adhesive to cure. For reliable bonding, the vehicle should be in an enclosed garage, or ambient temperatures should be above 45–50°F. Cold, damp, or windy driveway conditions can keep the tape from reaching full strength, so exterior adhesive work is scheduled around weather and garage access.'
	},
	{
		question: 'Can I bring my own kit, or can Sizigy PEVU bundle a kit with installation?',
		answer:
			'Both options are available. You can bring a compatible kit you already own, or ask for a kit recommendation and a bundled kit-plus-install quote. If you are not sure yet, note that on the quote form and we will talk through fitment, brightness, and control options for your vehicle.'
	},
	{
		question: 'Are underglow and accent lights legal for street use in Kansas and Missouri?',
		answer:
			'Rules for aftermarket lighting depend on color, placement, flashing, and how the vehicle is used. As a practical overview, red or blue exterior lights and flashing lights are commonly reserved for emergency vehicles on public roads. Front and rear lighting also has color expectations for street use. Many owners keep brighter colors, underglow, and show modes for parked, off-road, or car-show use. This is general guidance, not legal advice. Check current Kansas or Missouri requirements and local rules before using decorative lighting on public roadways.'
	},
	{
		question: 'Which lighting modes should stay off public roads?',
		answer:
			'Keep show modes, chasing patterns, and colors that can be confused with emergency lighting for parked, off-road, or car-show use. Avoid red or blue exterior lighting and flashing exterior lights on public roadways. Use street-legal colors and steady lighting when the vehicle is driven on public roads. This is general guidance, not legal advice.'
	},
	{
		question: 'How does Sizigy PEVU handle wiring safety and craftsmanship?',
		answer:
			'Lighting circuits are planned with dedicated fuses, proper wire gauge, clean routing, loom protection where needed, and secure connections. Non-destructive taps are used where possible so factory wiring is preserved. The goal is an OEM-grade install: hidden wiring, no dangling leads, and controls that work the way you expect.'
	},
	{
		question: 'Which areas does Sizigy PEVU serve?',
		answer:
			'Sizigy PEVU is a mobile service for Lawrence, KS, Topeka, KS, and the Kansas City Metro, including Kansas City, KS, Kansas City, MO, and surrounding metro suburbs. If you are nearby but outside those areas, choose “Other nearby” on the quote form and we will confirm whether the location is in range.'
	},
	{
		question: 'Do interior LED installs also need a garage?',
		answer:
			'Interior footwell and ambient lighting can often be completed in a driveway or garage because the work is inside the cabin. A garage is still helpful for weather, lighting, and a cleaner workspace. Exterior adhesive-mounted strips are the jobs that most often need an enclosed garage or warmer temperatures.'
	},
	{
		question: 'How do I request a quote?',
		answer:
			'Use the quote form to share your name, preferred contact, city or area, vehicle year/make/model, services needed, kit status, and whether an enclosed garage is available. Sizigy PEVU reviews the details and follows up with a quote. Public pricing is not listed because each vehicle and kit combination is different.'
	}
] as const;

export const processSteps = [
	{
		title: 'Request a quote',
		text: 'Tell us the vehicle, the lighting you want, your city, and whether you have a garage. We reply with next steps and a quote.'
	},
	{
		title: 'Confirm the plan',
		text: 'We confirm kit choice, wiring approach, weather or garage needs, and a time that works at your driveway or garage.'
	},
	{
		title: 'We come to you',
		text: 'The installer arrives in Lawrence, Topeka, or the Kansas City Metro, completes the work, and walks you through the lights.'
	}
] as const;

export const navItems = [
	{ href: '/services', label: 'Services' },
	{ href: '/locations', label: 'Locations' },
	{ href: '/faq', label: 'FAQ' },
	{ href: '/quote', label: 'Quote' }
] as const;

export const publicRoutes = [
	{ path: '/', changefreq: 'weekly', priority: '1.0' },
	{ path: '/services', changefreq: 'weekly', priority: '0.9' },
	{ path: '/services/underglow-installation', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/interior-footwell-lighting', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/interior-ambient-lighting', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/custom-12v-wiring', changefreq: 'monthly', priority: '0.8' },
	{ path: '/locations', changefreq: 'weekly', priority: '0.8' },
	{ path: '/locations/lawrence-ks', changefreq: 'monthly', priority: '0.8' },
	{ path: '/locations/topeka-ks', changefreq: 'monthly', priority: '0.8' },
	{ path: '/locations/kansas-city', changefreq: 'monthly', priority: '0.8' },
	{ path: '/faq', changefreq: 'monthly', priority: '0.8' },
	{ path: '/quote', changefreq: 'weekly', priority: '0.9' }
] as const;
