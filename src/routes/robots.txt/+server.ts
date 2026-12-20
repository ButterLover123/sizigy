import { absoluteUrl } from '#lib/site-config.js';

export const prerender = true;

const bots = ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];

export function GET() {
	const body = [
		'User-agent: *',
		'Allow: /',
		'',
		...bots.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
		`Sitemap: ${absoluteUrl('/sitemap.xml')}`,
		''
	].join('\n');

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8'
		}
	});
}
