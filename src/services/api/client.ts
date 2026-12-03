const base = import.meta.env.PUBLIC_API_URL?.replace(/\/$/, '') ?? '';

export function apiEnabled(): boolean {
	return Boolean(base);
}

export async function apiGet<T>(path: string): Promise<T> {
	if (!base) {
		throw new Error('PUBLIC_API_URL n’est pas défini.');
	}
	const response = await fetch(`${base}${path}`);
	if (!response.ok) {
		throw new Error(`API ${path}: ${response.status}`);
	}
	return response.json() as Promise<T>;
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
	if (!base) {
		throw new Error('PUBLIC_API_URL n’est pas défini.');
	}
	const response = await fetch(`${base}${path}`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
	if (!response.ok) {
		throw new Error(`API ${path}: ${response.status}`);
	}
	return response.json() as Promise<T>;
}
