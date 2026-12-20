<script lang="ts">
	import '../app.css';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import { localBusinessJsonLd } from '#lib/seo.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.png" type="image/png" />
	<link rel="apple-touch-icon" href="/images/sizigy-emblem-transparent.png" />
</svelte:head>

<JsonLd data={localBusinessJsonLd()} />

<a class="skip-link" href="#main">Skip to content</a>
<Header />
<main id="main">
	{@render children()}
</main>
<Footer />
