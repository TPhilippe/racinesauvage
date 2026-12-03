export type Currency = 'CHF';

export type ProductCategorySlug = 'legumes' | 'miel' | 'gentiane';

export type Product = {
	id: number;
	slug: string;
	name: string;
	category: ProductCategorySlug;
	description: string;
	price: number | null;
	currency: Currency;
	unit: string;
	inStock: boolean;
	image?: string;
	highlights: string[];
};

export type Category = {
	id: number;
	slug: ProductCategorySlug;
	name: string;
	description: string;
};

export type Workshop = {
	id: number;
	slug: string;
	title: string;
	summary: string;
	body: string;
	duration: string;
	season: string;
	capacity: number;
	price: number | null;
	currency: Currency;
};

export type OrderPayload = {
	email: string;
	items: { productId: number; quantity: number }[];
	note?: string;
};

export type WorkshopRegistrationPayload = {
	workshopId: number;
	name: string;
	email: string;
	participants: number;
	message?: string;
};

export type OrderConfirmation = {
	id: number;
	status: string;
};

export type FarmValue = {
	title: string;
	body: string;
};

export type TimelineEvent = {
	year: string;
	title: string;
	body: string;
};

export type GalleryItem = {
	id: string;
	title: string;
	caption: string;
	tone: 'forest' | 'sage' | 'brown' | 'beige';
};
