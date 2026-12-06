'use client';
import Link from 'next/link';
import TamawalCeerShell from '../../_components/TamawalCeerShell';
import RegisterInterestFields, { useRegisterInterest, type RegisterInterestAssets, type RegisterInterestPrefill } from '../../_components/RegisterInterestForm';

// Values from the checkout form
const CHECKOUT_PREFILL: RegisterInterestPrefill = { firstName: 'Sholahuddin', lastName: 'Mohammed', mobile: '590023060', email: 'saladin@tamawal.sa', city: 'Dammam' };

const ASSETS: RegisterInterestAssets = {
  firstNotch: "/tamawal-ceer/svg/I261-73304-32-1659.svg",
  lastNotch: "/tamawal-ceer/svg/I261-73305-32-1659.svg",
  mobileBackplate: "/tamawal-ceer/svg/I261-73307-34-106974.svg",
  mobileChevron: "/tamawal-ceer/svg/I261-73307-34-106980.svg",
  mobileLine: "/tamawal-ceer/svg/I261-73307-34-106960.svg",
  emailNotch: "/tamawal-ceer/svg/I261-73306-32-1659.svg",
  cityNotch: "/tamawal-ceer/svg/I261-73308-32-1659.svg",
  cityDown: "/tamawal-ceer/svg/I261-73308-32-1654.svg",
  nidNotch: "/tamawal-ceer/svg/I289-117158-32-1659.svg",
  sectorNotch: "/tamawal-ceer/svg/I289-117171-32-1659.svg",
  sectorDown: "/tamawal-ceer/svg/I289-117171-32-1654.svg",
  entityNotch: "/tamawal-ceer/svg/I289-117183-32-1659.svg",
  entityDown: "/tamawal-ceer/svg/I289-117183-32-1654.svg",
  jobNotch: "/tamawal-ceer/svg/I289-117196-32-1659.svg",
  jobDown: "/tamawal-ceer/svg/I289-117196-32-1654.svg",
  hiringNotch: "/tamawal-ceer/svg/I289-117310-32-1659.svg",
  bankNotch: "/tamawal-ceer/svg/I289-117297-32-1659.svg",
  bankDown: "/tamawal-ceer/svg/I289-117297-32-1654.svg",
  radioOn: "/tamawal-ceer/svg/286-19868.svg",
  whatsappIcon: "/tamawal-ceer/svg/286-19870.svg",
  phoneIcon: "/tamawal-ceer/svg/286-19875.svg",
  emailIcon: "/tamawal-ceer/svg/286-19880.svg",
};


// Generated from Figma node 261:73238 (B-2)
export default function RiRegisterInterest() {
  return (
    <div data-n="B-2" style={{width:1440,minHeight:960,position:"relative",backgroundColor:"#3E4551",display:"flex",gap:16,justifyContent:"flex-end",alignItems:"flex-start",boxSizing:"border-box"}}>
      <TamawalCeerShell closeIconSrc="/tamawal-ceer/svg/261-73240.svg" backHref="/tamawal-ceer/register-interest/04-indicative-offers">
          <RiRegisterInterestContent />
      </TamawalCeerShell>
    </div>
  );
}

