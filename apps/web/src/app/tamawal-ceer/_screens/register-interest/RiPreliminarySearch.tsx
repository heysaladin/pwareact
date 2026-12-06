'use client';
import Link from 'next/link';
import { useState } from 'react';
import TamawalCeerShell from '../../_components/TamawalCeerShell';

export function RiPreliminarySearchContent({ onNext }: { onNext?: () => void }) {
  return (
    <>
      <div data-n="Header" style={{width:1078,marginLeft:1,flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:16,alignItems:"center",padding:"16px 20px 16px 20px"}}>
        <img alt="" data-n="Tamawal logo" src="/tamawal-ceer/svg/I261-71937-32-1875.svg" style={{flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
      </div>
      <div data-n="Body" style={{width:"100%",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:30,alignItems:"flex-start",padding:"40px 32px 40px 32px",boxSizing:"border-box"}}>
        <div data-n="Titles bloc" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
          <p data-n="Headline" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:32,lineHeight:"36px",color:"#DADADA",textTransform:"uppercase"}}>Explore your financing options</p>
          <p data-n="Lead" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)"}}>Provide a few details to get an indicative estimate tailored to you.</p>
        </div>
        <div data-n="Row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:30,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="Textfield / Monthly salary*" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
            <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Monthly salary*</p>
            </div>
            <div data-n="Control" style={{height:52,alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:8,alignItems:"center",padding:"0px 20px 0px 20px"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:492,height:52}}>
                <div data-n="piece" style={{position:"absolute",left:0,top:0,width:482,height:52,backgroundColor:"rgba(189,189,189,0.05)"}} />
                <div data-n="piece" style={{position:"absolute",left:482,top:10,width:10,height:42,backgroundColor:"rgba(189,189,189,0.05)"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71941-32-1635.svg" style={{position:"absolute",left:482,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <div data-n="Amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="SAR prefix" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.4)"}}>Enter amount (</p>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71941-105-32291.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>)</p>
              </div>
            </div>
          </div>
          <div data-n="Textfield / Salary bank*" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
            <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Salary bank*</p>
            </div>
            <div data-n="Control" style={{height:52,alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:8,alignItems:"center",padding:"0px 20px 0px 20px"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:492,height:52}}>
                <div data-n="piece" style={{position:"absolute",left:0,top:0,width:482,height:52,backgroundColor:"rgba(189,189,189,0.05)"}} />
                <div data-n="piece" style={{position:"absolute",left:482,top:10,width:10,height:42,backgroundColor:"rgba(189,189,189,0.05)"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71942-32-1659.svg" style={{position:"absolute",left:482,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <p data-n="Value" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA"}}>Select your salary bank</p>
              <img alt="" data-n="Icon/Down" src="/tamawal-ceer/svg/I261-71942-32-1654.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            </div>
          </div>
        </div>
        <div data-n="Row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:30,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="Textfield / Existing monthly commitments*" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
            <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Existing monthly commitments*</p>
            </div>
            <div data-n="Control" style={{height:52,alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:8,alignItems:"center",padding:"0px 20px 0px 20px"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:492,height:52}}>
                <div data-n="piece" style={{position:"absolute",left:0,top:0,width:482,height:52,backgroundColor:"rgba(189,189,189,0.05)"}} />
                <div data-n="piece" style={{position:"absolute",left:482,top:10,width:10,height:42,backgroundColor:"rgba(189,189,189,0.05)"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71944-32-1635.svg" style={{position:"absolute",left:482,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <div data-n="Amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="SAR prefix" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.4)"}}>Enter amount (</p>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71944-105-32291.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>)</p>
              </div>
            </div>
          </div>
          <div data-n="Textfield / Product type" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
            <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Product type</p>
            </div>
            <div data-n="Control" style={{height:52,alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:8,alignItems:"center",padding:"0px 20px 0px 20px"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:492,height:52}}>
                <div data-n="piece" style={{position:"absolute",left:0,top:0,width:482,height:52,backgroundColor:"rgba(189,189,189,0.05)"}} />
                <div data-n="piece" style={{position:"absolute",left:482,top:10,width:10,height:42,backgroundColor:"rgba(189,189,189,0.05)"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71945-32-1659.svg" style={{position:"absolute",left:482,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <p data-n="Value" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA"}}>Balloon</p>
              <img alt="" data-n="Icon/Down" src="/tamawal-ceer/svg/I261-71945-32-1654.svg" style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            </div>
          </div>
        </div>
        <div data-n="Slider / Down payment" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
            <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Down payment</p>
            <div data-n="Values" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
              <div data-n="Value chip" style={{flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",gap:4,alignItems:"center",padding:"10px 14px 10px 14px",boxSizing:"border-box"}}>
                <p data-n="Percent" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>20%</p>
              </div>
              <div data-n="Value chip" style={{flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",gap:4,alignItems:"center",padding:"10px 14px 10px 14px",boxSizing:"border-box"}}>
                <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                  <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71946-32-1972.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
                </div>
              </div>
            </div>
          </div>
          <div data-n="Track" style={{height:14,alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:-7,alignItems:"center",boxSizing:"border-box"}}>
            <div data-n="Fill" style={{width:134,height:2,flexShrink:0,position:"relative",backgroundColor:"#DADADA"}} />
            <div data-n="Thumb" style={{width:14,height:14,flexShrink:0,position:"relative",backgroundColor:"#DADADA"}} />
            <div data-n="Rail" style={{height:2,flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}} />
          </div>
          <div data-n="Ticks" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>0%</p>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>10%</p>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>20%</p>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>30%</p>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>40%</p>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>50%</p>
          </div>
        </div>
        <div data-n="Slider / Final balloon payment" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
            <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Final balloon payment</p>
            <div data-n="Values" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
              <div data-n="Value chip" style={{flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",gap:4,alignItems:"center",padding:"10px 14px 10px 14px",boxSizing:"border-box"}}>
                <p data-n="Percent" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>30%</p>
              </div>
              <div data-n="Value chip" style={{flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",gap:4,alignItems:"center",padding:"10px 14px 10px 14px",boxSizing:"border-box"}}>
                <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                  <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71947-32-1972.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>68,625</p>
                </div>
              </div>
            </div>
          </div>
          <div data-n="Track" style={{height:14,alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:-7,alignItems:"center",boxSizing:"border-box"}}>
            <div data-n="Fill" style={{width:134,height:2,flexShrink:0,position:"relative",backgroundColor:"#DADADA"}} />
            <div data-n="Thumb" style={{width:14,height:14,flexShrink:0,position:"relative",backgroundColor:"#DADADA"}} />
            <div data-n="Rail" style={{height:2,flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}} />
          </div>
          <div data-n="Ticks" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>10%</p>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>20%</p>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>30%</p>
            <p data-n="Tick" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"}}>40%</p>
          </div>
        </div>
        <div data-n="Financing term" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
          <p data-n="Misc/Textfields · label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA"}}>Financing term</p>
          <div data-n="options" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
            <div data-n="Select option / 24 months" style={{height:58,flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:20,alignItems:"center",padding:20,boxSizing:"border-box"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:242,height:58}}>
                <div data-n="piece" style={{position:"absolute",left:0,top:0,width:232,height:58,backgroundColor:"#16252B"}} />
                <div data-n="piece" style={{position:"absolute",left:232,top:0,width:10,height:48,backgroundColor:"#16252B"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71951-32-1604.svg" style={{position:"absolute",left:232,top:48,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <div data-n="Checkbox" style={{width:18,height:18,flexShrink:0,position:"relative"}}>
                <div data-n="Checkbox" style={{position:"absolute",left:0,top:0,width:18,height:18,border:"1px solid #DADADA",boxSizing:"border-box",overflow:"hidden"}} />
              </div>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>24 months</p>
              </div>
            </div>
            <div data-n="Select option / 36 months" style={{height:58,flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:20,alignItems:"center",padding:20,boxSizing:"border-box"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:242,height:58}}>
                <div data-n="piece" style={{position:"absolute",left:0,top:0,width:232,height:58,backgroundColor:"#16252B"}} />
                <div data-n="piece" style={{position:"absolute",left:232,top:0,width:10,height:48,backgroundColor:"#16252B"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71952-32-1604.svg" style={{position:"absolute",left:232,top:48,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <div data-n="Checkbox" style={{width:18,height:18,flexShrink:0,position:"relative"}}>
                <div data-n="Checkbox" style={{position:"absolute",left:0,top:0,width:18,height:18,border:"1px solid #DADADA",boxSizing:"border-box",overflow:"hidden"}} />
              </div>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>36 months</p>
              </div>
            </div>
            <div data-n="Select option / 48 months" style={{height:58,flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:20,alignItems:"center",padding:20,boxSizing:"border-box"}}>
              <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:242,height:58}}>
                <div data-n="piece" style={{position:"absolute",left:0,top:0,width:232,height:58,backgroundColor:"#16252B"}} />
                <div data-n="piece" style={{position:"absolute",left:232,top:0,width:10,height:48,backgroundColor:"#16252B"}} />
                <img alt="" data-n="notch" src="/tamawal-ceer/svg/I261-71953-32-1604.svg" style={{position:"absolute",left:232,top:48,width:10,height:10,display:"block",maxWidth:"none"}} />
              </div>
              <div data-n="Checkbox" style={{width:18,height:18,flexShrink:0,position:"relative"}}>
                <div data-n="Checkbox" style={{position:"absolute",left:0,top:0,width:18,height:18,border:"1px solid #DADADA",boxSizing:"border-box",overflow:"hidden"}} />
              </div>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>48 months</p>
              </div>
            </div>
            <div data-n="Select option / 60 months" style={{height:58,flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",gap:20,alignItems:"center",padding:20,boxSizing:"border-box"}}>
              <div data-n="Checkbox" style={{width:18,height:18,flexShrink:0,position:"relative"}}>
                <div data-n="Checkbox" style={{position:"absolute",left:0,top:0,width:18,height:18,border:"1px solid #DADADA",boxSizing:"border-box",overflow:"hidden"}}>
                  <div data-n="dot" style={{position:"absolute",left:6,top:6,width:6,height:6,backgroundColor:"#DADADA"}} />
                </div>
              </div>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>60 months</p>
              </div>
            </div>
          </div>
        </div>
        <div data-n="Estimate" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="Indicative estimate" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#0F1D22",overflow:"hidden",display:"flex",flexDirection:"column",gap:14,alignItems:"flex-start",padding:"24px 20px 24px 20px",boxSizing:"border-box"}}>
            <p data-n="Headline/H4" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Indicative estimate</p>
            <div data-n="row/Down payment (20%)" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Down payment (20%)</p>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71958-32-2054.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>45,750</p>
              </div>
            </div>
            <div data-n="row/Balloon payment" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Balloon payment</p>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71959-32-2054.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>68,625</p>
              </div>
            </div>
            <div data-n="row/Insurance amount" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Insurance amount</p>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71960-32-2054.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>4,575</p>
              </div>
            </div>
            <div data-n="row/Admin fees" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Admin fees</p>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71961-32-2054.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>1,000</p>
              </div>
            </div>
            <div data-n="row/Documentation & registration fees" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Documentation &amp; registration fees</p>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71962-32-2054.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>1,500</p>
              </div>
            </div>
            <div data-n="row/Amount to finance" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>Amount to finance</p>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71963-32-2054.svg" style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>183,000</p>
              </div>
            </div>
            <div data-n="row/Total due today" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0px 0px 0px"}}>
              <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Total due today</p>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71964-32-2066.svg" style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>52,825</p>
              </div>
            </div>
          </div>
          <div data-n="Monthly payment" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",padding:"24px 20px 24px 20px",boxSizing:"border-box"}}>
            <p data-n="Label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Estimated monthly payment from</p>
            <div data-n="Amount row" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"baseline",boxSizing:"border-box"}}>
              <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:11,alignItems:"center",boxSizing:"border-box"}}>
                <img alt="" data-n="Icon/SAR" src="/tamawal-ceer/svg/I261-71965-32-2475.svg" style={{width:39,height:39,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:48,lineHeight:"62px",color:"#DADADA",whiteSpace:"nowrap"}}>2,554</p>
              </div>
              <p data-n="Unit" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
            </div>
            <p data-n="Disclaimer" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)"}}>Indicative only — final offers depend on your eligibility.</p>
          </div>
        </div>
      </div>
      <div data-n="Footer" style={{width:"100%",position:"sticky",bottom:0,borderTop:"1px solid rgba(189,189,189,0.2)",backgroundColor:"#07141A",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"24px 32px 24px 32px",zIndex:201}}>
        <p data-n="Disclaimer" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Your information is encrypted and never shared without your consent.</p>
        <div data-n="Actions" style={{flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
          {onNext ? (
            <a data-n="Primary" onClick={onNext} style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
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
            <Link href="/tamawal-ceer/register-interest/04-indicative-offers" data-n="Primary" style={{textDecoration:"none",cursor:"pointer",width:253,height:52,flexShrink:0,position:"relative",display:"flex",gap:12,justifyContent:"center",alignItems:"center",padding:"12px 32px 12px 32px",boxSizing:"border-box"}}>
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
