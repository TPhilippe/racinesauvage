import type { OrderConfirmation, OrderPayload } from '../../types';
import { apiEnabled, apiPost } from './client';

export async function submitOrder(payload: OrderPayload): Promise<OrderConfirmation> {
	if (apiEnabled()) {
		return apiPost<OrderConfirmation>('/orders', payload);
	}
	return { id: Date.now(), status: 'recorded' };
}
