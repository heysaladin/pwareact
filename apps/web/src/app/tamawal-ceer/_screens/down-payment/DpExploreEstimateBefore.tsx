'use client';

import Link from 'next/link';
import TamawalCeerShell from '../../_components/TamawalCeerShell';
import PreliminarySearchFields, { usePreliminarySearch, type PreliminarySearchAssets } from '../../_components/PreliminarySearchForm';

const ASSETS: PreliminarySearchAssets = {
  salaryNotch: "/tamawal-ceer/svg/I286-25774-32-1635.svg",
  salarySar: "/tamawal-ceer/svg/I286-25774-105-32291.svg",
  bankNotch: "/tamawal-ceer/svg/I286-25775-32-1659.svg",
  bankDown: "/tamawal-ceer/svg/I286-25775-32-1654.svg",
  commitNotch: "/tamawal-ceer/svg/I286-25777-32-1635.svg",
  commitSar: "/tamawal-ceer/svg/I286-25777-105-32291.svg",
  productNotch: "/tamawal-ceer/svg/I286-25778-32-1659.svg",
  productDown: "/tamawal-ceer/svg/I286-25778-32-1654.svg",
  downSar: "/tamawal-ceer/svg/I286-25779-32-1972.svg",
  balloonSar: "/tamawal-ceer/svg/I286-25780-32-1972.svg",
  termNotches: [
    "/tamawal-ceer/svg/I286-25784-32-1604.svg",
    "/tamawal-ceer/svg/I286-25785-32-1604.svg",
    "/tamawal-ceer/svg/I286-25786-32-1604.svg"
  ],
  rowSars: [
    "/tamawal-ceer/svg/I286-25791-32-2054.svg",
    "/tamawal-ceer/svg/I286-25792-32-2054.svg",
    "/tamawal-ceer/svg/I286-25793-32-2054.svg",
    "/tamawal-ceer/svg/I286-25794-32-2054.svg",
    "/tamawal-ceer/svg/I286-25795-32-2054.svg",
    "/tamawal-ceer/svg/I286-25796-32-2054.svg"
  ],
  totalSar: "/tamawal-ceer/svg/I286-25797-32-2066.svg",
  monthlySar: "/tamawal-ceer/svg/I286-25798-32-2475.svg"
};

// Generated from Figma node 286:25766 (DP · Explore estimate — before down payment (no register))
export default function DpExploreEstimateBefore() {
  const form = usePreliminarySearch();
  return (
    <div data-n="DP · Explore estimate — before down payment (no register)" style={{width:1440,minHeight:960,position:"relative",backgroundColor:"#3E4551",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
      <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/286-25768.svg" backHref="/tamawal-ceer/down-payment/review-order">
          <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:16,alignItems:"center",padding:"16px 20px 16px 20px"}}>
            <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/I286-25770-32-1875.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
          </div>
          <div data-n="Body" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:30,alignItems:"flex-start",padding:"40px 32px 40px 32px",boxSizing:"border-box"}}>
            <div data-n="Reminder · down payment not paid" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"rgba(227,163,59,0.1)",borderLeft:"3px solid #E3A33B",boxSizing:"border-box",overflow:"hidden",display:"flex",gap:14,alignItems:"center",padding:"12px 16px 12px 16px"}}>
              <p data-n="Your down payment is not paid yet. This estimate does not replace the payment. Your VIN is still held by the timer: close this window in time to pay." style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"normal",color:"#E3A33B"}}>Your down payment is not paid yet.<span style={{color:"#DADADA"}}> This estimate does not replace the payment. Your VIN is still held by the timer: close this window in time to pay.</span></p>
              <div data-n="Timer chip" style={{flexShrink:0,position:"relative",backgroundColor:"#F28C28",overflow:"hidden",display:"flex",alignItems:"flex-start",padding:"5px 10px 5px 10px",boxSizing:"border-box"}}>
                <p data-n="VIN held · 27:40 left" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"normal",letterSpacing:"0.04em",color:"#0F1C22",textTransform:"uppercase",whiteSpace:"nowrap"}}>VIN held · 27:40 left</p>
              </div>
            </div>
            <PreliminarySearchFields form={form} assets={ASSETS} />
          </div>
          <div data-n="Footer" style={{width:1078,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"24px 32px 24px 32px"}}>
            <p data-n="Disclaimer" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Your information is encrypted and never shared without your consent.</p>
            <div data-n="Actions" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
              <Link onClick={(e) => { if (!form.validate()) e.preventDefault(); }} href="/tamawal-ceer/down-payment/03-indicative-offers" data-n="Primary" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                  <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                  <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                  <img alt="" data-n="notch" src="/tamawal-ceer/svg/I286-25799-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                  <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                  <img alt="" data-n="notch" src="/tamawal-ceer/svg/I286-25799-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                </div>
                <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                  <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>View indicative offers</p>
                </div>
                <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I286-25799-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
              </Link>
            </div>
          </div>
          <div data-n="Connector anchor (right)" style={{position:"absolute",left:1077,top:1271.5,width:2,height:2}} />
      </TamawalCeerShell>
    </div>
  );
}
