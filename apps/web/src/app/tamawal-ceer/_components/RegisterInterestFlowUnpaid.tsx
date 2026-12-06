'use client';
import { useState } from 'react';
import TamawalCeerShell from './TamawalCeerShell';
import { RiPreliminarySearchUnpaidContent } from '../_screens/register-interest/RiPreliminarySearchUnpaid';
import { RiIndicativeOffersUnpaidContent } from '../_screens/register-interest/RiIndicativeOffersUnpaid';
import { RiOfferDetailsUnpaidContent } from '../_screens/register-interest/RiOfferDetailsUnpaid';
import { RiCompareOffersUnpaidContent } from '../_screens/register-interest/RiCompareOffersUnpaid';
import { RiRegisterInterestContent } from '../_screens/register-interest/RiRegisterInterest';
import { RiSuccessContent } from '../_screens/register-interest/RiSuccess';

type Step = 'preliminary-search' | 'indicative-offers' | 'offer-details' | 'compare-offers' | 'register-interest' | 'success';

function CloseConfirmPopup({ onContinue, onClose }: { onContinue: () => void; onClose: () => void }) {
  return (
    <div style={{position:"fixed",inset:0,zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"rgba(0,0,0,0.6)"}}>
      <div data-n="Container" style={{width:640,backgroundColor:"#07141A",display:"flex",flexDirection:"column",gap:40,alignItems:"center",justifyContent:"center",padding:64,boxSizing:"border-box",position:"relative"}}>
        <img alt="" src="/tamawal-ceer/svg/close-confirm-info.svg" style={{width:56,height:56,flexShrink:0,display:"block"}} />
        <div style={{display:"flex",flexDirection:"column",gap:24,alignItems:"center",width:"100%"}}>
          <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:32,lineHeight:"normal",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>WARNING</p>
          <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"24px",color:"rgba(189,189,189,0.6)",textAlign:"center",width:"100%"}}>Are you sure you want to exit and leave all the search configurations and results of this offer?</p>
        </div>
        <div style={{display:"flex",gap:20,alignItems:"center",justifyContent:"center",width:490}}>
          <div onClick={onContinue} style={{cursor:"pointer",width:155,height:53,position:"relative",flexShrink:0}}>
            <img alt="" src="/tamawal-ceer/png/close-confirm-btn-continue.png" style={{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",maxWidth:"none",objectFit:"cover"}} />
            <p style={{margin:0,position:"absolute",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"normal",color:"#1D2D33",textTransform:"uppercase",whiteSpace:"nowrap",left:"50%",top:"50%",transform:"translate(-50%,-50%)"}}>CONTINUE</p>
          </div>
          <div onClick={onClose} style={{cursor:"pointer",width:189,height:50,position:"relative",flexShrink:0}}>
            <img alt="" src="/tamawal-ceer/png/close-confirm-btn-close.png" style={{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",maxWidth:"none",objectFit:"cover"}} />
            <p style={{margin:0,position:"absolute",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"normal",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap",left:"50%",top:"50%",transform:"translate(-50%,-50%)"}}>CLOSE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterInterestFlowUnpaid({ onClose }: { onClose?: () => void }) {
  const [step, setStep] = useState<Step>('preliminary-search');
  const [showConfirm, setShowConfirm] = useState(false);
  const go = (s: Step) => () => setStep(s);

  const handleClose = () => {
    if (onClose) setShowConfirm(true);
  };

  return (
    <>
      <div data-n="D" className="ceer-fade-in" style={{width:"100%",minHeight:"100vh",position:"relative",backgroundColor:"rgba(0,0,0,0.4)",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
        <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/261-71974.svg" onClose={onClose ? handleClose : undefined} minHeight>
          {step === 'preliminary-search' && <RiPreliminarySearchUnpaidContent onNext={go('indicative-offers')} />}
          {step === 'indicative-offers' && <RiIndicativeOffersUnpaidContent onBack={go('preliminary-search')} onOfferDetails={go('offer-details')} onCompare={go('compare-offers')} onCompleteReservation={onClose} onRegisterInterest={go('register-interest')} />}
          {step === 'offer-details' && <RiOfferDetailsUnpaidContent onBack={go('indicative-offers')} onCompleteReservation={onClose} onRegisterInterest={go('register-interest')} />}
          {step === 'compare-offers' && <RiCompareOffersUnpaidContent onBack={go('indicative-offers')} onCompleteReservation={onClose} onRegisterInterest={go('register-interest')} />}
          {step === 'register-interest' && <RiRegisterInterestContent onBack={go('indicative-offers')} onSubmit={go('success')} />}
          {step === 'success' && <RiSuccessContent onClose={onClose} />}
        </TamawalCeerShell>
      </div>
      {showConfirm && (
        <CloseConfirmPopup
          onContinue={() => setShowConfirm(false)}
          onClose={() => { setShowConfirm(false); onClose?.(); }}
        />
      )}
    </>
  );
}