export function RiRegisterInterestContent({ onBack, onSubmit }: { onBack?: () => void; onSubmit?: () => void }) {
  const form = useRegisterInterest(CHECKOUT_PREFILL);
  return (
    <>
          <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:32,alignItems:"center",padding:"16px 20px 16px 20px"}}>
            <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/261-73250.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            <div data-n="Frame 427322800" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
              <div data-n="Frame 427322799" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Information</p>
                <img alt="" data-n="chevron-right" src="/tamawal-ceer/svg/261-73282.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Offers</p>
                <img alt="" data-n="chevron-right" src="/tamawal-ceer/svg/261-73284.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Lead" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Register interest</p>
              </div>
            </div>
          </div>
          <div data-n="Body" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:30,alignItems:"flex-start",padding:"40px 32px 40px 32px",boxSizing:"border-box"}}>
            <div data-n="Titles bloc" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Headline" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:32,lineHeight:"36px",color:"#DADADA",textTransform:"uppercase"}}>Register your interest</p>
              <p data-n="Lead" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)"}}>This financial institution will join Tamawal’s partners soon. Register your interest and we’ll let you know as soon as financing is available.</p>
            </div>
            <div data-n="Columns" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:32,alignItems:"flex-start",boxSizing:"border-box"}}>
              <div data-n="Main" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:30,alignItems:"flex-start",boxSizing:"border-box"}}>
                <RegisterInterestFields form={form} assets={ASSETS} />
              </div>
              <div data-n="Aside" style={{width:400,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                <div data-n="Joining soon financing card" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",overflow:"hidden",display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                  <img alt="" data-n="Icon tile" src="/tamawal-ceer/svg/286-19912.svg" style={{width:44,height:44,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <p data-n="Headline/H4" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"26px",color:"#DADADA",textTransform:"uppercase"}}>Microfinance for Employee &amp; their Family Daily Needs</p>
                  <p data-n="Body/XS" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>by Bank Albilad</p>
                  <div data-n="Divider" style={{height:1,alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"rgba(218,218,218,0.15)"}} />
                  <div data-n="tag" style={{flexShrink:0,position:"relative",backgroundColor:"rgba(227,163,59,0.14)",overflow:"hidden",display:"flex",alignItems:"flex-start",padding:"6px 10px 6px 10px",boxSizing:"border-box"}}>
                    <p data-n="Headline/Overhead titles" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"18px",color:"#E3A33B",textTransform:"uppercase",whiteSpace:"nowrap"}}>Joining Tamawal soon</p>
                  </div>
                  <div data-n="row/APR from" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0px 0px 0px"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>APR</p>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                      <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>5.66%</p>
                    </div>
                  </div>
                  <div data-n="row/Installment from" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0px 0px 0px"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Installment</p>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I286-19888-32-2066.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>1,250 / mo</p>
                    </div>
                  </div>
                  <div data-n="row/Financing up to" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0px 0px 0px"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Financing up to</p>
                    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                      <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I286-19889-32-2066.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>250,000</p>
                    </div>
                  </div>
                  <p data-n="Body/2XS" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)"}}>Final offer, rate and eligibility are confirmed by the lender once it joins Tamawal.</p>
                </div>
              </div>
            </div>
          </div>
          <div data-n="Footer" style={{width:1078,marginLeft:1,flexShrink:0,position:"sticky",bottom:0,backgroundColor:"#07141A",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"24px 32px 24px 32px"}}>
            <p data-n="Disclaimer" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>We only use your details to notify you when this offer becomes available.</p>
            <div data-n="Actions" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
              {onBack ? (
                <a data-n="Secondary" onClick={onBack} style={{textDecoration:"none",cursor:"pointer",width:200,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-73319-34-107007-32-1560.svg" style={{position:"absolute",left:0,top:0,width:200,height:52,display:"block",maxWidth:"none"}} />
                  <img alt="" data-n="Arrow-Left" src="/tamawal-ceer/svg/I261-73319-34-107007-260-113107.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Cancel</p>
                  </div>
                </a>
              ) : (
                <Link href="/tamawal-ceer/register-interest/04-indicative-offers" data-n="Secondary" style={{textDecoration:"none",cursor:"pointer",width:200,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <img alt="" data-n="Backplate" src="/tamawal-ceer/svg/I261-73319-34-107007-32-1560.svg" style={{position:"absolute",left:0,top:0,width:200,height:52,display:"block",maxWidth:"none"}} />
                  <img alt="" data-n="Arrow-Left" src="/tamawal-ceer/svg/I261-73319-34-107007-260-113107.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Cancel</p>
                  </div>
                </Link>
              )}
              {onSubmit ? (
                <a data-n="Primary" onClick={() => { if (form.validate()) onSubmit(); }} style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                    <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                    <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-73319-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                    <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-73319-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                  </div>
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register your interest</p>
                  </div>
                  <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-73319-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                </a>
              ) : (
                <Link onClick={(e) => { if (!form.validate()) e.preventDefault(); }} href="/tamawal-ceer/register-interest/05-success" data-n="Primary" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
                  <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:253,height:52}}>
                    <div data-n="piece" style={{position:"absolute",left:10,top:0,width:233,height:52,backgroundColor:"#DADADA"}} />
                    <div data-n="piece" style={{position:"absolute",left:0,top:10,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-73319-34-107017-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                    <div data-n="piece" style={{position:"absolute",left:243,top:0,width:10,height:42,backgroundColor:"#DADADA"}} />
                    <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-73319-34-107017-32-1565.svg" style={{position:"absolute",left:243,top:42,width:10,height:10,display:"block",maxWidth:"none"}} />
                  </div>
                  <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:2,justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                    <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"13px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Register your interest</p>
                  </div>
                  <img alt="" data-n="Icon/Arrow" src="/tamawal-ceer/svg/I261-73319-34-107017-32-1558.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                </Link>
              )}
            </div>
          </div>
    </>
  );
}
