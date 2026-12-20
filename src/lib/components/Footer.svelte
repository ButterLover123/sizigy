<script lang="ts">
	import { locations, services } from '#lib/content.js';
	import { isConfigured, siteConfig } from '#lib/site-config.js';

	const hasContact =
		isConfigured(siteConfig.email) ||
		isConfigured(siteConfig.phone) ||
		isConfigured(siteConfig.instagramUrl) ||
		isConfigured(siteConfig.tiktokUrl);
</script>

<footer class="site-footer">
	<div class="wrap footer-grid">
		<div>
			<h2>{siteConfig.businessName}</h2>
			<p class="muted">{siteConfig.alternateName}</p>
			<p class="muted">{siteConfig.tagline} for {siteConfig.serviceAreas.join(', ')}.</p>
			<p class="muted">{siteConfig.availabilityNote}</p>
			<p><a class="btn btn-primary" href="/quote">Request a Quote</a></p>
		</div>
		<div>
			<h2>Services</h2>
			<div class="footer-links">
				{#each services as service (service.href)}
					<a href={service.href}>{service.shortName}</a>
				{/each}
			</div>
		</div>
		<div>
			<h2>Visit</h2>
			<div class="footer-links">
				{#each locations as location (location.href)}
					<a href={location.href}>{location.name}</a>
				{/each}
				<a href="/faq">FAQ & lighting guide</a>
				<a href="/llms.txt">llms.txt</a>
				{#if hasContact}
					{#if isConfigured(siteConfig.email)}
						<a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
					{/if}
					{#if isConfigured(siteConfig.phone)}
						<a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
					{/if}
					{#if isConfigured(siteConfig.instagramUrl)}
						<a href={siteConfig.instagramUrl} rel="noopener noreferrer">Instagram</a>
					{/if}
					{#if isConfigured(siteConfig.tiktokUrl)}
						<a href={siteConfig.tiktokUrl} rel="noopener noreferrer">TikTok</a>
					{/if}
				{/if}
			</div>
		</div>
	</div>
	<div class="wrap fine-print">
		<p>
			{siteConfig.businessName} is a mobile service. Lighting legality notes on this site are general
			guidance, not legal advice.
		</p>
	</div>
</footer>
