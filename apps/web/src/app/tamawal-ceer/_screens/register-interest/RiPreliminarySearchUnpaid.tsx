'use client';

import Link from 'next/link';
import TamawalCeerShell from '../../_components/TamawalCeerShell';
import PreliminarySearchFields, { usePreliminarySearch, type PreliminarySearchAssets } from '../../_components/PreliminarySearchForm';

const ASSETS: PreliminarySearchAssets = {
  salaryNotch: "/tamawal-ceer/svg/I261-71980-32-1635.svg",
  salarySar: "/tamawal-ceer/svg/I261-71980-105-32291.svg",
  bankNotch: "/tamawal-ceer/svg/I261-71981-32-1659.svg",
  bankDown: "/tamawal-ceer/svg/I261-71981-32-1654.svg",
  commitNotch: "/tamawal-ceer/svg/I261-71983-32-1635.svg",
  commitSar: "/tamawal-ceer/svg/I261-71983-105-32291.svg",
  productNotch: "/tamawal-ceer/svg/I261-71984-32-1659.svg",
  productDown: "/tamawal-ceer/svg/I261-71984-32-1654.svg",
  downSar: "/tamawal-ceer/svg/I261-71985-32-1972.svg",
  balloonSar: "/tamawal-ceer/svg/I261-71986-32-1972.svg",
  termNotches: [
    "/tamawal-ceer/svg/I261-71990-32-1604.svg",
    "/tamawal-ceer/svg/I261-71991-32-1604.svg",
    "/tamawal-ceer/svg/I261-71992-32-1604.svg",
    "/tamawal-ceer/svg/I261-71990-32-1604.svg"
  ],
  rowSars: [
    "/tamawal-ceer/svg/I261-71997-32-2054.svg",
    "/tamawal-ceer/svg/I261-71998-32-2054.svg",
    "/tamawal-ceer/svg/I261-71999-32-2054.svg",
    "/tamawal-ceer/svg/I261-72000-32-2054.svg",
    "/tamawal-ceer/svg/I261-72001-32-2054.svg",
    "/tamawal-ceer/svg/I261-72002-32-2054.svg"
  ],
  totalSar: "/tamawal-ceer/svg/I261-72003-32-2066.svg",
  monthlySar: "/tamawal-ceer/svg/I261-72004-32-2475.svg"
};


export function RiPreliminarySearchUnpaidContent({ onNext }: { onNext?: () => void }) {
  const form = usePreliminarySearch();
  return (
    <>
          <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:16,alignItems:"center",padding:"16px 20px 16px 20px"}}>
            <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/I261-71976-32-1875.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
          </div>
          <div data-n="Body" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:30,alignItems:"flex-start",padding:"40px 32px 40px 32px",boxSizing:"border-box"}}>
            <PreliminarySearchFields form={form} assets={ASSETS} />
          </div>
          <div data-n="Footer" style={{width:1078,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"24px 32px 24px 32px"}}>
            <p data-n="Disclaimer" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Your information is encrypted and never shared without your consent.</p>
            <div data-n="Actions" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
              {onNext ? (
                <a data-n="Primary" onClick={() => { if (form.validate()) onNext(); }} style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                    <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                    <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72005-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                    <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72005-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                  </div>
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>View indicative offers</p>
                  </div>
                  <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72005-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                </a>
              ) : (
                <Link onClick={(e) => { if (!form.validate()) e.preventDefault(); }} href="/tamawal-ceer/register-interest/04-indicative-offers-unpaid" data-n="Primary" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                    <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                    <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72005-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                    <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72005-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                  </div>
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>View indicative offers</p>
                  </div>
                  <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72005-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                </Link>
              )}
            </div>
          </div>
          <div data-n="Connector anchor (right)" style={{position:"absolute",left:1077,top:1188.5,width:2,height:2}} />
    </>
  );
}

export default function RiPreliminarySearchUnpaid({ onClose }: { onClose?: () => void }) {
  return (
    <div data-n="D" className="ceer-slide-in-right" style={{width:1440,minHeight:960,position:"relative",backgroundColor:"transparent",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
      <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/261-71974.svg" onClose={onClose} backHref={!onClose ? "/tamawal-ceer/register-interest/02-checkout" : undefined}>
          <RiPreliminarySearchUnpaidContent />
      </TamawalCeerShell>
    </div>
  );
}
