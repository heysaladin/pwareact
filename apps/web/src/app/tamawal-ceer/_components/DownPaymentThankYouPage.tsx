'use client';

import { useState } from 'react';
import { FlowNavProvider } from './FlowLink';
import DownPaymentFlowAfter from './DownPaymentFlowAfter';
import DpThankYou from '../_screens/down-payment/DpThankYou';

/** Thank-you page: "Explore" opens the after-down-payment flow in an overlay */
export default function DownPaymentThankYouPage() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{position:'relative'}}>
      <FlowNavProvider nav={href => (href === '/tamawal-ceer/down-payment/05-explore-estimate' ? (setOpen(true), true) : false)}>
        <DpThankYou />
      </FlowNavProvider>

      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 0.3s ease',
        backdropFilter: 'blur(8px)',
        backgroundColor: 'rgba(0,0,0,0.3)',
        overflow: 'hidden',
      }}>
        <div style={{overflowY: 'auto', height: '100%'}}>
          {open && <DownPaymentFlowAfter onClose={() => setOpen(false)} />}
        </div>
      </div>
    </div>
  );
}
