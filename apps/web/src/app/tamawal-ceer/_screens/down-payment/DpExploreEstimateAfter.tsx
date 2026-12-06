'use client';

import FlowLink from '../../_components/FlowLink';
import TamawalCeerShell from '../../_components/TamawalCeerShell';
import PreliminarySearchFields, { usePreliminarySearch, type PreliminarySearchAssets } from '../../_components/PreliminarySearchForm';

const ASSETS: PreliminarySearchAssets = {
  salaryNotch: "/tamawal-ceer/svg/I286-26486-32-1635.svg",
  salarySar: "/tamawal-ceer/svg/I286-26486-105-32291.svg",
  bankNotch: "/tamawal-ceer/svg/I286-26487-32-1659.svg",
  bankDown: "/tamawal-ceer/svg/I286-26487-32-1654.svg",
  commitNotch: "/tamawal-ceer/svg/I286-26489-32-1635.svg",
  commitSar: "/tamawal-ceer/svg/I286-26489-105-32291.svg",
  productNotch: "/tamawal-ceer/svg/I286-26490-32-1659.svg",
  productDown: "/tamawal-ceer/svg/I286-26490-32-1654.svg",
  downSar: "/tamawal-ceer/svg/I286-26491-32-1972.svg",
  balloonSar: "/tamawal-ceer/svg/I286-26492-32-1972.svg",
  termNotches: [
    "/tamawal-ceer/svg/I286-26496-32-1604.svg",
    "/tamawal-ceer/svg/I286-26497-32-1604.svg",
    "/tamawal-ceer/svg/I286-26498-32-1604.svg"
  ],
  rowSars: [
    "/tamawal-ceer/svg/I286-26503-32-2054.svg",
    "/tamawal-ceer/svg/I286-26504-32-2054.svg",
    "/tamawal-ceer/svg/I286-26505-32-2054.svg",
    "/tamawal-ceer/svg/I286-26506-32-2054.svg",
    "/tamawal-ceer/svg/I286-26507-32-2054.svg",
    "/tamawal-ceer/svg/I286-26508-32-2054.svg"
  ],
  totalSar: "/tamawal-ceer/svg/I286-26509-32-2066.svg",
  monthlySar: "/tamawal-ceer/svg/I286-26510-32-2475.svg"
};

// Generated from Figma node 286:26478 (DP · Explore estimate — after down payment)
export function DpExploreEstimateAfterContent() {
  const form = usePreliminarySearch();
  return (
    <>
      <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:16,alignItems:"center",padding:"16px 20px 16px 20px"}}>
        <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/I286-26482-32-1875.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
      </div>
      <div data-n="Body" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:30,alignItems:"flex-start",padding:"40px 32px 40px 32px",boxSizing:"border-box"}}>
        <PreliminarySearchFields form={form} assets={ASSETS} />
      </div>
      <div data-n="Footer" style={{width:1078,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"24px 32px 24px 32px"}}>
        <p data-n="Disclaimer" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Your information is encrypted and never shared without your consent.</p>
        <div data-n="Actions" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
          <FlowLink onClick={(e) => { if (!form.validate()) e.preventDefault(); }} href="/tamawal-ceer/down-payment/05-indicative-offers" data-n="Primary" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
            <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
              <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
              <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
              <img alt="" data-n="notch" src="/tamawal-ceer/svg/I286-26511-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
              <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
              <img alt="" data-n="notch" src="/tamawal-ceer/svg/I286-26511-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
            </div>
            <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>View indicative offers</p>
            </div>
            <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I286-26511-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
          </FlowLink>
        </div>
      </div>
      <div data-n="Connector anchor (right)" style={{position:"absolute",left:1077,top:1188.5,width:2,height:2}} />
    </>
  );
}

export default function DpExploreEstimateAfter() {
  return (
    <div data-n="DP · Explore estimate — after down payment" style={{width:1440,minHeight:960,position:"relative",backgroundColor:"#3E4551",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
      <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/286-26480.svg" backHref="/tamawal-ceer/down-payment/thank-you">
        <DpExploreEstimateAfterContent />
      </TamawalCeerShell>
    </div>
  );
}
