'use client';
import Link from 'next/link';
import { useState } from 'react';
import TamawalCeerShell from '../../_components/TamawalCeerShell';
import PreliminarySearchFields, { usePreliminarySearch, type PreliminarySearchAssets } from '../../_components/PreliminarySearchForm';

const ASSETS: PreliminarySearchAssets = {
  salaryNotch: "/tamawal-ceer/svg/I261-71941-32-1635.svg",
  salarySar: "/tamawal-ceer/svg/I261-71941-105-32291.svg",
  bankNotch: "/tamawal-ceer/svg/I261-71942-32-1659.svg",
  bankDown: "/tamawal-ceer/svg/I261-71942-32-1654.svg",
  commitNotch: "/tamawal-ceer/svg/I261-71944-32-1635.svg",
  commitSar: "/tamawal-ceer/svg/I261-71944-105-32291.svg",
  productNotch: "/tamawal-ceer/svg/I261-71945-32-1659.svg",
  productDown: "/tamawal-ceer/svg/I261-71945-32-1654.svg",
  downSar: "/tamawal-ceer/svg/I261-71946-32-1972.svg",
  balloonSar: "/tamawal-ceer/svg/I261-71947-32-1972.svg",
  termNotches: [
    "/tamawal-ceer/svg/I261-71951-32-1604.svg",
    "/tamawal-ceer/svg/I261-71952-32-1604.svg",
    "/tamawal-ceer/svg/I261-71953-32-1604.svg"
  ],
  rowSars: [
    "/tamawal-ceer/svg/I261-71958-32-2054.svg",
    "/tamawal-ceer/svg/I261-71959-32-2054.svg",
    "/tamawal-ceer/svg/I261-71960-32-2054.svg",
    "/tamawal-ceer/svg/I261-71961-32-2054.svg",
    "/tamawal-ceer/svg/I261-71962-32-2054.svg",
    "/tamawal-ceer/svg/I261-71963-32-2054.svg"
  ],
  totalSar: "/tamawal-ceer/svg/I261-71964-32-2066.svg",
  monthlySar: "/tamawal-ceer/svg/I261-71965-32-2475.svg"
};

export function RiPreliminarySearchContent({ onNext }: { onNext?: () => void }) {
  const form = usePreliminarySearch();
  return (
    <>
      <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:16,alignItems:"center",padding:"16px 20px 16px 20px"}}>
        <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/I261-71937-32-1875.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
      </div>
      <div data-n="Body" style={{width:"100%",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:30,alignItems:"flex-start",padding:"40px 32px 40px 32px",boxSizing:"border-box"}}>
        <PreliminarySearchFields form={form} assets={ASSETS} />
      </div>
      <div data-n="Footer" style={{width:"100%",position:"sticky",bottom:0,borderTop:"1px solid rgba(189,189,189,0.2)",backgroundColor:"#07141A",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"24px 32px 24px 32px",zIndex:201}}>
        <p data-n="Disclaimer" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Your information is encrypted and never shared without your consent.</p>
        <div data-n="Actions" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
          {onNext ? (
            <a data-n="Primary" onClick={() => { if (form.validate()) onNext(); }} style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71966-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71966-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>View indicative offers</p>
              </div>
              <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-71966-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            </a>
          ) : (
            <Link onClick={(e) => { if (!form.validate()) e.preventDefault(); }} href="/tamawal-ceer/register-interest/04-indicative-offers" data-n="Primary" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71966-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71966-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>View indicative offers</p>
              </div>
              <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-71966-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            </Link>
          )}
        </div>
      </div>
      <div data-n="Connector anchor (right)" style={{position:"absolute",left:1077,top:1188.5,width:2,height:2}} />
    </>
  );
}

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

// Generated from Figma node 261:71933 (D)
export default function RiPreliminarySearch({ onClose }: { onClose?: () => void }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleCloseClick = () => {
    if (onClose) setShowConfirm(true);
  };

  return (
    <>
    <div data-n="D" className="ceer-slide-in-right" style={{width:"100%",minHeight:"100vh",position:"relative",backgroundColor:"transparent",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
      <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/261-71935.svg" onClose={onClose ? handleCloseClick : undefined} backHref={!onClose ? "/tamawal-ceer/register-interest/02-reservation-paid" : undefined} minHeight={true}>
          <RiPreliminarySearchContent />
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
