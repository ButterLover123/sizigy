<script lang="ts">
	import { page } from '$app/state';
	import SeoHead from '#lib/components/SeoHead.svelte';
</script>

<SeoHead
	title="Page not found"
	description="The requested Sizigy PEVU page could not be found. Return home or request a lighting installation quote."
	path={page.url.pathname}
/>

<section class="page-hero wrap">
	<p class="eyebrow">Error {page.status}</p>
	<h1>That page is not on this site.</h1>
	<p class="lede">The link may be outdated. Head back home or request a quote for mobile lighting installation.</p>
	<div class="hero-actions">
		<a class="btn btn-primary" href="/">Back to home</a>
		<a class="btn btn-secondary" href="/quote">Request a Quote</a>
	</div>
</section>
