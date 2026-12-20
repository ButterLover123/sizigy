<script lang="ts">
	import { absoluteUrl, siteConfig } from '#lib/site-config.js';
	import { pageTitle } from '#lib/seo.js';

	let {
		title,
		description,
		path,
		type = 'website'
	}: {
		title: string;
		description: string;
		path: string;
		type?: string;
	} = $props();

	const fullTitle = $derived(pageTitle(title));
	const canonical = $derived(absoluteUrl(path));
	const image = $derived(absoluteUrl('/og.svg'));
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content={canonical} />
	<meta property="og:site_name" content={siteConfig.businessName} />
	<meta property="og:image" content={image} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
</svelte:head>
