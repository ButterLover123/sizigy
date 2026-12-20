<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { services } from '#lib/content.js';
	import { breadcrumbJsonLd, locationJsonLd } from '#lib/seo.js';

	let {
		slug,
		title,
		description,
		heading,
		lede,
		children
	}: {
		slug: string;
		title: string;
		description: string;
		heading: string;
		lede: string;
		children: import('svelte').Snippet;
	} = $props();

	const path = $derived(`/locations/${slug}`);
	const crumbs = $derived([
		{ name: 'Home', path: '/' },
		{ name: 'Locations', path: '/locations' },
		{ name: heading, path }
	]);
	const schema = $derived(locationJsonLd(slug));
</script>

<SeoHead {title} {description} {path} />
<JsonLd data={breadcrumbJsonLd(crumbs)} />
{#if schema}
	<JsonLd data={schema} />
{/if}

<Breadcrumbs {crumbs} />

<section class="page-hero wrap">
	<p class="eyebrow">Service area</p>
	<h1>{heading}</h1>
	<p class="lede">{lede}</p>
	<div class="hero-actions">
		<a class="btn btn-primary" href="/quote">Request a Quote</a>
		<a class="btn btn-secondary" href="/locations">All locations</a>
	</div>
</section>

<section class="section wrap">
	<div class="prose">
		{@render children()}
	</div>
</section>

<section class="section wrap">
	<div class="section-head">
		<h2>Services available in this area</h2>
	</div>
	<div class="grid-2">
		{#each services as service (service.href)}
			<a class="card" href={service.href}>
				<h3>{service.shortName}</h3>
				<p>{service.summary}</p>
				<span class="more">Service details</span>
			</a>
		{/each}
	</div>
</section>

<CtaBand />
