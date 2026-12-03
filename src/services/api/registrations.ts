import type { OrderConfirmation, WorkshopRegistrationPayload } from '../../types';
import { apiEnabled, apiPost } from './client';

export async function submitWorkshopRegistration(
	payload: WorkshopRegistrationPayload,
): Promise<OrderConfirmation> {
	if (apiEnabled()) {
		return apiPost<OrderConfirmation>('/workshop-registrations', payload);
	}
	return { id: Date.now(), status: 'recorded' };
}
