'use client';

import { useEffect, useRef, useState } from 'react';
import TamawalCeerShell from './TamawalCeerShell';
import { FlowNavProvider } from './FlowLink';
import { CloseConfirmPopup } from './RegisterInterestFlow';
import { DpExploreEstimateAfterContent } from '../_screens/down-payment/DpExploreEstimateAfter';
import { DpOffersAfterContent } from '../_screens/down-payment/DpOffersAfter';
import { DpOfferDetailsAfterContent } from '../_screens/down-payment/DpOfferDetailsAfter';
import { DpCompareAfterContent } from '../_screens/down-payment/DpCompareAfter';
import { DpRegisterInterestContent } from '../_screens/down-payment/DpRegisterInterest';
import { DpSuccessContent } from '../_screens/down-payment/DpSuccess';

type Step = 'estimate' | 'offers' | 'details' | 'compare' | 'register' | 'success';

const BASE = '/tamawal-ceer/down-payment/';

// Standalone routes of the after-down-payment flow, mapped to overlay steps
const ROUTE_STEPS: Record<string, Step> = {
  [`${BASE}05-explore-estimate`]: 'estimate',
  [`${BASE}05-indicative-offers`]: 'offers',
  [`${BASE}05-offer-details`]: 'details',
  [`${BASE}05-compare-offers`]: 'compare',
  [`${BASE}06-register-interest`]: 'register',
  [`${BASE}06-success`]: 'success',
};

/** "Explore with Tamawal" after the down payment, run as steps inside one overlay */
export default function DownPaymentFlowAfter({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<Step>('estimate');
  const [showConfirm, setShowConfirm] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    rootRef.current?.parentElement?.scrollTo({ top: 0 });
  }, [step]);

  const nav = (href: string) => {
    if (href === `${BASE}thank-you`) { onClose(); return true; }
    const next = ROUTE_STEPS[href];
    if (next) { setStep(next); return true; }
    return false;
  };

  return (
    <>
      <div ref={rootRef} data-n="D" className="ceer-fade-in" style={{width:"100%",minHeight:"100vh",position:"relative",backgroundColor:"rgba(0,0,0,0.4)",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
        <FlowNavProvider nav={nav}>
          <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/286-26480.svg" onClose={() => setShowConfirm(true)} minHeight>
            {step === 'estimate' && <DpExploreEstimateAfterContent />}
            {step === 'offers' && <DpOffersAfterContent />}
            {step === 'details' && <DpOfferDetailsAfterContent />}
            {step === 'compare' && <DpCompareAfterContent />}
            {step === 'register' && <DpRegisterInterestContent />}
            {step === 'success' && <DpSuccessContent />}
          </TamawalCeerShell>
        </FlowNavProvider>
      </div>
      {showConfirm && (
        <CloseConfirmPopup
          onContinue={() => setShowConfirm(false)}
          onClose={() => { setShowConfirm(false); onClose(); }}
        />
      )}
    </>
  );
}
