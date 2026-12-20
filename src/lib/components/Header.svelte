<script lang="ts">
	import { page } from '$app/state';
	import { navItems } from '#lib/content.js';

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
			<picture>
				<source
					type="image/webp"
					srcset="/images/sizigy-logo-header-1x.webp 1x, /images/sizigy-logo-header-2x.webp 2x, /images/sizigy-logo-header-4x.webp 4x"
				/>
				<img
					class="brand-logo"
					src="/images/sizigy-logo-transparent.png"
					alt="Sizigy"
					width="76"
					height="48"
				/>
			</picture>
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
		background: #000000;
		box-shadow: var(--shadow);
		display: none;
	}

	.mobile-menu[open] .nav-mobile {
		display: block;
	}
</style>
