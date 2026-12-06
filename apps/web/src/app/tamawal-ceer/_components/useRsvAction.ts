'use client';

import { useGlobalSettings } from '@/contexts/GlobalSettingsContext';

/**
 * Offer action in the register-interest flows: until the reservation fee is paid
 * the customer goes back to complete the reservation; afterwards they can
 * register interest.
 */
export function useRsvAction() {
  const { settings } = useGlobalSettings();
  const paid = settings.rsvPaymentPaid;
  return { paid, label: paid ? 'Register interest' : 'Complete Reservation' };
}
