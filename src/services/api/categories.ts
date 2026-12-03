import type { Category } from '../../types';
import { apiEnabled, apiGet } from './client';
import { mockCategories } from './mocks';

export async function getCategories(): Promise<Category[]> {
	if (apiEnabled()) {
		return apiGet<Category[]>('/categories');
	}
	return mockCategories;
}
