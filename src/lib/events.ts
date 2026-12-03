import type { CollectionEntry } from 'astro:content';

const zurich: Intl.DateTimeFormatOptions = { timeZone: 'Europe/Zurich' };

function dateKey(date: Date) {
	return new Intl.DateTimeFormat('en-CA', { ...zurich, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

function part(date: Date, options: Intl.DateTimeFormatOptions) {
	return new Intl.DateTimeFormat('fr-CH', { ...zurich, ...options }).format(date);
}

export function isUpcoming(entry: CollectionEntry<'events'>, now = new Date()) {
	const end = entry.data.endDate ?? entry.data.date;
	return dateKey(end) >= dateKey(now);
}

export function upcomingEvents(entries: CollectionEntry<'events'>[], now = new Date()) {
	return entries
		.filter((entry) => isUpcoming(entry, now))
		.sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
}

export function formatEventDate(start: Date, end?: Date) {
	if (!end || dateKey(start) === dateKey(end)) {
		return part(start, { day: 'numeric', month: 'long', year: 'numeric' });
	}

	const sameYear = part(start, { year: 'numeric' }) === part(end, { year: 'numeric' });
	const sameMonth = sameYear && part(start, { month: 'long' }) === part(end, { month: 'long' });

	if (sameMonth) {
		return `${part(start, { day: 'numeric' })}–${part(end, { day: 'numeric', month: 'long', year: 'numeric' })}`;
	}

	if (sameYear) {
		return `${part(start, { day: 'numeric', month: 'long' })} – ${part(end, { day: 'numeric', month: 'long', year: 'numeric' })}`;
	}

	return `${part(start, { day: 'numeric', month: 'long', year: 'numeric' })} – ${part(end, { day: 'numeric', month: 'long', year: 'numeric' })}`;
}
