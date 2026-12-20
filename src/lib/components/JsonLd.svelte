<script lang="ts">
	import { jsonLdScript } from '#lib/seo.js';

	let { data }: { data: unknown } = $props();
	const json = $derived(jsonLdScript(data));
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${json}</script>`}
</svelte:head>
