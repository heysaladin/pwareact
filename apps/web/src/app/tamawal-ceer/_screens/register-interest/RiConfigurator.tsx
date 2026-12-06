import Link from 'next/link';
import { ChevronRight, ArrowRight, Info, Globe, Layers } from 'lucide-react';

function SarIcon({ size = 10 }: { size?: number }) {
  return (
    <span style={{fontFamily:"var(--font-ceer-text)",fontSize:size * 0.9,color:"inherit",lineHeight:1,flexShrink:0}}>SR</span>
  );
}

const specs = [
  { value: '670km',         label: 'Range (NEDC est.)' },
  { value: '625kW / 850hp', label: 'Maximum Power' },
  { value: '2.6s',          label: '0-100 km/h' },
];

export default function RiConfigurator() {
  return (
    <div style={{width:"100%",minHeight:900,backgroundColor:"#07141A",display:"flex",alignItems:"stretch"}}>

      {/* ── Coded background ── */}
      <div style={{flex:1,position:"relative",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 38% 50%, #0D2229 0%, #07141A 68%)"}} />
        <img
          alt="CEER Exobot Sedan"
          src="/tamawal-ceer/png/261-69024.png"
          style={{position:"relative",zIndex:1,width:"88%",maxWidth:900,height:"auto",objectFit:"contain"}}
        />
      </div>

      {/* ── Configurator panel ── */}
      <div data-n="Configurator panel" style={{width:431,flexShrink:0,backgroundColor:"#1F2A2F",position:"relative",minHeight:834}}>

        {/* Content */}
        <div style={{position:"absolute",left:0,top:0,width:431,height:740,display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"6px 24px 24px",boxSizing:"border-box",overflow:"hidden"}}>

          {/* Tabs */}
          <div style={{alignSelf:"stretch",flexShrink:0,display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
            <div style={{display:"flex",gap:20}}>
              {["Variant","Exterior","Color pack","Wheels"].map((tab, i) => (
                <div key={tab} style={{borderBottom: i === 0 ? "1px solid #8A3B2D" : "none", padding:"6px 0 8px"}}>
                  <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,color:"#DADADA",textTransform:"uppercase",letterSpacing:"0.02em",whiteSpace:"nowrap"}}>{tab}</p>
                </div>
              ))}
            </div>
            <ChevronRight size={20} color="#DADADA" />
          </div>

          {/* Title */}
          <div style={{flexShrink:0,display:"flex",gap:14,alignItems:"center",padding:"6px 0 8px"}}>
            <img alt="EXOBOT" src="/tamawal-ceer/png/261-68731.png" style={{width:172,height:24,display:"block",flexShrink:0}} />
            <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:28,color:"#DADADA",textTransform:"uppercase",letterSpacing:"0.02em",whiteSpace:"nowrap"}}>Sedan</p>
          </div>

          <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,color:"#A3ACB0",textTransform:"uppercase",letterSpacing:"0.02em"}}>Variant</p>
          <div style={{height:10,flexShrink:0}} />

          {/* Variant card */}
          <div style={{alignSelf:"stretch",flexShrink:0,position:"relative",border:"1px solid rgba(189,189,189,0.12)",backgroundColor:"rgba(189,189,189,0.04)",display:"flex",flexDirection:"column",padding:"22px 24px",boxSizing:"border-box"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Exobot First Edition</p>
              <div style={{display:"flex",gap:4,alignItems:"center"}}>
                <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,color:"#DADADA",whiteSpace:"nowrap"}}>Total</p>
                <SarIcon size={10} />
                <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,color:"#DADADA",whiteSpace:"nowrap"}}>399,000</p>
              </div>
            </div>
            <div style={{height:4}} />
            <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,color:"#7D888D",whiteSpace:"nowrap"}}>Expected delivery start: Early 2027</p>
            <div style={{height:18}} />
            <div style={{display:"flex",alignItems:"center"}}>
              {specs.map((s, i) => (
                <>
                  {i > 0 && <div key={`div-${i}`} style={{width:1,height:48,backgroundColor:"#36434A",flexShrink:0}} />}
                  <div key={s.value} style={{flex:"1 0 0",display:"flex",flexDirection:"column",gap:2,alignItems:"center"}}>
                    <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:16,lineHeight:"19px",color:"#DADADA",textAlign:"center",letterSpacing:"0.02em"}}>{s.value}</p>
                    <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,color:"#DADADA",textAlign:"center",whiteSpace:"nowrap"}}>{s.label}</p>
                  </div>
                </>
              ))}
            </div>
            <div style={{height:20}} />
            <div style={{display:"flex",gap:8,alignItems:"center",cursor:"pointer"}}>
              <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,color:"#DADADA",textTransform:"uppercase",letterSpacing:"0.02em",whiteSpace:"nowrap"}}>Technical specifications and equipment</p>
              <ArrowRight size={16} color="#DADADA" />
            </div>
          </div>

          <div style={{height:22,flexShrink:0}} />
          <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,color:"#A3ACB0",textTransform:"uppercase",letterSpacing:"0.02em"}}>Exterior</p>
          <div style={{height:10,flexShrink:0}} />

          {/* Exterior card */}
          <div style={{alignSelf:"stretch",flexShrink:0,border:"1px solid rgba(189,189,189,0.12)",backgroundColor:"rgba(189,189,189,0.04)",display:"flex",flexDirection:"column",padding:"26px 24px",boxSizing:"border-box"}}>
            <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,color:"#DADADA",textTransform:"uppercase",letterSpacing:"0.02em"}}>Metallic</p>
            <div style={{height:16}} />
            <div style={{width:72,height:72,backgroundColor:"#8C9EA8",outline:"2px solid rgba(218,218,218,0.4)",outlineOffset:2}} />
            <div style={{height:28}} />
            <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,color:"#DADADA",textTransform:"uppercase",letterSpacing:"0.02em"}}>Tri-coat</p>
            <div style={{height:16}} />
            <div style={{width:72,height:72,backgroundColor:"#C6D2D7",outline:"1px solid rgba(218,218,218,0.2)",outlineOffset:2}} />
          </div>
        </div>

        {/* Footer */}
        <div style={{position:"fixed",bottom:0,right:0,width:431,backgroundColor:"#151E23",borderTop:"1px solid #283339",zIndex:10,boxSizing:"border-box",display:"flex",flexDirection:"column",padding:"18px 20px 12px 25px",gap:6}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,color:"#DADADA",whiteSpace:"nowrap"}}>Total</p>
              <SarIcon size={14} />
              <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,color:"#DADADA",whiteSpace:"nowrap"}}>399,000</p>
              <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,color:"#7D888D",whiteSpace:"nowrap"}}>(Incl. 15% VAT)</p>
            </div>
            <div style={{border:"1px solid rgba(189,189,189,0.3)",padding:"6px 10px",cursor:"pointer"}}>
              <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,color:"#DADADA",textTransform:"uppercase",letterSpacing:"0.02em",whiteSpace:"nowrap"}}>Save build</p>
            </div>
          </div>
          <div style={{display:"flex",gap:4,alignItems:"center"}}>
            <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,color:"#DADADA",whiteSpace:"nowrap"}}>Finance from</p>
            <SarIcon size={14} />
            <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,color:"#DADADA",whiteSpace:"nowrap"}}>99,999.99</p>
            <p style={{margin:0,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,color:"#DADADA",whiteSpace:"nowrap"}}>/mo</p>
            <Info size={13} color="#7D888D" style={{marginLeft:2,flexShrink:0}} />
          </div>
          <div style={{height:8}} />
          <Link href="/tamawal-ceer/register-interest/02-checkout" style={{textDecoration:"none",cursor:"pointer",height:52,position:"relative",display:"flex",justifyContent:"center",alignItems:"center",padding:"12px 32px",boxSizing:"border-box"}}>
            <div style={{position:"absolute",left:0,top:0,right:0,bottom:0}}>
              <div style={{position:"absolute",left:10,top:0,right:10,bottom:0,backgroundColor:"#DADADA"}} />
              <div style={{position:"absolute",left:0,top:10,width:10,bottom:0,backgroundColor:"#DADADA"}} />
              <div style={{position:"absolute",right:0,top:10,width:10,bottom:0,backgroundColor:"#DADADA"}} />
              <img alt="" src="/tamawal-ceer/svg/I261-68802-32-1563.svg" style={{position:"absolute",left:0,top:0,width:10,height:10,display:"block"}} />
              <img alt="" src="/tamawal-ceer/svg/I261-68802-32-1565.svg" style={{position:"absolute",right:0,bottom:0,width:10,height:10,display:"block"}} />
            </div>
            <p style={{margin:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Review your vehicle</p>
          </Link>
        </div>

        {/* Bottom nav */}
        <div style={{position:"absolute",left:0,top:752,width:431,height:82,backgroundColor:"#131B1F",display:"flex"}}>
          <div style={{width:217,height:82,display:"flex",gap:10,justifyContent:"center",alignItems:"center",borderRight:"1px solid #1F2A2F",cursor:"pointer"}}>
            <Globe size={18} color="#9AA5A9" />
            <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:14,color:"#9AA5A9",textTransform:"uppercase",letterSpacing:"0.04em",whiteSpace:"nowrap"}}>Explore</p>
          </div>
          <div style={{flex:1,height:82,display:"flex",gap:10,justifyContent:"center",alignItems:"center",cursor:"pointer"}}>
            <Layers size={16} color="#DADADA" />
            <p style={{margin:0,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:14,color:"#DADADA",textTransform:"uppercase",letterSpacing:"0.04em",whiteSpace:"nowrap"}}>Build</p>
          </div>
        </div>

      </div>
    </div>
  );
}
