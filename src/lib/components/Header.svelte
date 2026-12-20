<script lang="ts">
	import { page } from '$app/state';
	import { navItems } from '#lib/content.js';
	import { siteConfig } from '#lib/site-config.js';

	let menu: HTMLDetailsElement | undefined = $state();

	function isCurrent(href: string): boolean {
		return page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);
	}

	function closeMenu() {
		if (menu) menu.open = false;
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') closeMenu();
	}
</script>

<svelte:window onkeydown={onKeydown} />

<header class="site-header">
	<div class="wrap header-inner">
		<a class="brand" href="/" onclick={closeMenu}>
			<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
				<rect width="64" height="64" rx="16" fill="#0b1016"></rect>
				<rect x="10" y="28" width="44" height="8" rx="4" fill="#8fd4de"></rect>
				<rect x="16" y="40" width="32" height="4" rx="2" fill="#d4b483"></rect>
				<circle cx="20" cy="20" r="3" fill="#f7fafc"></circle>
				<circle cx="32" cy="18" r="3.5" fill="#8fd4de"></circle>
				<circle cx="44" cy="20" r="3" fill="#d4b483"></circle>
			</svg>
			<span class="brand-text">
				<span class="brand-name">{siteConfig.businessName}</span>
				<span class="brand-tag">{siteConfig.alternateName}</span>
			</span>
		</a>

		<nav class="nav-desktop" aria-label="Primary">
			{#each navItems as item (item.href)}
				<a href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a>
			{/each}
		</nav>

		<a class="btn btn-primary header-cta" href="/quote">Get a Free Quote</a>

		<details class="mobile-menu" bind:this={menu}>
			<summary class="menu-toggle">
				<span></span>
				<span class="visually-hidden">Menu</span>
			</summary>
			<nav id="mobile-nav" class="nav-mobile" aria-label="Mobile">
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						aria-current={isCurrent(item.href) ? 'page' : undefined}
						onclick={closeMenu}>{item.label}</a
					>
				{/each}
				<a class="btn btn-primary" href="/quote" onclick={closeMenu}>Get a Free Quote</a>
			</nav>
		</details>
	</div>
</header>

<style>
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	.mobile-menu {
		position: relative;
	}

	.mobile-menu summary {
		list-style: none;
	}

	.mobile-menu summary::-webkit-details-marker {
		display: none;
	}

	.mobile-menu .nav-mobile {
		position: absolute;
		right: 0;
		top: calc(100% + 0.7rem);
		width: min(280px, calc(100vw - 2rem));
		padding: 0.4rem 1rem 1rem;
		border: 1px solid var(--line);
		border-radius: 16px;
		background: rgba(10, 13, 18, 0.98);
		box-shadow: var(--shadow);
		display: none;
	}

	.mobile-menu[open] .nav-mobile {
		display: block;
	}
</style>
