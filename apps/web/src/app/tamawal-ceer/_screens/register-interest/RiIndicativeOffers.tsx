'use client';
import Link from 'next/link';
import TamawalCeerShell from '../../_components/TamawalCeerShell';

// Generated from Figma node 261:72041 (B-2)
export default function RiIndicativeOffers() {
  return (
    <div data-n="B-2" style={{width:1440,minHeight:960,position:"relative",backgroundColor:"#3E4551",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
      <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/261-72043.svg" backHref="/tamawal-ceer/register-interest/02-reservation-paid">
          <RiIndicativeOffersContent />
      </TamawalCeerShell>
    </div>
  );
}

export function RiIndicativeOffersContent({ onBack, onOfferDetails, onRegisterInterest, onCompare }: { onBack?: () => void; onOfferDetails?: () => void; onRegisterInterest?: () => void; onCompare?: () => void }) {
  return (
    <>
          <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:32,alignItems:"center",padding:"16px 20px 16px 20px"}}>
            <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/261-72053.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            <div data-n="Frame 427322800" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
              <div data-n="Frame 427322799" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Information</p>
                <img alt="" data-n="chevron-right" src="/tamawal-ceer/svg/261-72085.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Offers</p>
              </div>
            </div>
          </div>
          <div data-n="Body" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:30,alignItems:"flex-start",padding:"40px 32px 40px 32px",boxSizing:"border-box"}}>
            <div data-n="Title row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:24,alignItems:"flex-start",boxSizing:"border-box"}}>
              <div data-n="Titles bloc" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
                <p data-n="Headline" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:32,lineHeight:"36px",color:"#DADADA",textTransform:"uppercase"}}>View preliminary offers</p>
                <p data-n="Lead" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)"}}>Based on the details you provided, here are financing options for your EXOBOT SUV. Compare and pick the one that suits you best.</p>
              </div>
            </div>
            <div data-n="Details bar" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"15px 20px 15px 20px",boxSizing:"border-box"}}>
              <div data-n="Items" style={{flexShrink:0,position:"relative",display:"flex",gap:14,alignItems:"center",boxSizing:"border-box"}}>
                <div data-n="Item/Product type" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                  <img alt="" data-n="Icon tile" src="/tamawal-ceer/svg/I261-72101-99-77222.svg" style={{width:36,height:36,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Product type</p>
                    <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Balloon</p>
                  </div>
                </div>
                <div data-n="Divider" style={{width:1,height:36,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}} />
                <div data-n="Item/Monthly salary" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                  <img alt="" data-n="Icon tile" src="/tamawal-ceer/svg/I261-72101-99-77231.svg" style={{width:36,height:36,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Monthly salary</p>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72101-105-31789.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>25,000</p>
                    </div>
                  </div>
                </div>
                <div data-n="Divider" style={{width:1,height:36,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}} />
                <div data-n="Item/Commitments" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                  <img alt="" data-n="Icon tile" src="/tamawal-ceer/svg/I261-72101-99-77240.svg" style={{width:36,height:36,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Commitments</p>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72101-105-31823.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>3,500</p>
                    </div>
                  </div>
                </div>
                <div data-n="Divider" style={{width:1,height:36,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}} />
                <div data-n="Item/Down payment" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                  <img alt="" data-n="Icon tile" src="/tamawal-ceer/svg/I261-72101-99-77249.svg" style={{width:36,height:36,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="SAR prefix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>20% ·</p>
                      <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72101-105-31837.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                    </div>
                  </div>
                </div>
                <div data-n="Divider" style={{width:1,height:36,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}} />
                <div data-n="Item/Term" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                  <img alt="" data-n="Icon tile" src="/tamawal-ceer/svg/I261-72101-99-77259.svg" style={{width:36,height:36,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Term</p>
                    <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                  </div>
                </div>
              </div>
              <div data-n="Edit details" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/Edit" src="/tamawal-ceer/svg/I261-72101-99-77267.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Edit details</p>
              </div>
            </div>
            <div data-n="List header" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
              <p data-n="Count" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"22px",color:"#DADADA",whiteSpace:"nowrap"}}>10 preliminary offers</p>
              <div data-n="Sort" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/Sliders" src="/tamawal-ceer/svg/261-72105.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Sort label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Sorted by lowest monthly payment</p>
              </div>
            </div>
            <div data-n="Offers" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:14,alignItems:"flex-start",padding:"12px 0px 0px 0px",boxSizing:"border-box"}}>
              <div data-n="Offer card / SNB" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Auto Balloon Financing</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Balloon</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72108-198-127203.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>1d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72108-198-127209.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Saudi National Bank</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72108-198-127217.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>4.89%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72108-198-127224.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,796</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72108-198-127231.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72108-198-127236.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>54,900</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72108-198-127245.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>183,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72108-198-127249.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72108-198-127257.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72108-198-127257.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Check" src="/tamawal-ceer/svg/I261-72108-198-127259.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compared</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72108-198-127261-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72108-198-127261-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72108-198-127261-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72108-198-127261-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / Alinma" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Auto Murabaha Financing</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Murabaha</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72109-198-127203.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>1d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72109-198-127209.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Alinma Bank</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72109-198-127217.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>5.19%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72109-198-127224.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,779</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72109-198-127231.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72109-198-127236.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>54,000</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72109-198-127245.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>180,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72109-198-127249.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72109-198-127257.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72109-198-127257.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Check" src="/tamawal-ceer/svg/I261-72109-198-127259.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compared</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72109-198-127261-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72109-198-127261-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72109-198-127261-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72109-198-127261-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / Riyad" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Riyad Auto Financing</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Standard</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72110-198-127203.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>2d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72110-198-127209.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Riyad Bank</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72110-198-127217.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>5.49%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72110-198-127224.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,792</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72110-198-127231.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72110-198-127236.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>53,550</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72110-198-127245.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>178,500</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72110-198-127249.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72110-198-127257.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72110-198-127257.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Check" src="/tamawal-ceer/svg/I261-72110-198-127259.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compared</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72110-198-127261-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72110-198-127261-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72110-198-127261-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72110-198-127261-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / Al Rajhi" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Auto Ijarah</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Ijarah</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72111-198-127203.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>1d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72111-198-127209.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Al Rajhi Bank</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72111-198-127217.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>5.59%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72111-198-127224.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,945</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72111-198-127231.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72111-198-127236.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>55,500</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72111-198-127245.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>185,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72111-198-127249.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72111-198-127257.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72111-198-127257.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Check" src="/tamawal-ceer/svg/I261-72111-198-127259.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compared</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72111-198-127261-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72111-198-127261-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72111-198-127261-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72111-198-127261-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / SAB" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Auto Finance Plus</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Standard</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72112-198-127273.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>3d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72112-198-127279.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Saudi Awwal Bank</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72112-198-127287.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>5.69%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72112-198-127294.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,746</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72112-198-127301.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72112-198-127306.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>52,500</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72112-198-127315.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>175,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72112-198-127319.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72112-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72112-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Compare" src="/tamawal-ceer/svg/I261-72112-198-127329.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compare</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72112-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72112-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72112-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72112-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / BSF" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Car Lease Financing</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Lease</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72113-198-127273.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>2d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72113-198-127279.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Banque Saudi Fransi</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72113-198-127287.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>5.79%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72113-198-127294.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,783</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72113-198-127301.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72113-198-127306.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>52,800</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72113-198-127315.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>176,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72113-198-127319.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72113-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72113-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Compare" src="/tamawal-ceer/svg/I261-72113-198-127329.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compare</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72113-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72113-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72113-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72113-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / ANB" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Auto Lease</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Lease</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72114-198-127273.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>2d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72114-198-127279.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Arab National Bank</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72114-198-127287.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>5.89%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72114-198-127294.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,711</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72114-198-127301.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72114-198-127306.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>51,600</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72114-198-127315.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>172,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72114-198-127319.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72114-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72114-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Compare" src="/tamawal-ceer/svg/I261-72114-198-127329.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compare</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72114-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72114-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72114-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72114-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / Albilad" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Auto Financing (Sharia-compliant)</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Sharia</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72115-198-127273.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>1d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72115-198-127279.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Bank Albilad</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72115-198-127287.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>5.99%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72115-198-127294.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,975</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72115-198-127301.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72115-198-127306.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>55,066</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72115-198-127315.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>183,552</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72115-198-127319.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72115-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72115-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Compare" src="/tamawal-ceer/svg/I261-72115-198-127329.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compare</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72115-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72115-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72115-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72115-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / AlJazira" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Auto Ijara Financing</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Ijarah</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72116-198-127273.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>3d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72116-198-127279.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Bank AlJazira</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72116-198-127287.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>6.19%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72116-198-127294.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,710</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72116-198-127301.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72116-198-127306.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>51,000</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72116-198-127315.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>170,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72116-198-127319.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72116-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72116-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Compare" src="/tamawal-ceer/svg/I261-72116-198-127329.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compare</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72116-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72116-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72116-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72116-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div data-n="Offer card / SAIB" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1.5px solid #DADADA",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                <div data-n="Header" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px"}}>
                  <p data-n="Product name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Car Finance</p>
                  <div data-n="Header right" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Product type" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                      <p data-n="Product type" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Standard</p>
                    </div>
                    <div data-n="Processing time" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:6,alignItems:"center",padding:8,boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/Calendar" src="/tamawal-ceer/svg/I261-72117-198-127273.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Payout time" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>2d</p>
                    </div>
                  </div>
                </div>
                <div data-n="Body" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <div data-n="Frame 427322796" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    <div data-n="Provider" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Logo plate" src="/tamawal-ceer/png/I261-72117-198-127279.png" style={{width:120,height:48,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Provider text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Provider label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance provider</p>
                        <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Saudi Investment Bank</p>
                      </div>
                    </div>
                    <div data-n="Frame 427322798" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                      <div data-n="Metric/APR" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",boxSizing:"border-box"}}>
                        <div data-n="Label row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/Info" src="/tamawal-ceer/svg/I261-72117-198-127287.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                          <p data-n="APR suffix" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>From</p>
                        </div>
                        <p data-n="APR value" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA"}}>6.39%</p>
                      </div>
                      <div data-n="Monthly installment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="APR label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Est. monthly installment</p>
                        <div data-n="Amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72117-198-127294.svg" style={{width:22,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Monthly installment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:30,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>3,695</p>
                          <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Breakdown" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Metric/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72117-198-127301.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Down payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                      </div>
                    </div>
                    <div data-n="Metric/Final payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Final payment</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72117-198-127306.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Final payment value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>50,400</p>
                      </div>
                    </div>
                    <div data-n="Metric/Tenure" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Tenure value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                    </div>
                    <div data-n="Metric/Finance amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <p data-n="APR label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Finance amount</p>
                      <div data-n="Value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-72117-198-127315.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Finance amount value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>168,000</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Footer" style={{width:1011,marginLeft:1.5,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px 16px 20px"}}>
                  <div data-n="Disclaimer" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                    <img alt="" data-n="Icon/Alert" src="/tamawal-ceer/svg/I261-72117-198-127319.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <p data-n="Bank name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Indicative figures. Subject to approval.</p>
                  </div>
                  <div data-n="Footer actions" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                    {onOfferDetails ? (
                      <a data-n="View offer details" onClick={onOfferDetails} style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72117-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/04-offer-details" data-n="View offer details" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="View offer details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",textDecoration:"underline",whiteSpace:"nowrap"}}>View offer details</p>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72117-198-127327.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                    <div data-n="Compare button" style={{height:44,flexShrink:0,position:"relative",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px"}}>
                      <img alt="" data-n="Icon/Compare" src="/tamawal-ceer/svg/I261-72117-198-127329.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Compare label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Compare</p>
                    </div>
                    {onRegisterInterest ? (
                      <a data-n="Register interest" onClick={onRegisterInterest} style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72117-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72117-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </a>
                    ) : (
                      <Link href="/tamawal-ceer/register-interest/05-register-interest" data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",height:44,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72117-198-127331-32-1560.svg" style={{position:"absolute",left:0,top:0,width:188,height:44,display:"block",maxWidth:"none"}} />
                        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#0F1D22",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register interest</p>
                        </div>
                        <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72117-198-127331-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-n="Footer" style={{width:1078,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:24,alignItems:"center",padding:"24px 32px 24px 32px"}}>
            <p data-n="Disclaimer" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Preliminary offers are based on the details you entered. <br/>Final offers are confirmed after identity verification.</p>
            <div data-n="Actions" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
              {onBack ? (
                <a data-n="Secondary" onClick={onBack} style={{textDecoration:"none",cursor:"pointer",width:200,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72129-34-107007-32-1560.svg" style={{position:"absolute",left:0,top:0,width:200,height:52,display:"block",maxWidth:"none"}} />
                  <img alt="" data-n="Arrow-Left" src="/tamawal-ceer/svg/I261-72129-34-107007-260-113107.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Back</p>
                  </div>
                </a>
              ) : (
                <Link href="/tamawal-ceer/register-interest/03-preliminary-search" data-n="Secondary" style={{textDecoration:"none",cursor:"pointer",width:200,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72129-34-107007-32-1560.svg" style={{position:"absolute",left:0,top:0,width:200,height:52,display:"block",maxWidth:"none"}} />
                  <img alt="" data-n="Arrow-Left" src="/tamawal-ceer/svg/I261-72129-34-107007-260-113107.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Back</p>
                  </div>
                </Link>
              )}
              {onCompare ? (
                <a data-n="Primary" onClick={onCompare} style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                    <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                    <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72129-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                    <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72129-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                  </div>
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Compare (4)</p>
                  </div>
                  <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72129-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                </a>
              ) : (
                <Link href="/tamawal-ceer/register-interest/04-compare-offers" data-n="Primary" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                    <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                    <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72129-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                    <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72129-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                  </div>
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Compare (4)</p>
                  </div>
                  <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72129-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                </Link>
              )}
            </div>
          </div>
    </>
  );
}
