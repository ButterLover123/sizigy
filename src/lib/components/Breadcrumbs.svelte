<script lang="ts">
	import type { Crumb } from '#lib/seo.js';

	let { crumbs }: { crumbs: Crumb[] } = $props();
</script>

<nav class="breadcrumbs wrap" aria-label="Breadcrumb">
	<ol>
		{#each crumbs as crumb, index (crumb.path)}
			<li>
				{#if index === crumbs.length - 1}
					<span aria-current="page">{crumb.name}</span>
				{:else}
					<a href={crumb.path}>{crumb.name}</a>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
