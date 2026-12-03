export type CartItem = {
	slug: string;
	quantity: number;
};

const KEY = 'rs-panier';

function isItem(value: unknown): value is CartItem {
	if (!value || typeof value !== 'object') return false;
	const item = value as CartItem;
	return typeof item.slug === 'string' && Number.isInteger(item.quantity) && item.quantity > 0;
}

export function readCart(): CartItem[] {
	if (typeof window === 'undefined') return [];
	try {
		const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? '[]');
		return Array.isArray(parsed) ? parsed.filter(isItem) : [];
	} catch {
		return [];
	}
}

export function writeCart(items: CartItem[]): void {
	window.localStorage.setItem(KEY, JSON.stringify(items));
	window.dispatchEvent(new CustomEvent('rs-cart'));
}

export function addToCart(slug: string, quantity = 1): void {
	const items = readCart();
	const existing = items.find((item) => item.slug === slug);
	if (existing) existing.quantity += quantity;
	else items.push({ slug, quantity });
	writeCart(items);
}

export function setQuantity(slug: string, quantity: number): void {
	if (quantity <= 0) writeCart(readCart().filter((item) => item.slug !== slug));
	else
		writeCart(
			readCart().map((item) => (item.slug === slug ? { ...item, quantity } : item)),
		);
}

export function cartCount(items = readCart()): number {
	return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function formatPrice(amount: number): string {
	return new Intl.NumberFormat('fr-CH', {
		style: 'currency',
		currency: 'CHF',
		minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
	}).format(amount);
}
