import type { Product } from '../../types';
import { apiEnabled, apiGet } from './client';
import { mockProducts } from './mocks';

export async function getProducts(): Promise<Product[]> {
	if (apiEnabled()) {
		return apiGet<Product[]>('/products');
	}
	return mockProducts;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
	const products = await getProducts();
	return products.find((product) => product.slug === slug);
}

export async function getProductsByCategory(slug: Product['category']): Promise<Product[]> {
	const products = await getProducts();
	return products.filter((product) => product.category === slug);
}
