'use client';
import Link from 'next/link';
import TamawalCeerShell from '../../_components/TamawalCeerShell';

// Generated from Figma node 261:72452 (B-2)
export default function RiCompareOffers() {
  return (
    <div data-n="B-2" style={{width:1440,minHeight:960,position:"relative",backgroundColor:"#3E4551",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
      <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/261-72454.svg" backHref="/tamawal-ceer/register-interest/02-reservation-paid" stretch={true}>
          <RiCompareOffersContent />
      </TamawalCeerShell>
    </div>
  );
}

export function RiCompareOffersContent({ onBack, onRegisterInterest }: { onBack?: () => void; onRegisterInterest?: () => void }) {
  return (
    <>
          <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:32,alignItems:"center",padding:"16px 20px 16px 20px"}}>
            <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/261-72464.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            <div data-n="Frame 427322800" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
              <div data-n="Frame 427322799" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Information</p>
                <img alt="" data-n="chevron-right" src="/tamawal-ceer/svg/261-72496.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Offers</p>
                <img alt="" data-n="chevron-right" src="/tamawal-ceer/svg/261-72498.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Offers comparison</p>
              </div>
            </div>
          </div>
          <div data-n="Tamawal flow" style={{width:1078,marginLeft:1,flex:"1 0 0",minHeight:0,position:"relative",backgroundColor:"#07141A",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",overflow:"hidden",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
            <div data-n="Body" style={{width:1076,marginLeft:1,flex:"1 0 0",minHeight:0,position:"relative",display:"flex",flexDirection:"column",gap:22,alignItems:"flex-start",padding:"28px 32px 24px 32px",boxSizing:"border-box"}}>
              <div data-n="Page title" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
                <p data-n="Compare & choose your best offer" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:32,lineHeight:"36px",color:"#DADADA",textTransform:"uppercase"}}>Compare &amp; choose your best offer</p>
                <p data-n="Compare offers from our partner banks side by side and pick the one that fits you best." style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"22px",color:"#DADADA"}}>Compare offers from our partner banks side by side and pick the one that fits you best.</p>
              </div>
              <div data-n="Comparison table" style={{alignSelf:"stretch",flexShrink:0,position:"relative",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",overflow:"hidden",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",boxSizing:"border-box"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",padding:16,boxSizing:"border-box"}}>
                    <p data-n="Key details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Key details</p>
                    <p data-n="Clear selection" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Clear selection</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",padding:16,boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"3px 10px 3px 10px",boxSizing:"border-box"}}>
                      <p data-n="Recommended" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Recommended</p>
                    </div>
                    <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/261-72524.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Saudi National Bank" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Saudi National Bank</p>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",backgroundColor:"#DADADA",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 14px 6px 14px"}}>
                      <img alt="" data-n="icon/check" src="/tamawal-ceer/svg/261-72528.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Selected" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#1D2D33",whiteSpace:"nowrap"}}>Selected</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",padding:16,boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{height:20,flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}} />
                    <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/261-72534.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Alinma Bank" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Alinma Bank</p>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 14px 6px 14px"}}>
                      <p data-n="Select" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Select</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",padding:16,boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{height:20,flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}} />
                    <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/261-72541.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Riyad Bank" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Riyad Bank</p>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 14px 6px 14px"}}>
                      <p data-n="Select" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Select</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",padding:16,boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{height:20,flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}} />
                    <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/261-72548.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Al Rajhi Bank" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Al Rajhi Bank</p>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 14px 6px 14px"}}>
                      <p data-n="Select" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Select</p>
                    </div>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="APR (fixed)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>APR (fixed)</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="4.89%" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.89%</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="5.19%" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>5.19%</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="5.49%" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>5.49%</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="5.59%" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>5.59%</p>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="Monthly payment" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Monthly payment</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 3,648" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"22px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 3,648</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 3,755" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"22px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 3,755</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 3,697" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"22px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 3,697</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 3,712" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"22px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 3,712</p>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="Total payable" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Total payable</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 218,880" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 218,880</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 225,300" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 225,300</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 221,820" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 221,820</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 222,720" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 222,720</p>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="Amount to finance" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Amount to finance</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 183,000" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 183,000</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 183,000" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 183,000</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 183,000" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 183,000</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 183,000" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 183,000</p>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="Tenure" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Tenure</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="60 months" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="60 months" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="60 months" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="60 months" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="Processing fee" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Processing fee</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 0" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 0</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 500" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 500</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 0" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 0</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="⃁ 0" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 0</p>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="Early settlement" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Early settlement</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Frame" src="/tamawal-ceer/svg/261-72624.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#47CD89",whiteSpace:"nowrap"}}>Yes</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Frame" src="/tamawal-ceer/svg/261-72631.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#47CD89",whiteSpace:"nowrap"}}>Yes</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Frame" src="/tamawal-ceer/svg/261-72638.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="No" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>No</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Frame" src="/tamawal-ceer/svg/261-72645.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#47CD89",whiteSpace:"nowrap"}}>Yes</p>
                    </div>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="Free comprehensive insurance" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Free comprehensive insurance</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Frame" src="/tamawal-ceer/svg/261-72655.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#47CD89",whiteSpace:"nowrap"}}>Yes</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Frame" src="/tamawal-ceer/svg/261-72662.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="No" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>No</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Frame" src="/tamawal-ceer/svg/261-72669.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#47CD89",whiteSpace:"nowrap"}}>Yes</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Frame" src="/tamawal-ceer/svg/261-72676.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#47CD89",whiteSpace:"nowrap"}}>Yes</p>
                    </div>
                  </div>
                </div>
                <div data-n="Frame" style={{width:1010,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center"}}>
                  <div data-n="Frame" style={{width:240,flexShrink:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <p data-n="Customer rating" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Customer rating</p>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon/star" src="/tamawal-ceer/svg/261-72686.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="4.8" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.8</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon/star" src="/tamawal-ceer/svg/261-72692.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="4.5" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.5</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon/star" src="/tamawal-ceer/svg/261-72698.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="4.3" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.3</p>
                    </div>
                  </div>
                  <div data-n="Frame" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",alignItems:"center",padding:"10px 16px 10px 16px",boxSizing:"border-box"}}>
                    <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon/star" src="/tamawal-ceer/svg/261-72704.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="4.6" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.6</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-n="Footer" style={{width:1076,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px 16px 32px"}}>
              <p data-n="Back to offers" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Back to offers</p>
              <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                {onBack ? (
                  <a data-n="Save comparison" onClick={onBack} style={{textDecoration:"none",cursor:"pointer",width:220,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                    <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:220,height:52}}>
                      <div data-n="piece" style={{position:"absolute",left:10,top:0,width:200,height:52,backgroundColor:"#DADADA"}} />
                      <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72711-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                      <div data-n="piece" style={{position:"absolute",left:210,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72711-32-1565.svg" style={{position:"absolute",left:210,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                    </div>
                    <img alt="" data-n="Arrow-Left" src="/tamawal-ceer/svg/I261-72711-260-113107.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Back to offers</p>
                    </div>
                  </a>
                ) : (
                  <Link href="/tamawal-ceer/register-interest/04-indicative-offers" data-n="Save comparison" style={{textDecoration:"none",cursor:"pointer",width:220,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                    <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:220,height:52}}>
                      <div data-n="piece" style={{position:"absolute",left:10,top:0,width:200,height:52,backgroundColor:"#DADADA"}} />
                      <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72711-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                      <div data-n="piece" style={{position:"absolute",left:210,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72711-32-1565.svg" style={{position:"absolute",left:210,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                    </div>
                    <img alt="" data-n="Arrow-Left" src="/tamawal-ceer/svg/I261-72711-260-113107.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Back to offers</p>
                    </div>
                  </Link>
                )}
                {onRegisterInterest ? (
                  <a data-n="Create order" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                    <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                      <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                      <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72712-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                      <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72712-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                    </div>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                    </div>
                    <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72712-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  </a>
                ) : (
                  <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Create order" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                    <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                      <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                      <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72712-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                      <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72712-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                    </div>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                    </div>
                    <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72712-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  </Link>
                )}
              </div>
            </div>
          </div>
    </>
  );
}
