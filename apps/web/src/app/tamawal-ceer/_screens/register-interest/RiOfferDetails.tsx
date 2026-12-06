'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import TamawalCeerShell from '../../_components/TamawalCeerShell';
import { useRsvAction } from '../../_components/useRsvAction';

// Generated from Figma node 261:72131 (B-2)
export default function RiOfferDetails() {
  return (
    <div data-n="B-2" style={{width:1440,minHeight:960,position:"relative",backgroundColor:"#3E4551",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
      <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/261-72133.svg" backHref="/tamawal-ceer/register-interest/02-reservation-paid">
          <RiOfferDetailsContent />
      </TamawalCeerShell>
    </div>
  );
}

export function RiOfferDetailsContent({ onBack, onRegisterInterest, onCompleteReservation }: { onBack?: () => void; onRegisterInterest?: () => void; onCompleteReservation?: () => void }) {
  const rsv = useRsvAction();
  const router = useRouter();
  // Reservation not paid yet: close the overlay / go back to checkout to complete it
  const completeReservation = onCompleteReservation ?? (() => router.push('/tamawal-ceer/checkout'));
  return (
    <>
          <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:32,alignItems:"center",padding:"16px 20px 16px 20px"}}>
            <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/261-72143.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            <div data-n="Frame 427322800" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
              <div data-n="Frame 427322799" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Information</p>
                <img alt="" data-n="chevron-right" src="/tamawal-ceer/svg/261-72175.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Offers</p>
                <img alt="" data-n="chevron-right" src="/tamawal-ceer/svg/261-72177.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Offer details</p>
              </div>
            </div>
          </div>
          <div data-n="Tamawal flow" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",backgroundColor:"#07141A",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",overflow:"clip",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
            <div data-n="Body" style={{width:1076,marginLeft:1,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:24,justifyContent:"center",alignItems:"center",padding:"28px 32px 24px 32px",boxSizing:"border-box"}}>
              <div data-n="Page title" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Offer details" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:32,lineHeight:"36px",color:"#DADADA",textTransform:"uppercase",textAlign:"center"}}>Offer details</p>
                <p data-n="Review the full terms of your preliminary offer before you continue." style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"22px",color:"#DADADA",textAlign:"center"}}>Review the full terms of your preliminary offer before you continue.</p>
              </div>
              <div data-n="Content" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:20,alignItems:"flex-start",boxSizing:"border-box"}}>
                <div data-n="Main" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",boxSizing:"border-box"}}>
                  <div data-n="Bank offer" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:18,alignItems:"flex-start",padding:20}}>
                    <div data-n="Bank header" style={{flexShrink:0,position:"relative",display:"flex",gap:14,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="logo" src="/tamawal-ceer/png/261-72199.png" style={{width:56,height:56,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="name" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",boxSizing:"border-box"}}>
                        <p data-n="Saudi National Bank" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:24,lineHeight:"26px",color:"#DADADA",whiteSpace:"nowrap"}}>Saudi National Bank</p>
                        <div data-n="tag" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",alignItems:"flex-start",padding:"2px 10px 2px 10px",boxSizing:"border-box"}}>
                          <p data-n="Recommended offer" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Recommended offer</p>
                        </div>
                      </div>
                    </div>
                    <div data-n="Metrics" style={{width:610,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <div data-n="metric" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"14px 16px 14px 16px",boxSizing:"border-box"}}>
                        <p data-n="Annual profit rate (APR)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Annual profit rate (APR)</p>
                        <p data-n="4.69%" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:24,lineHeight:"26px",color:"#DADADA",whiteSpace:"nowrap"}}>4.69%</p>
                      </div>
                      <div data-n="metric" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"14px 16px 14px 16px",boxSizing:"border-box"}}>
                        <p data-n="Monthly payment" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Monthly payment</p>
                        <p data-n="⃁ 3,648" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:24,lineHeight:"26px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 3,648</p>
                      </div>
                      <div data-n="metric" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"14px 16px 14px 16px",boxSizing:"border-box"}}>
                        <p data-n="Total payable" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Total payable</p>
                        <p data-n="⃁ 218,880" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:24,lineHeight:"26px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 218,880</p>
                      </div>
                      <div data-n="metric" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"14px 16px 14px 16px",boxSizing:"border-box"}}>
                        <p data-n="Down payment" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment</p>
                        <p data-n="⃁ 45,750" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:24,lineHeight:"26px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 45,750</p>
                      </div>
                    </div>
                    <div data-n="Benefits" style={{width:610,marginLeft:1,flexShrink:0,position:"relative",display:"flex",flexWrap:"wrap",rowGap:8,columnGap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <div data-n="chip" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 12px 6px 12px"}}>
                        <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72221.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="No processing fees" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>No processing fees</p>
                      </div>
                      <div data-n="chip" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 12px 6px 12px"}}>
                        <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72225.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Early settlement benefit" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Early settlement benefit</p>
                      </div>
                      <div data-n="chip" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 12px 6px 12px"}}>
                        <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72229.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Free comprehensive insurance" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Free comprehensive insurance</p>
                      </div>
                      <div data-n="chip" style={{flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 12px 6px 12px"}}>
                        <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72233.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <p data-n="Advanced digital services" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Advanced digital services</p>
                      </div>
                    </div>
                  </div>
                  <div data-n="Summary row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:20,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Offer summary" style={{flex:"1 0 0",minWidth:0,alignSelf:"stretch",position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",padding:20}}>
                      <p data-n="Offer summary" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Offer summary</p>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Financed amount" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Financed amount</p>
                        </div>
                        <p data-n="⃁ 183,000" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 183,000</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Tenure" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tenure</p>
                        </div>
                        <p data-n="60 months" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Down payment (20%)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment (20%)</p>
                        </div>
                        <p data-n="⃁ 45,750" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 45,750</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Profit rate (APR)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Profit rate (APR)</p>
                        </div>
                        <p data-n="4.69%" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.69%</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Monthly payment" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Monthly payment</p>
                        </div>
                        <p data-n="⃁ 3,648" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 3,648</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px",boxSizing:"border-box"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="First payment" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>First payment</p>
                        </div>
                        <p data-n="30 days after disbursement" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>30 days after disbursement</p>
                      </div>
                    </div>
                    <div data-n="Payment breakdown" style={{flex:"1 0 0",minWidth:0,alignSelf:"stretch",position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",padding:20}}>
                      <p data-n="Payment breakdown" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Payment breakdown</p>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Vehicle price (incl. VAT)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Vehicle price (incl. VAT)</p>
                        </div>
                        <p data-n="⃁ 228,750" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 228,750</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Down payment (20%)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment (20%)</p>
                        </div>
                        <p data-n="⃁ 45,750" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 45,750</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Amount to finance" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Amount to finance</p>
                        </div>
                        <p data-n="⃁ 183,000" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 183,000</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Total profit" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Total profit</p>
                        </div>
                        <p data-n="⃁ 35,880" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 35,880</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px",boxSizing:"border-box"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Total payable" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Total payable</p>
                        </div>
                        <p data-n="⃁ 218,880" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 218,880</p>
                      </div>
                      <div data-n="Indicative monthly" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",backgroundColor:"#DADADA",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",padding:"12px 16px 12px 16px",boxSizing:"border-box"}}>
                        <p data-n="Indicative monthly payment" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#1D2D33",whiteSpace:"nowrap"}}>Indicative monthly payment</p>
                        <div data-n="value" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"baseline",boxSizing:"border-box"}}>
                          <p data-n="⃁ 3,648" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#1D2D33",whiteSpace:"nowrap"}}>⃁ 3,648</p>
                          <p data-n="/ month" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#1D2D33",whiteSpace:"nowrap"}}>/ month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-n="Facts row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:20,alignItems:"flex-start",boxSizing:"border-box"}}>
                    <div data-n="Key facts" style={{flex:"1 0 0",minWidth:0,alignSelf:"stretch",position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",padding:20}}>
                      <p data-n="Key facts" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Key facts</p>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72295.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Sharia-compliant financing" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Sharia-compliant financing</p>
                        </div>
                        <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Yes</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72302.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Fixed profit rate" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Fixed profit rate</p>
                        </div>
                        <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Yes</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72309.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Early settlement allowed" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Early settlement allowed</p>
                        </div>
                        <p data-n="Yes" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Yes</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72316.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Insurance included" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Insurance included</p>
                        </div>
                        <p data-n="Comprehensive" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Comprehensive</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72323.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Processing fees" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Processing fees</p>
                        </div>
                        <p data-n="⃁ 0" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 0</p>
                      </div>
                      <div data-n="row" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0px 10px 0px",boxSizing:"border-box"}}>
                        <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                          <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72330.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="Transfer of ownership" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Transfer of ownership</p>
                        </div>
                        <p data-n="At end of term" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>At end of term</p>
                      </div>
                    </div>
                    <div data-n="Offer rating" style={{flex:"1 0 0",minWidth:0,alignSelf:"stretch",position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:14,alignItems:"flex-start",padding:20}}>
                      <p data-n="Offer rating" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Offer rating</p>
                      <div data-n="score" style={{flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="4.8" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:32,lineHeight:"36px",color:"#DADADA",whiteSpace:"nowrap"}}>4.8</p>
                        <div data-n="stars" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                          <img alt="" data-n="stars" src="/tamawal-ceer/svg/261-72340.svg" style={{width:88,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                          <p data-n="728 reviews" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>728 reviews</p>
                        </div>
                      </div>
                      <div data-n="bar" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Customer satisfaction" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)"}}>Customer satisfaction</p>
                        <div data-n="track" style={{width:140,height:6,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}}>
                          <div data-n="Rectangle" style={{position:"absolute",left:0,top:0,width:137,height:6,backgroundColor:"#DADADA"}} />
                        </div>
                        <p data-n="4.9" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.9</p>
                      </div>
                      <div data-n="bar" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Digital experience" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)"}}>Digital experience</p>
                        <div data-n="track" style={{width:140,height:6,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}}>
                          <div data-n="Rectangle" style={{position:"absolute",left:0,top:0,width:134,height:6,backgroundColor:"#DADADA"}} />
                        </div>
                        <p data-n="4.8" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.8</p>
                      </div>
                      <div data-n="bar" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Approval speed" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)"}}>Approval speed</p>
                        <div data-n="track" style={{width:140,height:6,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}}>
                          <div data-n="Rectangle" style={{position:"absolute",left:0,top:0,width:132,height:6,backgroundColor:"#DADADA"}} />
                        </div>
                        <p data-n="4.7" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.7</p>
                      </div>
                      <div data-n="bar" style={{width:274,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="Transparency" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)"}}>Transparency</p>
                        <div data-n="track" style={{width:140,height:6,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}}>
                          <div data-n="Rectangle" style={{position:"absolute",left:0,top:0,width:134,height:6,backgroundColor:"#DADADA"}} />
                        </div>
                        <p data-n="4.8" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>4.8</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-n="Side" style={{width:340,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",boxSizing:"border-box"}}>
                  <div data-n="Why recommended" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",padding:20}}>
                    <p data-n="Why this offer is recommended" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Why this offer is recommended</p>
                    <div data-n="item" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72371.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Lowest total payable" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Lowest total payable</p>
                    </div>
                    <div data-n="item" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72376.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Competitive profit rate" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Competitive profit rate</p>
                    </div>
                    <div data-n="item" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72381.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="No processing fees" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>No processing fees</p>
                    </div>
                    <div data-n="item" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72386.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Free comprehensive insurance" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Free comprehensive insurance</p>
                    </div>
                    <div data-n="item" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72391.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Advanced digital services" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Advanced digital services</p>
                    </div>
                  </div>
                  <div data-n="Key documents" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",padding:20}}>
                    <p data-n="Key documents" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Key documents</p>
                    <div data-n="doc" style={{width:298,marginLeft:1,flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:10,alignItems:"center",padding:"10px 12px 10px 12px",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72398.svg" style={{width:18,height:18,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="App facts sheet" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>App facts sheet</p>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72402.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    </div>
                    <div data-n="doc" style={{width:298,marginLeft:1,flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:10,alignItems:"center",padding:"10px 12px 10px 12px",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72405.svg" style={{width:18,height:18,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Terms & conditions" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>Terms &amp; conditions</p>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72409.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    </div>
                    <div data-n="doc" style={{width:298,marginLeft:1,flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:10,alignItems:"center",padding:"10px 12px 10px 12px",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72412.svg" style={{width:18,height:18,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Product disclosure" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>Product disclosure</p>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72416.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    </div>
                    <div data-n="doc" style={{width:298,marginLeft:1,flexShrink:0,position:"relative",backgroundColor:"#16252B",display:"flex",gap:10,alignItems:"center",padding:"10px 12px 10px 12px",boxSizing:"border-box"}}>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72419.svg" style={{width:18,height:18,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Schedule of charges" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>Schedule of charges</p>
                      <img alt="" data-n="icon" src="/tamawal-ceer/svg/261-72423.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    </div>
                  </div>
                  <div data-n="Next steps" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",padding:20}}>
                    <p data-n="Next steps" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Next steps</p>
                    <div data-n="step" style={{width:298,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <div data-n="num" style={{width:22,height:22,flexShrink:0,position:"relative",backgroundColor:"#DADADA",borderRadius:11,display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="1" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#1D2D33",whiteSpace:"nowrap"}}>1</p>
                      </div>
                      <p data-n="Review the key facts and terms" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>Review the key facts and terms</p>
                    </div>
                    <div data-n="step" style={{width:298,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <div data-n="num" style={{width:22,height:22,flexShrink:0,position:"relative",backgroundColor:"#DADADA",borderRadius:11,display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="2" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#1D2D33",whiteSpace:"nowrap"}}>2</p>
                      </div>
                      <p data-n="Accept the offer to proceed" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>Accept the offer to proceed</p>
                    </div>
                    <div data-n="step" style={{width:298,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <div data-n="num" style={{width:22,height:22,flexShrink:0,position:"relative",backgroundColor:"#DADADA",borderRadius:11,display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="3" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#1D2D33",whiteSpace:"nowrap"}}>3</p>
                      </div>
                      <p data-n="Complete final verification" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>Complete final verification</p>
                    </div>
                    <div data-n="step" style={{width:298,marginLeft:1,flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",boxSizing:"border-box"}}>
                      <div data-n="num" style={{width:22,height:22,flexShrink:0,position:"relative",backgroundColor:"#DADADA",borderRadius:11,display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                        <p data-n="4" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#1D2D33",whiteSpace:"nowrap"}}>4</p>
                      </div>
                      <p data-n="The bank will contact you for final approval" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>The bank will contact you for final approval</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-n="Footer" style={{width:1076,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px 16px 32px"}}>
              <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="icon/shield" src="/tamawal-ceer/svg/261-72445.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Tamawal is licensed and regulated by the Saudi Central Bank (SAMA)." style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Tamawal is licensed and regulated by the Saudi Central Bank (SAMA).</p>
              </div>
              <div data-n="Frame" style={{flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                {onBack ? (
                  <a data-n="Back to offers" onClick={onBack} style={{textDecoration:"none",cursor:"pointer",width:200,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                    <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72450-32-1560.svg" style={{position:"absolute",left:0,top:0,width:200,height:52,display:"block",maxWidth:"none"}} />
                    <img alt="" data-n="Arrow-Left" src="/tamawal-ceer/svg/I261-72450-260-113107.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Back to offers</p>
                    </div>
                  </a>
                ) : (
                  <Link href="/tamawal-ceer/register-interest/04-indicative-offers" data-n="Back to offers" style={{textDecoration:"none",cursor:"pointer",width:200,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                    <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-72450-32-1560.svg" style={{position:"absolute",left:0,top:0,width:200,height:52,display:"block",maxWidth:"none"}} />
                    <img alt="" data-n="Arrow-Left" src="/tamawal-ceer/svg/I261-72450-260-113107.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Back to offers</p>
                    </div>
                  </Link>
                )}
                {onRegisterInterest ? (
                  <a data-n="Register interest" onClick={rsv.paid ? onRegisterInterest : completeReservation} style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                    <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                      <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                      <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72451-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                      <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72451-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                    </div>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>{rsv.label}</p>
                    </div>
                    <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72451-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  </a>
                ) : (
                  <Link href={rsv.paid ? '/tamawal-ceer/register-interest/05-register-interest' : '/tamawal-ceer/checkout'} data-n="Register interest" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                    <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                      <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                      <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72451-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                      <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                      <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-72451-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                    </div>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>{rsv.label}</p>
                    </div>
                    <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-72451-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  </Link>
                )}
              </div>
            </div>
          </div>
    </>
  );
}
