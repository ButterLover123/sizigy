import { garageOptions, kitOptions, quoteAreas, services } from '#lib/content.js';

export type QuotePayload = {
	name: string;
	contact: string;
	area: string;
	vehicle: string;
	services: string[];
	kitStatus: string;
	garage: string;
	notes: string;
};

export function emptyQuote(): QuotePayload {
	return {
		name: '',
		contact: '',
		area: '',
		vehicle: '',
		services: [],
		kitStatus: '',
		garage: '',
		notes: ''
	};
}

export function validateQuote(payload: QuotePayload): string[] {
	const errors: string[] = [];
	if (!payload.name.trim()) errors.push('Enter your name.');
	if (!payload.contact.trim()) errors.push('Enter an email address or phone number.');
	if (!quoteAreas.includes(payload.area as (typeof quoteAreas)[number])) {
		errors.push('Choose a city or area.');
	}
	if (!payload.vehicle.trim()) errors.push('Enter the vehicle year, make, and model.');
	if (payload.services.length === 0) errors.push('Select at least one service.');
	if (!kitOptions.includes(payload.kitStatus as (typeof kitOptions)[number])) {
		errors.push('Choose a kit option.');
	}
	if (!garageOptions.includes(payload.garage as (typeof garageOptions)[number])) {
		errors.push('Tell us whether an enclosed garage is available.');
	}
	return errors;
}

export function formatQuote(payload: QuotePayload): string {
	const serviceNames = payload.services
		.map((slug) => services.find((service) => service.slug === slug)?.name ?? slug)
		.join(', ');

	return [
		'Sizigy PEVU quote request',
		`Name: ${payload.name.trim()}`,
		`Preferred contact: ${payload.contact.trim()}`,
		`City/area: ${payload.area}`,
		`Vehicle: ${payload.vehicle.trim()}`,
		`Services: ${serviceNames}`,
		`Kit status: ${payload.kitStatus}`,
		`Enclosed garage: ${payload.garage}`,
		`Notes: ${payload.notes.trim() || 'None'}`
	].join('\n');
}
