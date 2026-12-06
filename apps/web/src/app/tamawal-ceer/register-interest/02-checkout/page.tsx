'use client';
import { useState } from 'react';
import RiCheckout from '../../_screens/register-interest/RiCheckout';
import RiCheckoutPayment from '../../_screens/register-interest/RiCheckoutPayment';
import RiReservationPaid from '../../_screens/register-interest/RiReservationPaid';
import RiPreliminarySearch from '../../_screens/register-interest/RiPreliminarySearch';

type Panel = 'verify' | 'payment' | 'paid';

export default function Page() {
  const [panel, setPanel] = useState<Panel>('verify');
  const [overlay, setOverlay] = useState(false);

  return (
    <div style={{position:'relative'}}>
      {panel === 'verify'  && <RiCheckout        onContinue={() => setPanel('payment')} />}
      {panel === 'payment' && <RiCheckoutPayment  onContinue={() => setPanel('paid')} />}
      {panel === 'paid'    && <RiReservationPaid  onExplore={() => setOverlay(true)} />}

      {/* Preliminary search — slides in from right */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        transform: overlay ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        overflowY: 'auto',
      }}>
        <RiPreliminarySearch onClose={() => setOverlay(false)} />
      </div>
    </div>
  );
}
