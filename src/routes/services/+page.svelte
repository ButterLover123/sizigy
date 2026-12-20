<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { services } from '#lib/content.js';
	import { breadcrumbJsonLd, offerCatalogJsonLd } from '#lib/seo.js';

	const crumbs = [
		{ name: 'Home', path: '/' },
		{ name: 'Services', path: '/services' }
	];
</script>

<SeoHead
	title="Automotive Lighting Installation Services"
	description="Explore Sizigy PEVU (Precision Electronics Vehicle Upfitting) services: underglow and exterior accent LEDs, interior footwell lighting, full interior ambient lighting, and custom 12V automotive wiring."
	path="/services"
/>
<JsonLd data={breadcrumbJsonLd(crumbs)} />
<JsonLd
	data={{
		'@context': 'https://schema.org',
		...offerCatalogJsonLd()
	}}
/>

<Breadcrumbs {crumbs} />

<section class="page-hero wrap">
	<p class="eyebrow">Services</p>
	<h1>Automotive lighting installation, done at your location.</h1>
	<p class="lede">
		Sizigy PEVU focuses on clean lighting installs: surface prep, concealed wiring, fused circuits, and a
		finish that looks intentional. Choose a service below or request a quote if you want more than one.
	</p>
</section>

<section class="section wrap">
	<div class="grid-2">
		{#each services as service (service.href)}
			<a class="card" href={service.href}>
				<h2>{service.name}</h2>
				<p>{service.summary}</p>
				<span class="more">Open service page</span>
			</a>
		{/each}
	</div>
</section>

<CtaBand title="Need more than one lighting upgrade?" text="Select every service that applies on the quote form. We will review the vehicle and recommend a clean install plan." />
