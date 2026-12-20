<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { faqs } from '#lib/content.js';
	import { breadcrumbJsonLd, faqJsonLd } from '#lib/seo.js';

	const crumbs = [
		{ name: 'Home', path: '/' },
		{ name: 'FAQ', path: '/faq' }
	];
</script>

<SeoHead
	title="FAQ & KS/MO Lighting Legality Guide"
	description="Answers about Sizigy PEVU (Precision Electronics Vehicle Upfitting) mobile installation, cold-weather garage requirements, bring-your-own-kit options, Kansas and Missouri street-use lighting guidance, and wiring safety."
	path="/faq"
/>
<JsonLd data={breadcrumbJsonLd(crumbs)} />
<JsonLd data={faqJsonLd()} />

<Breadcrumbs {crumbs} />

<section class="page-hero wrap">
	<p class="eyebrow">FAQ</p>
	<h1>FAQ & KS/MO lighting legality guide</h1>
	<p class="lede">
		Direct answers about mobile installation, garage and temperature needs, kit options, wiring
		safety, and practical Kansas and Missouri lighting guidance. The legality notes are general
		guidance, not legal advice.
	</p>
</section>

<section class="section wrap">
	<div class="faq-list">
		{#each faqs as item (item.question)}
			<article class="faq-item">
				<h2>{item.question}</h2>
				<p>{item.answer}</p>
			</article>
		{/each}
	</div>
</section>

<section class="section wrap">
	<div class="note">
		Kansas and Missouri lighting notes on this page are a practical overview for vehicle owners.
		They are not legal advice. Confirm current state and local requirements before using decorative
		lighting on public roadways.
	</div>
</section>

<CtaBand />
