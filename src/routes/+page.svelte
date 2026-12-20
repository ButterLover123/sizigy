<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { locations, processSteps, services } from '#lib/content.js';
	import { siteConfig } from '#lib/site-config.js';
</script>

<SeoHead
	title="Sizigy PEVU | Mobile Automotive Lighting Installation in Lawrence, Topeka & Kansas City"
	description="Sizigy PEVU (Precision Electronics Vehicle Upfitting) installs underglow, interior LEDs, ambient cabin lighting, and custom 12V wiring at your driveway or garage in Lawrence, Topeka, and the Kansas City Metro."
	path="/"
/>

<section class="hero wrap">
	<div class="hero-grid">
		<div>
			<p class="eyebrow">{siteConfig.businessName} · {siteConfig.alternateName}</p>
			<h1>Mobile automotive lighting, installed where you park.</h1>
			<p class="lede">
				{siteConfig.businessName} comes to your driveway or garage in Lawrence, Topeka, and the Kansas
				City Metro for underglow, interior LEDs, ambient cabin lighting, and clean 12V accessory wiring.
				Request a quote for your vehicle — public prices are not listed because each install is planned
				around the car, the kit, and the space.
			</p>
			<div class="hero-actions">
				<a class="btn btn-primary" href="/quote">Request a Quote</a>
				<a class="btn btn-secondary" href="/services">View services</a>
			</div>
			<div class="hero-meta">
				{#each siteConfig.serviceAreas as area (area)}
					<span class="chip">{area}</span>
				{/each}
			</div>
		</div>
		<aside class="hero-panel" aria-label="Install standards">
			<strong>Clean wiring. Concealed routing. Mobile service.</strong>
			<p>Fused circuits, OEM-grade paths, and driveway or garage appointments across the listed markets.</p>
			<div class="light-bar" aria-hidden="true"></div>
		</aside>
	</div>
	<div class="light-bar" aria-hidden="true"></div>
</section>

<section class="section wrap">
	<div class="section-head">
		<h2>Lighting services</h2>
		<p>Each service has a dedicated page with install details, kit options, and what to expect on appointment day.</p>
	</div>
	<div class="grid-4">
		{#each services as service (service.href)}
			<a class="card" href={service.href}>
				<div class="icon-badge" aria-hidden="true">
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none">
						<path d="M4 12h16M7 8h10M8 16h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
					</svg>
				</div>
				<h3>{service.shortName}</h3>
				<p>{service.summary}</p>
				<span class="more">Service details</span>
			</a>
		{/each}
	</div>
</section>

<section class="section wrap">
	<div class="section-head">
		<h2>How mobile installation works</h2>
		<p>You stay at home or another agreed location. We bring the install to Lawrence, Topeka, or the Kansas City Metro.</p>
	</div>
	<div class="steps">
		{#each processSteps as step (step.title)}
			<article class="card step">
				<h3>{step.title}</h3>
				<p>{step.text}</p>
			</article>
		{/each}
	</div>
</section>

<section class="section wrap">
	<div class="section-head">
		<h2>Service areas</h2>
		<p>Driveway and garage appointments across eastern Kansas and the Kansas City Metro in Missouri.</p>
	</div>
	<div class="grid-3">
		{#each locations as location (location.href)}
			<a class="card" href={location.href}>
				<h3>{location.name}</h3>
				<p>{location.summary}</p>
				<span class="more">Local details</span>
			</a>
		{/each}
	</div>
</section>

<section class="section wrap">
	<div class="grid-2">
		<article class="card">
			<h2>Cold-weather garage note</h2>
			<p>
				Exterior adhesive-mounted strips that use 3M VHB need an enclosed garage or ambient
				temperatures above 45–50°F for reliable curing. Interior lighting can often be completed
				without that constraint.
			</p>
			<p style="margin-top: 0.9rem;"><a href="/faq">Read the FAQ and KS/MO lighting guide</a></p>
		</article>
		<article class="card">
			<h2>Quote-based installs</h2>
			<p>
				Bring your own kit or ask for a bundled kit and install. Share the vehicle, services, and
				garage availability, and we will follow up with a quote.
			</p>
			<p style="margin-top: 0.9rem;"><a href="/quote">Get a Free Quote</a></p>
		</article>
	</div>
</section>

<CtaBand />
