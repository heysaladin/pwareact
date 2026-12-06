'use client';

import { useGlobalSettings } from '@/contexts/GlobalSettingsContext';

/**
 * Offer action in the down-payment flows: until the down payment is paid the
 * customer is sent to pay it; afterwards they can register interest.
 */
export function useDpAction() {
  const { settings } = useGlobalSettings();
  return settings.dpPaymentPaid
    ? { label: 'Register interest', href: '/tamawal-ceer/down-payment/06-register-interest' }
    : { label: 'Pay down payment', href: '/tamawal-ceer/down-payment/review-order' };
}
