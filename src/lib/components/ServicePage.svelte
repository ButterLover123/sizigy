<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { breadcrumbJsonLd, serviceJsonLd } from '#lib/seo.js';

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

	const path = $derived(`/services/${slug}`);
	const crumbs = $derived([
		{ name: 'Home', path: '/' },
		{ name: 'Services', path: '/services' },
		{ name: heading, path }
	]);
	const schema = $derived(serviceJsonLd(slug));
</script>

<SeoHead {title} {description} {path} />
<JsonLd data={breadcrumbJsonLd(crumbs)} />
{#if schema}
	<JsonLd data={schema} />
{/if}

<Breadcrumbs {crumbs} />

<section class="page-hero wrap">
	<p class="eyebrow">Service</p>
	<h1>{heading}</h1>
	<p class="lede">{lede}</p>
	<div class="hero-actions">
		<a class="btn btn-primary" href="/quote">Request a Quote</a>
		<a class="btn btn-secondary" href="/services">All services</a>
	</div>
</section>

<section class="section wrap">
	<div class="prose">
		{@render children()}
	</div>
</section>

<CtaBand />
