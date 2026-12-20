<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { locations } from '#lib/content.js';
	import { breadcrumbJsonLd } from '#lib/seo.js';

	const crumbs = [
		{ name: 'Home', path: '/' },
		{ name: 'Locations', path: '/locations' }
	];
</script>

<SeoHead
	title="Service Areas: Lawrence, Topeka & Kansas City Metro"
	description="Sizigy PEVU (Precision Electronics Vehicle Upfitting) is a mobile automotive lighting installer serving Lawrence, KS, Topeka, KS, and the Kansas City Metro in Kansas and Missouri."
	path="/locations"
/>
<JsonLd data={breadcrumbJsonLd(crumbs)} />

<Breadcrumbs {crumbs} />

<section class="page-hero wrap">
	<p class="eyebrow">Locations</p>
	<h1>Mobile lighting installation across Lawrence, Topeka, and Kansas City.</h1>
	<p class="lede">
		Sizigy PEVU travels to the customer. Appointments happen at a driveway or garage in the listed
		markets. There is no public shop address on this site.
	</p>
</section>

<section class="section wrap">
	<div class="grid-3">
		{#each locations as location (location.href)}
			<a class="card" href={location.href}>
				<h2>{location.name}</h2>
				<p>{location.summary}</p>
				<span class="more">Area details</span>
			</a>
		{/each}
	</div>
</section>

<CtaBand />
