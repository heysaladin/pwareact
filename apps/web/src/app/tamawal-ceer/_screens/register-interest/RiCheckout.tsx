'use client';
import Link from 'next/link';
import { useState } from 'react';

// Generated from Figma node 261:68896 (Order Summary Page)
export default function RiCheckout({ onContinue }: { onContinue?: () => void }) {
  const [terms, setTerms] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const bothChecked = terms && marketing;
  return (
    <div data-n="Order Summary Page" style={{width:"100%",minHeight:1400,position:"relative",backgroundColor:"#07141A",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
      <div data-n="Container (Order Summary Page)" style={{width:"100%",height:75,flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
        <div data-n="Container" style={{width:"100%",height:75,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(215,218,212,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div data-n="Navigation:margin" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",padding:"0px 0px 0px 20px",boxSizing:"border-box"}}>
            <div data-n="Navigation" style={{height:74,flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",boxSizing:"border-box"}}>
              <img alt="" data-n="Home" src="/tamawal-ceer/svg/261-68901.svg" style={{height:74,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
              <div data-n="Container" style={{height:74,flexShrink:0,position:"relative",borderRight:"1px solid rgba(215,218,212,0.2)",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 26px 0px 26px"}}>
                <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                  <p data-n="EXPLORE EXOBOT" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,lineHeight:"14.4px",color:"#CFCFCF",textTransform:"uppercase",whiteSpace:"nowrap"}}>EXPLORE EXOBOT</p>
                </div>
                <img alt="" data-n="Text" src="/tamawal-ceer/svg/261-68917.svg" style={{width:14,height:48,flexShrink:0,position:"relative",opacity:0.8,display:"block",maxWidth:"none"}} />
                <div data-n="Text" style={{position:"absolute",left:0,top:74,width:0,height:1,backgroundColor:"#1D2D33"}} />
              </div>
              <div data-n="Container" style={{height:74,flexShrink:0,position:"relative",borderRight:"1px solid rgba(215,218,212,0.2)",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 26px 0px 26px"}}>
                <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                  <p data-n="DISCOVER" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,lineHeight:"14.4px",color:"#CFCFCF",textTransform:"uppercase",whiteSpace:"nowrap"}}>DISCOVER</p>
                </div>
                <img alt="" data-n="Text" src="/tamawal-ceer/svg/261-68924.svg" style={{width:14,height:48,flexShrink:0,position:"relative",opacity:0.8,display:"block",maxWidth:"none"}} />
                <div data-n="Text" style={{position:"absolute",left:0,top:74,width:0,height:1,backgroundColor:"#1D2D33"}} />
              </div>
            </div>
          </div>
          <div data-n="Container:margin" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",padding:"0px 38px 0px 10px",boxSizing:"border-box"}}>
            <div data-n="Container" style={{height:74,flexShrink:0,position:"relative",display:"flex",gap:25,alignItems:"center",boxSizing:"border-box"}}>
              <div data-n="Container" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",padding:"0px 20px 0px 0px",boxSizing:"border-box"}}>
                <img alt="" data-n="Image (Language selector)" src="/tamawal-ceer/svg/261-68931.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                  <p data-n="SA - EN" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,lineHeight:"14.4px",color:"#CFCFCF",whiteSpace:"nowrap"}}>SA - EN</p>
                </div>
                <div data-n="Text" style={{position:"absolute",left:97.34,top:-10,width:1,height:40,backgroundColor:"rgba(215,218,212,0.2)"}} />
              </div>
              <img alt="" data-n="Image" src="/tamawal-ceer/svg/261-68940.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
              <div data-n="Button" style={{flexShrink:0,position:"relative",backgroundColor:"#D7DAD4",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"20px 32px 20px 32px",boxSizing:"border-box"}}>
                <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"center",boxSizing:"border-box"}}>
                  <p data-n="Build yours" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,lineHeight:"10.8px",color:"#1D2D33",textAlign:"center",whiteSpace:"nowrap"}}>Build yours </p>
                </div>
                <img alt="" data-n="Icon" src="/tamawal-ceer/svg/261-68946.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div data-n="Body" style={{height:3388,alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#07141A",display:"flex",justifyContent:"center"}}>
        <div data-n="AppRoot" style={{position:"relative",width:"100%",flexShrink:0,height:3423,backgroundColor:"#07141A"}}>
          <div data-n="CxStorefront" style={{position:"absolute",left:0,top:0,width:"100%",height:3298,backgroundColor:"#07141A",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
            <div data-n="CxPageLayout" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#07141A",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
              <div data-n="CxPageSlot" style={{height:0,flexShrink:0,position:"relative",display:"flex",justifyContent:"center",alignItems:"flex-start",boxSizing:"border-box"}}>
                <div data-n="AppMultiSiteHeader" style={{flex:"1 0 0",minWidth:0,alignSelf:"stretch",position:"relative"}}>
                  <div data-n="AppCeerHeader" style={{position:"absolute",left:0,top:0,width:1223,height:75,borderBottom:"1px solid rgba(215,218,212,0.2)",boxSizing:"border-box",display:"none",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div data-n="Navigation" style={{width:421.99,height:74,flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",padding:"0px 0px 0px 20px",boxSizing:"border-box"}}>
                      <img alt="" data-n="Home" src="/tamawal-ceer/svg/261-68958.svg" style={{height:74,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Container" style={{height:74,flexShrink:0,position:"relative",borderRight:"1px solid rgba(215,218,212,0.2)",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 26px 0px 26px"}}>
                        <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                          <p data-n="EXPLORE EXOBOT" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,lineHeight:"14.4px",color:"#CFCFCF",textTransform:"uppercase",whiteSpace:"nowrap"}}>EXPLORE EXOBOT</p>
                        </div>
                        <img alt="" data-n="Text" src="/tamawal-ceer/svg/261-68974.svg" style={{width:14,height:48,flexShrink:0,position:"relative",opacity:0.8,display:"block",maxWidth:"none"}} />
                        <div data-n="Text" style={{position:"absolute",left:0,top:74,width:0,height:1,backgroundColor:"#1D2D33"}} />
                      </div>
                      <div data-n="Container" style={{height:74,flexShrink:0,position:"relative",borderRight:"1px solid rgba(215,218,212,0.2)",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 26px 0px 26px"}}>
                        <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                          <p data-n="DISCOVER" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,lineHeight:"14.4px",color:"#CFCFCF",textTransform:"uppercase",whiteSpace:"nowrap"}}>DISCOVER</p>
                        </div>
                        <img alt="" data-n="Text" src="/tamawal-ceer/svg/261-68981.svg" style={{width:14,height:48,flexShrink:0,position:"relative",opacity:0.8,display:"block",maxWidth:"none"}} />
                        <div data-n="Text" style={{position:"absolute",left:0,top:74,width:0,height:1,backgroundColor:"#1D2D33"}} />
                      </div>
                    </div>
                    <div data-n="Container" style={{width:365,height:74,flexShrink:0,position:"relative",display:"flex",gap:25,alignItems:"center",padding:"0px 38px 0px 10px",boxSizing:"border-box"}}>
                      <div data-n="Container" style={{flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"center",padding:"0px 20px 0px 0px",boxSizing:"border-box"}}>
                        <img alt="" data-n="Image (Language selector)" src="/tamawal-ceer/svg/261-68987.svg" style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                        <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                          <p data-n="SA - EN" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,lineHeight:"14.4px",color:"#CFCFCF",whiteSpace:"nowrap"}}>SA - EN</p>
                        </div>
                        <div data-n="Text" style={{position:"absolute",left:97.34,top:-10,width:1,height:40,backgroundColor:"rgba(215,218,212,0.2)"}} />
                      </div>
                      <img alt="" data-n="Image" src="/tamawal-ceer/svg/261-68996.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      <div data-n="Button" style={{flexShrink:0,position:"relative",backgroundColor:"#D7DAD4",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"20px 32px 20px 32px",boxSizing:"border-box"}}>
                        <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"center",boxSizing:"border-box"}}>
                          <p data-n="Build yours" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:9,lineHeight:"10.8px",color:"#1D2D33",textAlign:"center",whiteSpace:"nowrap"}}>Build yours </p>
                        </div>
                        <img alt="" data-n="Icon" src="/tamawal-ceer/svg/261-69002.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div data-n="CxPageSlot" style={{height:3298,alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                <div data-n="Container" style={{height:2661.38,width:1223,margin:"0 auto",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"grid",gridTemplateColumns:"1223px",gridTemplateRows:"2611.38px 0px 0px",boxSizing:"border-box"}}>
                  <div data-n="Container" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"grid",gridTemplateColumns:"583px 550px",gridTemplateRows:"2531.38px",rowGap:10,columnGap:10,padding:40,boxSizing:"border-box"}}>
                    <div data-n="Section" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:10,boxSizing:"border-box"}}>
                      <div data-n="AppCeerSummaryOrderDetails" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                        <div data-n="Container" style={{height:41.59,alignSelf:"stretch",flexShrink:0,position:"relative"}}>
                          <div data-n="Button" style={{position:"absolute",left:0,top:0,width:262,height:30,display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                            <img alt="" data-n="Image (Back)" src="/tamawal-ceer/svg/261-69012.svg" style={{width:30,height:30,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                            <p data-n="Return to Configurator" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#BDBDBD",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Return to Configurator</p>
                          </div>
                        </div>
                        <div data-n="Container" style={{width:563,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"24px 0px 0px 0px",boxSizing:"border-box"}}>
                          <div data-n="Heading 1" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                            <p data-n="Review Your Order" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"24.44px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Review Your Order</p>
                          </div>
                          <div data-n="Container:margin" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"24px 0px 0px 0px",boxSizing:"border-box"}}>
                            <div data-n="Container" style={{width:563,flexShrink:0,position:"relative",backgroundColor:"#1D2D33",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"50px 60px 50px 50px",boxSizing:"border-box"}}>
                              <img alt="" data-n="image 3775" src="/tamawal-ceer/png/261-69024.png" style={{height:254.81,alignSelf:"stretch",flexShrink:0,position:"relative",width:453,display:"block",maxWidth:"none"}} />
                              <div data-n="Container" style={{width:453,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"50px 0px 0px 0px",boxSizing:"border-box"}}>
                                <div data-n="Heading 2" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                  <p data-n="Configuration" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,lineHeight:"13.44px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Configuration</p>
                                </div>
                                <div data-n="Container:margin" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"30px 0px 0px 0px",boxSizing:"border-box"}}>
                                  <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"216.5px 216.5px",gridTemplateRows:"72.4px 72.4px 112.4px 203.59px",rowGap:20,columnGap:20,boxSizing:"border-box"}}>
                                    <div data-n="Container" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"0px 0px 24px 0px"}}>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Variant" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23.4px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Variant</p>
                                      </div>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                                        <p data-n="EXOBOT SUV FIRST EDITION" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"18px",color:"#DADADA",whiteSpace:"nowrap"}}>EXOBOT SUV FIRST EDITION</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{gridRow:"1 / span 1",gridColumn:"2 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"0px 0px 24px 0px"}}>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Model Year" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23.4px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Model Year</p>
                                      </div>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                                        <p data-n="2027" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"18px",color:"#DADADA",whiteSpace:"nowrap"}}>2027</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"0px 0px 24px 0px"}}>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Exterior Color" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23.4px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Exterior Color</p>
                                      </div>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                                        <p data-n="HARRAT GREY METALLIC" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"18px",color:"#DADADA",whiteSpace:"nowrap"}}>HARRAT GREY METALLIC</p>
                                        <div data-n="Text" style={{width:60,height:18,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 0px 6px",boxSizing:"border-box"}}>
                                          <p data-n="[Included]" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#00967E",whiteSpace:"nowrap"}}>[Included]</p>
                                        </div>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{gridRow:"2 / span 1",gridColumn:"2 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"0px 0px 24px 0px"}}>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Exterior Color Pack" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23.4px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Exterior Color Pack</p>
                                      </div>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                                        <p data-n="BLACK FIRST EDITION" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"18px",color:"#DADADA",whiteSpace:"nowrap"}}>BLACK FIRST EDITION</p>
                                        <div data-n="Text" style={{width:60,height:18,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 0px 6px",boxSizing:"border-box"}}>
                                          <p data-n="[Included]" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#00967E",whiteSpace:"nowrap"}}>[Included]</p>
                                        </div>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{gridRow:"3 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"0px 0px 24px 0px"}}>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Wheels and Tires" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23.4px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Wheels and Tires</p>
                                      </div>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="BLACK ALLOY WHEELS - 22 FRONT · 24 REAR · BLACK " style={{margin:0,width:217,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"18px",color:"#DADADA"}}>BLACK ALLOY WHEELS - 22&quot; FRONT · 24&quot; REAR · BLACK WHEELS</p>
                                        </div>
                                        <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="[Included]" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#00967E",whiteSpace:"nowrap"}}>[Included]</p>
                                        </div>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{gridRow:"3 / span 1",gridColumn:"2 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"0px 0px 24px 0px"}}>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Interior Material and Color" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23.4px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Interior Material and Color</p>
                                      </div>
                                      <div data-n="Text" style={{height:42,alignSelf:"stretch",flexShrink:0,position:"relative"}}>
                                        <p data-n="BLACK & RED NAPPA LEATHER" style={{margin:0,position:"absolute",left:0,top:4.5,height:18,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"18px",color:"#DADADA",whiteSpace:"nowrap"}}>BLACK &amp; RED NAPPA LEATHER</p>
                                        <p data-n="[Included]" style={{margin:0,position:"absolute",left:6,top:24,height:18,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#00967E",whiteSpace:"nowrap"}}>[Included]</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{gridRow:"4 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"0px 0px 24px 0px"}}>
                                      <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Option" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23.4px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Option</p>
                                      </div>
                                      <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <div data-n="Container" style={{width:216.5,height:44.8,flexShrink:0,position:"relative"}}>
                                          <p data-n="SWITCHABLE TINT – LOWER DOOR" style={{margin:0,position:"absolute",left:0,top:4.5,height:21,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"20.8px",color:"#DADADA",whiteSpace:"nowrap"}}>SWITCHABLE TINT – LOWER DOOR</p>
                                          <p data-n="[Included]" style={{margin:0,position:"absolute",left:6,top:26.8,height:18,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#00967E",whiteSpace:"nowrap"}}>[Included]</p>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                                          <p data-n="DRIFT MODE" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"20.8px",color:"#DADADA",whiteSpace:"nowrap"}}>DRIFT MODE</p>
                                          <div data-n="Text" style={{width:60,height:18,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 0px 6px",boxSizing:"border-box"}}>
                                            <p data-n="[Included]" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#00967E",whiteSpace:"nowrap"}}>[Included]</p>
                                          </div>
                                        </div>
                                        <div data-n="Container" style={{width:216.5,height:44.8,flexShrink:0,position:"relative"}}>
                                          <p data-n="FIRST EDITION FLOOR MATS" style={{margin:0,position:"absolute",left:0,top:4.5,height:21,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"20.8px",color:"#DADADA",whiteSpace:"nowrap"}}>FIRST EDITION FLOOR MATS</p>
                                          <p data-n="[Included]" style={{margin:0,position:"absolute",left:6,top:26.8,height:18,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#00967E",whiteSpace:"nowrap"}}>[Included]</p>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                                          <p data-n="COMPANION PACK" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"20.8px",color:"#DADADA",whiteSpace:"nowrap"}}>COMPANION PACK</p>
                                          <div data-n="Text" style={{width:60,height:18,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 0px 6px",boxSizing:"border-box"}}>
                                            <p data-n="[Included]" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#00967E",whiteSpace:"nowrap"}}>[Included]</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div data-n="Container:margin" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"50px 0px 0px 0px",boxSizing:"border-box"}}>
                                <div data-n="dropdown" style={{width:453,flexShrink:0,position:"relative",backgroundColor:"#384C53",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                  <div data-n="Container (Order Summary Page)" style={{height:51.4,alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 16px 20px",boxSizing:"border-box"}}>
                                    <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                      <p data-n="Features Summary" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Features Summary</p>
                                    </div>
                                    <img alt="" data-n="Text" src="/tamawal-ceer/svg/261-69091.svg" style={{width:16,height:19.4,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                  </div>
                                  <div data-n="Container (Order Summary Page)" style={{height:676.13,alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 20px 20px 20px",boxSizing:"border-box"}}>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",gap:20,alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Driveline" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Driveline</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Tri-Motor AWD" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Tri-Motor AWD</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",gap:20,alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Maximum Power" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Maximum Power</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="625 kW/ 850 hp" style={{margin:0,width:85,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA"}}>625 kW/ 850 hp</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Acceleration (0-100 km/h)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Acceleration (0-100 km/h)</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="2.9 s" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>2.9 s</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Estimated NEDC Range" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Estimated NEDC Range</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="560 km" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>560 km</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Top Speed" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Top Speed</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="210 km\h" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>210 km\h</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="DC Charging Power (max)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>DC Charging Power (max)</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="250 kW" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>250 kW</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="AC Charging Power" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>AC Charging Power</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="11 kW" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>11 kW</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Battery Capacity (nominal)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Battery Capacity (nominal)</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="112 kWh NCM" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>112 kWh NCM</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Maximum Torque" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Maximum Torque</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="1,000 Nm" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>1,000 Nm</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",gap:20,alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Front Suspension" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Front Suspension</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Double Wishbone" style={{margin:0,width:85,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA"}}>Double Wishbone</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Rear Suspension" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Rear Suspension</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Multi-link" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Multi-link</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Dual-Chamber Air Suspension" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Dual-Chamber Air Suspension</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Standard" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Standard</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Steer-By-Wire" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Steer-By-Wire</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Standard" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Standard</p>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px",boxSizing:"border-box"}}>
                                      <div data-n="Text" style={{width:308,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="Trunk Capacity (L)" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Trunk Capacity (L)</p>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="402" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>402</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div data-n="Container" style={{width:453,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"50px 0px 0px 0px",boxSizing:"border-box"}}>
                                <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                                  <div data-n="Heading 2" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                    <p data-n="Accessories" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,lineHeight:"13.44px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Accessories</p>
                                  </div>
                                  <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                    <p data-n="1 Item" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>1 Item </p>
                                  </div>
                                </div>
                                <div data-n="Container" style={{width:453,height:140,flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:20,alignItems:"flex-start",padding:"24px 0px 12px 0px",boxSizing:"border-box"}}>
                                  <div data-n="Container" style={{width:300,height:104,flexShrink:0,position:"relative",backgroundColor:"rgba(96,117,125,0.22)",display:"flex",gap:20,alignItems:"center",padding:12,boxSizing:"border-box"}}>
                                    <div data-n="Container" style={{width:142,height:80,flexShrink:0,position:"relative",backgroundColor:"#24353D",overflow:"hidden",display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                                      <div data-n="Image (CEER Wall Charger and Installation¹)" style={{width:142,height:80,flexShrink:0,position:"relative",overflow:"hidden"}} />
                                    </div>
                                    <div data-n="Container" style={{height:80,flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
                                      <div data-n="Text" style={{width:114,height:45,flexShrink:0,position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="CEER WALL CHARGER AND INSTALLATION¹" style={{margin:0,width:114,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:12,lineHeight:"15px",color:"#DADADA",textTransform:"uppercase"}}>CEER WALL CHARGER AND INSTALLATION¹ </p>
                                      </div>
                                      <div data-n="Bold Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="⃁0.00" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"18px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁0.00 </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div data-n="Section" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"453px",gridTemplateRows:"370.2px",rowGap:16,columnGap:16,boxSizing:"border-box"}}>
                                <div data-n="Container:margin" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"30px 0px 0px 0px",boxSizing:"border-box"}}>
                                  <div data-n="Container" style={{width:453,height:340.2,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                    <div data-n="Heading 2" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                      <p data-n="Companion Pack" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"10px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Companion Pack</p>
                                    </div>
                                    <div data-n="Container:margin" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"20px 0px 0px 0px",boxSizing:"border-box"}}>
                                      <div data-n="Container" style={{width:453,flexShrink:0,position:"relative",backgroundColor:"rgba(56,76,83,0.8)",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                                        <div data-n="Container" style={{width:413,height:40,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 20px 0px",boxSizing:"border-box"}}>
                                          <p data-n="Included" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Included </p>
                                        </div>
                                        <div data-n="Container" style={{width:413,height:231,flexShrink:0,position:"relative"}}>
                                          <div data-n="List" style={{position:"absolute",left:0,top:0,width:413,height:124,display:"grid",gridTemplateColumns:"413px",gridTemplateRows:"31px 31px 31px 31px",boxSizing:"border-box"}}>
                                            <div data-n="List Item" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",padding:"3px 0px 3px 0px",boxSizing:"border-box"}}>
                                              <div data-n="Icon:margin" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                              <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                                <p data-n="8-year / 200,000 km battery warranty" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"25px",color:"#DADADA",whiteSpace:"nowrap"}}>8-year / 200,000 km battery warranty</p>
                                              </div>
                                            </div>
                                            <div data-n="List Item" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",padding:"3px 0px 3px 0px",boxSizing:"border-box"}}>
                                              <div data-n="Icon:margin" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                              <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                                <p data-n="6-year / 200,000 km vehicle warranty" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"25px",color:"#DADADA",whiteSpace:"nowrap"}}>6-year / 200,000 km vehicle warranty</p>
                                              </div>
                                            </div>
                                            <div data-n="List Item" style={{gridRow:"3 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",padding:"3px 0px 3px 0px",boxSizing:"border-box"}}>
                                              <div data-n="Icon:margin" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                              <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                                <p data-n="6-year / 200,000 km scheduled maintenance" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"25px",color:"#DADADA",whiteSpace:"nowrap"}}>6-year / 200,000 km scheduled maintenance</p>
                                              </div>
                                            </div>
                                            <div data-n="List Item" style={{gridRow:"4 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",padding:"3px 0px 3px 0px",boxSizing:"border-box"}}>
                                              <div data-n="Icon:margin" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                              <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                                <p data-n="6-year 24/7 roadside assistance" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"25px",color:"#DADADA",whiteSpace:"nowrap"}}>6-year 24/7 roadside assistance</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div data-n="Container" style={{position:"absolute",left:0,top:144,width:410,height:87,backgroundColor:"#1D2D33",borderTop:"1px solid #00967E",boxSizing:"border-box",display:"flex",gap:10,alignItems:"flex-start",padding:20}}>
                                            <div data-n="Container:margin" style={{width:18,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                            <div data-n="Container" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:10,alignItems:"flex-start",boxSizing:"border-box"}}>
                                              <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                                <p data-n="PREMIUM CONNECTIVITY" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"10px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>PREMIUM CONNECTIVITY</p>
                                              </div>
                                              <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                                <p data-n="6-MONTH PREMIUM CONNECTIVITY" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:12,lineHeight:"12px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>6-MONTH PREMIUM CONNECTIVITY</p>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div data-n="Container:margin" style={{height:755.55,alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                <div data-n="Container" style={{position:"absolute",left:0,top:50,width:453,height:755.55,display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                  <div data-n="Container" style={{position:"absolute",left:-50,top:0,width:563,height:755.55,backgroundColor:"#384C53",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"50px 60px 50px 50px",boxSizing:"border-box"}}>
                                    <div data-n="Heading 2" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                      <p data-n="Pricing and delivery" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,lineHeight:"13.44px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Pricing and delivery</p>
                                    </div>
                                    <div data-n="Container:margin" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"12px 0px 0px 0px",boxSizing:"border-box"}}>
                                      <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderTop:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Base Vehicle Price" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Base Vehicle Price</p>
                                          </div>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                            <p data-n="⃁ 399,000.00" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 399,000.00</p>
                                          </div>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Sum of Selected Options" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Sum of Selected Options</p>
                                          </div>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                            <p data-n="Included" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Included</p>
                                          </div>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Price for Accessories" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Price for Accessories</p>
                                          </div>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                            <p data-n="Included" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Included</p>
                                          </div>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Companion Pack" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Companion Pack</p>
                                          </div>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                            <p data-n="Included" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Included </p>
                                          </div>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Logistics Fee" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Logistics Fee</p>
                                          </div>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                            <p data-n="Complimentary" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Complimentary </p>
                                          </div>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.05)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Admin and Registration Fee" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Admin and Registration Fee</p>
                                          </div>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                            <p data-n="⃁ 900.00" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 900.00 </p>
                                          </div>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Total Price" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:22,lineHeight:"35.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Total Price</p>
                                            <div data-n="Subscript:translate" style={{width:6.46,height:0,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 0px 2px",boxSizing:"border-box"}}>
                                              <div data-n="Subscript" style={{position:"absolute",left:2,top:2,width:4.46,height:0,opacity:0.6,display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                                <p data-n="2" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:8,lineHeight:"0px",color:"#DADADA",whiteSpace:"nowrap"}}>2</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                            <p data-n="⃁ 399,900.00" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:18,lineHeight:"28.8px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 399,900.00 </p>
                                          </div>
                                        </div>
                                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(255,255,255,0.08)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0px 12px 0px"}}>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Expression of Interest Fee" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:22,lineHeight:"35.2px",color:"#DADADA",whiteSpace:"nowrap"}}>Expression of Interest Fee</p>
                                            <div data-n="Subscript:translate" style={{width:6.43,height:0,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 0px 2px",boxSizing:"border-box"}}>
                                              <div data-n="Subscript" style={{position:"absolute",left:2,top:2,width:4.43,height:0,opacity:0.6,display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                                <p data-n="3" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:8,lineHeight:"0px",color:"#DADADA",whiteSpace:"nowrap"}}>3</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                            <p data-n="⃁ 1,000.00" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:18,lineHeight:"28.8px",color:"#DADADA",whiteSpace:"nowrap"}}>⃁ 1,000.00</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div data-n="Container" style={{width:453,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",padding:"20px 0px 0px 0px",boxSizing:"border-box"}}>
                                      <div data-n="Paragraph" style={{width:453,height:50,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 24px 0px",boxSizing:"border-box"}}>
                                        <p data-n="Expected delivery start: Early 2027" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Expected delivery start: Early 2027</p>
                                      </div>
                                      <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="1." style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"19.6px",color:"#DADADA",whiteSpace:"nowrap"}}>1.</p>
                                        </div>
                                        <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="Complimentary charger installation allowance: up t" style={{margin:0,width:438,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"19.6px",color:"#DADADA"}}>Complimentary charger installation allowance: up to ⃁ 2,000. Any additional costs are payable by the customer.</p>
                                        </div>
                                      </div>
                                      <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="2." style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"19.6px",color:"#DADADA",whiteSpace:"nowrap"}}>2.</p>
                                        </div>
                                        <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="Prices shown include 15% VAT and reflect CEER’s cu" style={{margin:0,width:438,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"19.6px",color:"#DADADA"}}>Prices shown include 15% VAT and reflect CEER’s current official pricing in Saudi Arabia (SAR). Pricing outside KSA is subject to change.</p>
                                        </div>
                                      </div>
                                      <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="3." style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:14,lineHeight:"19.6px",color:"#DADADA",whiteSpace:"nowrap"}}>3.</p>
                                        </div>
                                        <div data-n="Text" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="Included in total price" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"19.6px",color:"#DADADA",whiteSpace:"nowrap"}}>Included in total price</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div data-n="Frame 427322806" style={{gridRow:"1 / span 1",gridColumn:"2 / span 1",justifySelf:"start",alignSelf:"start",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",boxSizing:"border-box"}}>
                      <div data-n="Actionable-Sidebar" style={{width:550,flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"125px 15px 32px 15px",boxSizing:"border-box"}}>
                        <div data-n="AppCeermotorsRegistration (Order Summary Page)" style={{width:520,height:695.8,flexShrink:0,position:"relative"}}>
                          <div data-n="Form" style={{position:"absolute",left:0,top:0,width:520,height:695.8,display:"grid",gridTemplateColumns:"520px",gridTemplateRows:"89.8px 52px 554px",boxSizing:"border-box"}}>
                            <div data-n="Container:margin" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"5px 0px 24px 0px",boxSizing:"border-box"}}>
                              <div data-n="Container" style={{width:520,height:60.8,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 20px 0px 20px",boxSizing:"border-box"}}>
                                <div data-n="Heading 2" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                  <p data-n="RESERVATION" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:18,lineHeight:"22px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>RESERVATION</p>
                                </div>
                                <div data-n="Paragraph:margin" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"10px 0px 0px 0px",boxSizing:"border-box"}}>
                                  <div data-n="Paragraph" style={{height:28.8,alignSelf:"stretch",flexShrink:0,position:"relative"}}>
                                    <p data-n="Already a customer?" style={{margin:0,position:"absolute",left:0,top:6,height:29,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:18,lineHeight:"28.8px",color:"#B8BDC2",whiteSpace:"nowrap"}}>Already a customer? </p>
                                    <div data-n="Button" style={{position:"absolute",left:173.27,top:2,width:103.09,height:25.59,opacity:0.4}}>
                                      <p data-n="Please login →" style={{margin:0,position:"absolute",left:0,top:6,height:26,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:16,lineHeight:"25.6px",color:"#DADADA",textDecoration:"underline",textAlign:"center",whiteSpace:"nowrap"}}>Please login →</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div data-n="Container" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:25,alignItems:"center",padding:"0px 20px 0px 20px",boxSizing:"border-box"}}>
                              <div data-n="Button" style={{height:52,flexShrink:0,position:"relative",borderBottom:"1px solid #D67229",boxSizing:"border-box",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"0px 0px 8px 0px"}}>
                                <p data-n="VERIFY IDENTITY" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>VERIFY IDENTITY </p>
                              </div>
                              <img alt="" data-n="Text:margin" src="/tamawal-ceer/svg/I261-69308-195-40146.svg" style={{flexShrink:0,position:"relative",opacity:0.3,display:"block",maxWidth:"none"}} />
                              <div data-n="Button" style={{height:52,flexShrink:0,position:"relative",borderBottom:"1px solid #384C53",boxSizing:"border-box",opacity:0.3,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"0px 0px 8px 0px"}}>
                                <p data-n="PAYMENT DETAILS" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>PAYMENT DETAILS </p>
                              </div>
                              <img alt="" data-n="Text:margin" src="/tamawal-ceer/svg/I261-69308-195-40287.svg" style={{flexShrink:0,position:"relative",opacity:0.3,display:"block",maxWidth:"none"}} />
                              <div data-n="Button" style={{height:52,flexShrink:0,position:"relative",borderBottom:"1px solid #384C53",boxSizing:"border-box",opacity:0.3,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"0px 0px 8px 0px"}}>
                                <p data-n="Explore Financing" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Get Financing</p>
                              </div>
                            </div>
                            <div data-n="Container" style={{gridRow:"3 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                              <div data-n="Container" style={{height:28.22,alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box"}}>
                                <div data-n="Heading 3" style={{position:"absolute",left:0,top:3,width:141,height:17,opacity:0.6,display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 4px 0px",boxSizing:"border-box"}}>
                                  <p data-n="Personal Details" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:700,fontSize:10,lineHeight:"12.22px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Personal Details</p>
                                </div>
                                <div data-n="Text" style={{position:"absolute",left:405,top:0,width:76,height:18,opacity:0.8,display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                  <p data-n="*Required field" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:11,lineHeight:"17.6px",color:"#BDBDBD",whiteSpace:"nowrap"}}>*Required field</p>
                                </div>
                              </div>
                              <div data-n="Container" style={{width:480,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"20px 0px 0px 0px",boxSizing:"border-box"}}>
                                <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"232px 232px",gridTemplateRows:"91.2px",rowGap:16,columnGap:16,boxSizing:"border-box"}}>
                                  <div data-n="Label:margin" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 14px 0px",boxSizing:"border-box"}}>
                                    <div data-n="Label" style={{flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"232px",gridTemplateRows:"19.2px 52px",rowGap:6,columnGap:6,boxSizing:"border-box"}}>
                                      <div data-n="Text" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                                        <p data-n="First name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#CFCFCF",whiteSpace:"nowrap"}}>First name</p>
                                        <div data-n="Text" style={{width:6,height:17,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"5px 0px 0px 0px",boxSizing:"border-box"}}>
                                          <p data-n="*" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:12,lineHeight:"12px",color:"#DADADA",whiteSpace:"nowrap"}}>*</p>
                                        </div>
                                      </div>
                                      <div data-n="Text Input" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",height:52,justifySelf:"stretch",alignSelf:"start",minWidth:0,minHeight:0,position:"relative",backgroundColor:"#16252B",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",padding:"0px 10px 0px 10px"}}>
                                        <p data-n="Sholahuddin" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA"}}>Sholahuddin</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div data-n="Label:margin" style={{gridRow:"1 / span 1",gridColumn:"2 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 14px 0px",boxSizing:"border-box"}}>
                                    <div data-n="Label" style={{flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"232px",gridTemplateRows:"19.2px 52px",rowGap:6,columnGap:6,boxSizing:"border-box"}}>
                                      <div data-n="Text" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                                        <p data-n="Last name" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#CFCFCF",whiteSpace:"nowrap"}}>Last name</p>
                                        <div data-n="Text" style={{width:6,height:17,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"5px 0px 0px 0px",boxSizing:"border-box"}}>
                                          <p data-n="*" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:12,lineHeight:"12px",color:"#DADADA",whiteSpace:"nowrap"}}>*</p>
                                        </div>
                                      </div>
                                      <div data-n="Text Input" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",height:52,justifySelf:"stretch",alignSelf:"start",minWidth:0,minHeight:0,position:"relative",backgroundColor:"#16252B",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",padding:"0px 10px 0px 10px"}}>
                                        <p data-n="Mohammed" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA"}}>Mohammed</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div data-n="Label" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"480px",gridTemplateRows:"19.2px 52px",rowGap:6,columnGap:6,boxSizing:"border-box"}}>
                                  <div data-n="Text" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                                    <p data-n="Email" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#CFCFCF",whiteSpace:"nowrap"}}>Email</p>
                                    <div data-n="Text" style={{width:6,height:17,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"5px 0px 0px 0px",boxSizing:"border-box"}}>
                                      <p data-n="*" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:12,lineHeight:"12px",color:"#DADADA",whiteSpace:"nowrap"}}>*</p>
                                    </div>
                                  </div>
                                  <div data-n="Text Input" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",height:52,justifySelf:"stretch",alignSelf:"start",minWidth:0,minHeight:0,position:"relative",backgroundColor:"#16252B",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",padding:"0px 10px 0px 10px"}}>
                                    <p data-n="saladin@tamawal.sa" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA"}}>saladin@tamawal.sa</p>
                                  </div>
                                </div>
                                <div data-n="Container:margin" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"14px 0px 0px 0px",boxSizing:"border-box"}}>
                                  <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"232px 232px",gridTemplateRows:"91.2px",rowGap:16,columnGap:16,boxSizing:"border-box"}}>
                                    <div data-n="Label:margin" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 14px 0px",boxSizing:"border-box"}}>
                                      <div data-n="Label" style={{flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"232px",gridTemplateRows:"19.2px 52px",rowGap:6,columnGap:6,boxSizing:"border-box"}}>
                                        <div data-n="Text" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                                          <p data-n="Gender" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#CFCFCF",whiteSpace:"nowrap"}}>Gender</p>
                                        </div>
                                        <div data-n="Dropdown" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",width:232,height:52,justifySelf:"start",alignSelf:"start",minWidth:0,minHeight:0,position:"relative",backgroundImage:"url(/tamawal-ceer/img/539e66da3c6cfe38af7b2a91f1b481f06198a749.png)",backgroundSize:"12px 12px",backgroundPosition:"0px 20px",backgroundRepeat:"no-repeat",backgroundColor:"#16252B",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",overflow:"hidden"}}>
                                          <div data-n="Container" style={{position:"absolute",left:10,top:0,width:182,height:51,overflow:"hidden",display:"flex",alignItems:"center",boxSizing:"border-box"}}>
                                            <p data-n="Male" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"22.4px",color:"#DADADA",whiteSpace:"nowrap"}}>Male</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div data-n="Label:margin" style={{gridRow:"1 / span 1",gridColumn:"2 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 14px 0px",boxSizing:"border-box"}}>
                                      <div data-n="Label" style={{flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"232px",gridTemplateRows:"19.2px 52px",rowGap:6,columnGap:6,boxSizing:"border-box"}}>
                                        <div data-n="Text" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                                          <p data-n="Date of Birth" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#CFCFCF",whiteSpace:"nowrap"}}>Date of Birth</p>
                                        </div>
                                        <div data-n="Container" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",width:232,justifySelf:"start",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <div data-n="Text Input" style={{height:52,alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#16252B",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",padding:"0px 40px 0px 10px"}}>
                                            <p data-n="24/03/2008" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#DADADA"}}>24/03/2008</p>
                                          </div>
                                          <img alt="" data-n="Text" src="/tamawal-ceer/svg/I261-69308-195-40199.svg" style={{position:"absolute",left:203,top:19,width:14,height:14,display:"block",maxWidth:"none"}} />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div data-n="Label" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"grid",gridTemplateColumns:"480px",gridTemplateRows:"19.2px 52px",rowGap:6,columnGap:6,boxSizing:"border-box"}}>
                                  <div data-n="Text" style={{gridRow:"1 / span 1",gridColumn:"1 / span 1",justifySelf:"stretch",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                                    <p data-n="Mobile" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"19.2px",color:"#CFCFCF",whiteSpace:"nowrap"}}>Mobile</p>
                                    <div data-n="Text" style={{width:6,height:17,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"5px 0px 0px 0px",boxSizing:"border-box"}}>
                                      <p data-n="*" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:12,lineHeight:"12px",color:"#DADADA",whiteSpace:"nowrap"}}>*</p>
                                    </div>
                                  </div>
                                  <div data-n="Container" style={{gridRow:"2 / span 1",gridColumn:"1 / span 1",width:480,justifySelf:"start",alignSelf:"stretch",minWidth:0,minHeight:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
                                    <div data-n="Container" style={{height:52,flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",alignItems:"center",padding:"0px 10px 0px 10px"}}>
                                      <div data-n="Container" style={{height:51,flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",padding:"0px 4px 0px 0px",boxSizing:"border-box"}}>
                                        <img alt="" data-n="Image (Saudi Arabia)" src="/tamawal-ceer/svg/I261-69308-195-40212.svg" style={{width:22,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                        <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                          <p data-n="SA" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"22.4px",color:"#DADADA",whiteSpace:"nowrap"}}>SA</p>
                                        </div>
                                      </div>
                                      <div data-n="Container:margin" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",padding:"0px 16px 0px 16px",boxSizing:"border-box"}}>
                                        <div data-n="Container" style={{width:1,height:20,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}} />
                                      </div>
                                      <div data-n="Text Input" style={{height:52,flex:"1 0 0",minWidth:0,position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="590023060" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"22.4px",color:"#DADADA"}}>590023060</p>
                                      </div>
                                    </div>
                                    <div data-n="Button" style={{width:130,height:52,flexShrink:0,position:"relative",backgroundImage:"url(/tamawal-ceer/img/779ea2408857543c87229d5c1d3826df00c2df3d.png)",backgroundSize:"130px 52px",backgroundPosition:"0px 0px",backgroundRepeat:"no-repeat",display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box"}}>
                                      <p data-n="Send OTP" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"16px",letterSpacing:"1.5px",color:"#DADADA",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Send OTP</p>
                                    </div>
                                  </div>
                                </div>
                                <div data-n="Container" style={{width:480,flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"24px 0px 0px 0px",boxSizing:"border-box"}}>
                                  <div data-n="Container" style={{width:298.5,flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:5,alignItems:"flex-start",boxSizing:"border-box"}}>
                                    <div data-n="Label" style={{width:298.5,flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",padding:"0px 0px 4px 0px",boxSizing:"border-box",cursor:"pointer"}} onClick={() => setTerms(v => !v)}>
                                      <div data-n="Checkbox:margin" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",padding:"3px 0px 0px 0px",boxSizing:"border-box"}}>
                                        <div data-n="Checkbox" style={{width:18,height:18,flexShrink:0,position:"relative",backgroundColor: terms ? "#DADADA" : "#0F1D22",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",alignItems:"center",justifyContent:"center"}}>
                                          {terms && <svg width="11" height="8" viewBox="0 0 11 8" fill="none"><path d="M1 3.5L4 6.5L10 1" stroke="#0F1D22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                                        </div>
                                      </div>
                                      <div data-n="Text" style={{width:270.5,height:39,flexShrink:0,position:"relative"}}>
                                        <p data-n="I agree to the Terms and Conditions and Privacy Po" style={{margin:0,position:"absolute",left:0,top:4,width:271,height:39,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"19.5px",color:"#DADADA"}}>I agree to the <span style={{textDecoration:"underline"}}> Terms and Conditions </span> and <span style={{textDecoration:"underline"}}> Privacy Policy </span></p>
                                        <p data-n="*" style={{margin:0,position:"absolute",left:86.27,top:28.5,height:13,fontFamily:"var(--font-ceer-text)",fontWeight:700,fontSize:13,lineHeight:"13px",color:"#DADADA",whiteSpace:"nowrap"}}>*</p>
                                      </div>
                                    </div>
                                    <div data-n="Label" style={{width:298.5,flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"flex-start",padding:"0px 0px 4px 0px",boxSizing:"border-box",cursor:"pointer"}} onClick={() => setMarketing(v => !v)}>
                                      <div data-n="Checkbox:margin" style={{flexShrink:0,position:"relative",display:"flex",alignItems:"flex-start",padding:"3px 0px 0px 0px",boxSizing:"border-box"}}>
                                        <div data-n="Checkbox" style={{width:18,height:18,flexShrink:0,position:"relative",backgroundColor: marketing ? "#DADADA" : "#0F1D22",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",alignItems:"center",justifyContent:"center"}}>
                                          {marketing && <svg width="11" height="8" viewBox="0 0 11 8" fill="none"><path d="M1 3.5L4 6.5L10 1" stroke="#0F1D22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                                        </div>
                                      </div>
                                      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                                        <p data-n="I consent to receiving marketing communications fr" style={{margin:0,width:271,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"19.5px",color:"#DADADA"}}>I consent to receiving marketing communications from CEER Motors </p>
                                      </div>
                                    </div>
                                  </div>
                                  {bothChecked ? (
                                    <div data-n="Button" onClick={onContinue} style={{cursor:"pointer",width:171.5,height:52,flexShrink:0,position:"relative",backgroundColor:"#DADADA",opacity:1,display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px",boxSizing:"border-box"}}>
                                      <p data-n="Save & Continue" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"16px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Save &amp; Continue</p>
                                      <img alt="" data-n="Icon:translate" src="/tamawal-ceer/svg/I261-69308-195-40258.svg" style={{width:12,height:8,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    </div>
                                  ) : (
                                    <div data-n="Button" style={{width:171.5,height:52,flexShrink:0,position:"relative",backgroundColor:"#DADADA",opacity:0.6,display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px",boxSizing:"border-box",cursor:"not-allowed"}}>
                                      <p data-n="Save & Continue" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"16px",color:"#1D2D33",textTransform:"uppercase",textAlign:"center",whiteSpace:"nowrap"}}>Save &amp; Continue</p>
                                      <img alt="" data-n="Icon:translate" src="/tamawal-ceer/svg/I261-69308-195-40258.svg" style={{width:12,height:8,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                        <div data-n="Container" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                          <div data-n="Frame 427322788" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",boxSizing:"border-box"}}>
                            <div data-n="Container" style={{height:30.5,alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box"}}>
                              <div data-n="Heading 3" style={{position:"absolute",left:0,top:1.5,width:187,height:20,opacity:0.6,display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px 0px 4px 0px",boxSizing:"border-box"}}>
                                <p data-n="Explore with Tamawal" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:700,fontSize:10,lineHeight:"16px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Explore with Tamawal</p>
                              </div>
                            </div>
                            <div data-n="Frame 427322790" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"16px 0px 0px 0px",boxSizing:"border-box"}}>
                              <div data-n="Tamawal x CEER trust block" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#18252A",display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start",padding:20,boxSizing:"border-box"}}>
                                <div data-n="Partner lockup" style={{alignSelf:"stretch",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                                  <div data-n="Logos" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
                                    <img alt="" data-n="Image (Tamawal)" src="/tamawal-ceer/svg/261-69336.svg" style={{width:74.66,height:22,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    <p data-n="×" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:300,fontSize:18,lineHeight:1.5,color:"rgba(255,255,255,0.5)",whiteSpace:"nowrap"}}>×</p>
                                    <img alt="" data-n="CEER logo" src="/tamawal-ceer/svg/261-69364.svg" style={{width:85,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                  </div>
                                  <div data-n="Badge / Official partner" style={{flexShrink:0,position:"relative",backgroundColor:"rgba(94,212,168,0.12)",border:"1px solid rgba(94,212,168,0.35)",boxSizing:"border-box",borderRadius:999,overflow:"hidden",display:"flex",gap:6,alignItems:"center",padding:"4px 10px 4px 8px"}}>
                                    <img alt="" data-n="icon/badge-check" src="/tamawal-ceer/svg/261-69375.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    <p data-n="OFFICIAL PARTNER" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:700,fontSize:10,lineHeight:1.5,letterSpacing:"0.08em",color:"#5ED4A8",whiteSpace:"nowrap"}}>OFFICIAL PARTNER</p>
                                  </div>
                                </div>
                                <div data-n="Divider" style={{height:1,alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"rgba(255,255,255,0.1)"}} />
                                <div data-n="Paragraph" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
                                  <div data-n="Frame 427322798" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"baseline",boxSizing:"border-box"}}>
                                    <p data-n="Installment starting from" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"20.8px",color:"#8A9BA8",whiteSpace:"nowrap"}}>Financing from </p>
                                    <div data-n="Frame 427322792" style={{flexShrink:0,position:"relative",display:"flex",gap:2,alignItems:"baseline",boxSizing:"border-box"}}>
                                      <div data-n="Frame 427322791" style={{flexShrink:0,position:"relative",display:"flex",gap:2,alignItems:"center",boxSizing:"border-box"}}>
                                        <img alt="" data-n="Image" src="/tamawal-ceer/svg/261-69385.svg" style={{width:15.2,height:17,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                        <p data-n="99,999.99" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"32px",color:"#DADADA",whiteSpace:"nowrap"}}>99,999.99</p>
                                      </div>
                                      <p data-n="/mo" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:"20.8px",color:"#8A9BA8",whiteSpace:"nowrap"}}>/mo</p>
                                      <img alt="" data-n="icon/info" src="/tamawal-ceer/svg/261-69389.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    </div>
                                  </div>
                                  <Link href="/tamawal-ceer/register-interest/03-preliminary-search-unpaid" data-n="Button" style={{textDecoration:"none",cursor:"pointer",flexShrink:0,position:"relative",backgroundColor:"#006B4F",display:"flex",gap:8,alignItems:"center",padding:"8px 12px 8px 12px",boxSizing:"border-box"}}>
                                    <p data-n="Explore" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:12,lineHeight:"normal",letterSpacing:"1px",color:"#DADADA",textAlign:"center",whiteSpace:"nowrap"}}>Explore</p>
                                    <img alt="" data-n="Icon" src="/tamawal-ceer/svg/261-69395.svg" style={{width:12,height:8,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                  </Link>
                                </div>
                                <div data-n="Trust info" style={{alignSelf:"stretch",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",gap:10,alignItems:"flex-start",boxSizing:"border-box"}}>
                                  <div data-n="Info / CEER partner" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                                    <img alt="" data-n="icon-wrap" src="/tamawal-ceer/svg/261-69399.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    <div data-n="label" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                                      <p data-n="Official financing partner of CEER" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:1.5,color:"#FFFFFF",whiteSpace:"nowrap"}}>Official financing partner of CEER</p>
                                      <img alt="" data-n="icon/info" src="/tamawal-ceer/svg/261-69405.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    </div>
                                  </div>
                                  <div data-n="Info / SAMA license" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
                                    <img alt="" data-n="icon-wrap" src="/tamawal-ceer/svg/261-69410.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    <div data-n="label" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
                                      <p data-n="Licensed & regulated by SAMA" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:13,lineHeight:1.5,color:"#FFFFFF",whiteSpace:"nowrap"}}>Licensed &amp; regulated by SAMA</p>
                                      <img alt="" data-n="icon/info" src="/tamawal-ceer/svg/261-69420.svg" style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-n="CxPageLayout" style={{height:0,alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#6C7079"}} />
            <div data-n="Text" style={{position:"absolute",left:0,top:0,width:1223,height:2,backgroundColor:"#F1F1F1"}} />
            <div data-n="Text" style={{position:"absolute",left:0,top:0,width:1440,height:2,backgroundColor:"#6C7079"}} />
          </div>
        </div>
      </div>
    </div>
  );
}
