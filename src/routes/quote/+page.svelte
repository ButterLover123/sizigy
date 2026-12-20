<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import { garageOptions, kitOptions, quoteAreas, services } from '#lib/content.js';
	import { emptyQuote, formatQuote, validateQuote, type QuotePayload } from '#lib/quote.js';
	import { breadcrumbJsonLd } from '#lib/seo.js';
	import { isConfigured, siteConfig } from '#lib/site-config.js';

	const crumbs = [
		{ name: 'Home', path: '/' },
		{ name: 'Quote', path: '/quote' }
	];

	let form = $state<QuotePayload>(emptyQuote());
	let errors = $state<string[]>([]);
	let submitted = $state(false);
	let copied = $state(false);
	let submitError = $state('');
	let sending = $state(false);
	let errorBox: HTMLDivElement | undefined = $state();

	const summary = $derived(formatQuote(form));
	const mailtoHref = $derived(
		isConfigured(siteConfig.email)
			? `mailto:${siteConfig.email}?subject=${encodeURIComponent('Sizigy PEVU quote request')}&body=${encodeURIComponent(summary)}`
			: ''
	);

	function toggleService(slug: string, checked: boolean) {
		form.services = checked
			? [...form.services, slug]
			: form.services.filter((item) => item !== slug);
	}

	async function copySummary() {
		try {
			await navigator.clipboard.writeText(summary);
			copied = true;
		} catch {
			copied = false;
			submitError = 'Copy failed. Select the quote details and copy them manually.';
		}
	}

	async function onSubmit(event: SubmitEvent) {
		event.preventDefault();
		submitError = '';
		copied = false;
		errors = validateQuote(form);
		if (errors.length > 0) {
			submitted = false;
			queueMicrotask(() => {
				errorBox?.focus();
				errorBox?.scrollIntoView({ block: 'center' });
			});
			return;
		}

		if (isConfigured(siteConfig.quoteEndpoint)) {
			sending = true;
			try {
				const response = await fetch(siteConfig.quoteEndpoint, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Accept: 'application/json'
					},
					body: JSON.stringify({
						...form,
						summary
					})
				});
				if (!response.ok) {
					throw new Error('Quote endpoint returned an error.');
				}
			} catch {
				submitError =
					'The quote could not be sent automatically. Copy the details below or email them if an address is listed.';
			} finally {
				sending = false;
			}
		}

		submitted = true;
	}
</script>

<SeoHead
	title="Request a Quote"
	description="Request a Sizigy PEVU (Precision Electronics Vehicle Upfitting) quote for mobile automotive lighting installation in Lawrence, Topeka, or the Kansas City Metro. Share the vehicle, services, kit status, and garage availability."
	path="/quote"
/>
<JsonLd data={breadcrumbJsonLd(crumbs)} />

<Breadcrumbs {crumbs} />

<section class="page-hero wrap">
	<p class="eyebrow">Quote</p>
	<h1>Request a quote</h1>
	<p class="lede">
		Share the vehicle and the lighting you want. Sizigy PEVU reviews each request and follows up with a
		quote. No public prices are listed on this site.
	</p>
</section>

<section class="section wrap">
	{#if submitted}
		<div class="confirm">
			<h2>Quote details ready</h2>
			<p class="muted">
				{#if isConfigured(siteConfig.quoteEndpoint) && !submitError}
					Your request was sent. Keep a copy of the details below for your records.
				{:else}
					Copy the details below and send them through your preferred contact method.
					{#if isConfigured(siteConfig.email)}
						You can also open an email draft with the button below.
					{/if}
				{/if}
			</p>
			{#if submitError}
				<p class="form-error">{submitError}</p>
			{/if}
			<pre>{summary}</pre>
			<div class="cta-row" style="margin-top: 1rem;">
				<button class="btn btn-primary" type="button" onclick={copySummary}>
					{copied ? 'Copied' : 'Copy Quote Details'}
				</button>
				{#if mailtoHref}
					<a class="btn btn-secondary" href={mailtoHref}>Email quote details</a>
				{/if}
				<button
					class="btn btn-secondary"
					type="button"
					onclick={() => {
						submitted = false;
						copied = false;
					}}>Edit request</button
				>
			</div>
		</div>
	{:else}
		<form class="form" onsubmit={onSubmit} novalidate>
			{#if errors.length > 0}
				<div class="form-error" role="alert" tabindex="-1" bind:this={errorBox}>
					<p>Please fix the following before requesting a quote:</p>
					{#each errors as error (error)}
						<p>{error}</p>
					{/each}
				</div>
			{/if}
			<div class="field">
				<label for="name">Name</label>
				<input
					id="name"
					name="name"
					autocomplete="name"
					bind:value={form.name}
					required
					aria-invalid={errors.some((error) => error.includes('name'))}
				/>
			</div>
			<div class="field">
				<label for="contact">Preferred contact (email or phone)</label>
				<input
					id="contact"
					name="contact"
					autocomplete="on"
					bind:value={form.contact}
					required
					aria-invalid={errors.some((error) => error.includes('email address or phone'))}
				/>
			</div>
			<div class="field">
				<label for="area">City / area</label>
				<select
					id="area"
					name="area"
					bind:value={form.area}
					required
					aria-invalid={errors.some((error) => error.includes('city or area'))}
				>
					<option value="">Select an area</option>
					{#each quoteAreas as area (area)}
						<option value={area}>{area}</option>
					{/each}
				</select>
			</div>
			<div class="field">
				<label for="vehicle">Vehicle year / make / model</label>
				<input
					id="vehicle"
					name="vehicle"
					bind:value={form.vehicle}
					required
					aria-invalid={errors.some((error) => error.includes('vehicle'))}
				/>
			</div>
			<fieldset class="fieldset">
				<legend>Services needed</legend>
				<div class="check-grid">
					{#each services as service (service.slug)}
						<label class="check">
							<input
								type="checkbox"
								name="services"
								value={service.slug}
								checked={form.services.includes(service.slug)}
								onchange={(event) =>
									toggleService(service.slug, (event.currentTarget as HTMLInputElement).checked)}
							/>
							<span>{service.name}</span>
						</label>
					{/each}
				</div>
			</fieldset>
			<div class="field">
				<label for="kit">Kit status</label>
				<select
					id="kit"
					name="kit"
					bind:value={form.kitStatus}
					required
					aria-invalid={errors.some((error) => error.includes('kit option'))}
				>
					<option value="">Select kit status</option>
					{#each kitOptions as option (option)}
						<option value={option}>{option}</option>
					{/each}
				</select>
			</div>
			<div class="field">
				<label for="garage">Enclosed garage available</label>
				<select
					id="garage"
					name="garage"
					bind:value={form.garage}
					required
					aria-invalid={errors.some((error) => error.includes('enclosed garage'))}
				>
					<option value="">Select garage availability</option>
					{#each garageOptions as option (option)}
						<option value={option}>{option}</option>
					{/each}
				</select>
			</div>
			<div class="field">
				<label for="notes">Notes</label>
				<textarea id="notes" name="notes" bind:value={form.notes}></textarea>
			</div>
			<button class="btn btn-primary" type="submit" disabled={sending}>
				{sending ? 'Sending…' : 'Request a Quote'}
			</button>
		</form>
	{/if}
</section>
