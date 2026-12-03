import type { Workshop } from '../../types';
import { apiEnabled, apiGet } from './client';
import { mockWorkshops } from './mocks';

export async function getWorkshops(): Promise<Workshop[]> {
	if (apiEnabled()) {
		return apiGet<Workshop[]>('/workshops');
	}
	return mockWorkshops;
}

export async function getWorkshopBySlug(slug: string): Promise<Workshop | undefined> {
	const workshops = await getWorkshops();
	return workshops.find((workshop) => workshop.slug === slug);
}
