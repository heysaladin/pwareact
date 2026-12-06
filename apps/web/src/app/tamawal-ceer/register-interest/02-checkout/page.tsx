'use client';
import { useState } from 'react';
import { useGlobalSettings } from '@/contexts/GlobalSettingsContext';
import RiCheckout from '../../_screens/register-interest/RiCheckout';
import RiCheckoutPayment from '../../_screens/register-interest/RiCheckoutPayment';
import RiReservationPaid from '../../_screens/register-interest/RiReservationPaid';
import RegisterInterestFlow from '../../_components/RegisterInterestFlow';

type Panel = 'verify' | 'payment' | 'paid';

export default function Page() {
  const [panel, setPanel] = useState<Panel>('verify');
  const [overlay, setOverlay] = useState(false);
  const { updateSettings } = useGlobalSettings();

  return (
    <div style={{position:'relative'}}>
      {panel === 'verify'  && <RiCheckout        onContinue={() => setPanel('payment')} />}
      {panel === 'payment' && <RiCheckoutPayment  onContinue={() => { updateSettings({ rsvPaymentPaid: true }); setPanel('paid'); }} />}
      {panel === 'paid'    && <RiReservationPaid  onExplore={() => setOverlay(true)} />}

      {/* Preliminary search — slides in from right */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        opacity: overlay ? 1 : 0,
        pointerEvents: overlay ? 'auto' : 'none',
        transition: 'opacity 0.3s ease',
        backdropFilter: 'blur(8px)',
        backgroundColor: 'rgba(0,0,0,0.3)',
        overflow: 'hidden',
      }}>
        <div style={{overflowY: 'auto', height: '100%'}}>
          <RegisterInterestFlow onClose={() => setOverlay(false)} />
        </div>
      </div>
    </div>
  );
}
