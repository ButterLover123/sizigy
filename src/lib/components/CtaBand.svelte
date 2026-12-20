<script lang="ts">
	let {
		title = 'Ready for a cleaner lighting install?',
		text = 'Tell us about the vehicle, the lighting you want, and where you are in Lawrence, Topeka, or the Kansas City Metro. We will follow up with a quote.'
	}: {
		title?: string;
		text?: string;
	} = $props();
</script>

<section class="cta-band wrap">
	<h2>{title}</h2>
	<p>{text}</p>
	<div class="cta-row">
		<a class="btn btn-primary" href="/quote">Request a Quote</a>
		<a class="btn btn-secondary" href="/faq">Read the FAQ</a>
	</div>
</section>
