'use client';

import { useState } from 'react';
import FlowLink from './FlowLink';

export const MAX_COMPARE = 4;

// Widget art from the Figma "Compare widget" component (Count=1 / 2 / 4 variants)
const BACKPLATE_TALL = '/tamawal-ceer/svg/I287-31639-287-31529.svg';  // 320×190, with hint line
const BACKPLATE_SHORT = '/tamawal-ceer/svg/I287-31605-287-31511.svg'; // 320×155, no hint
const BUTTON = '/tamawal-ceer/svg/I287-31639-287-31528.svg';
const BUTTON_DISABLED = '/tamawal-ceer/svg/287-31493.svg';

export function useCompareSelection(initial: string[]) {
  const [selected, setSelected] = useState<string[]>(initial);
  const isSelected = (id: string) => selected.includes(id);
  const full = selected.length >= MAX_COMPARE;
  const toggle = (id: string) =>
    setSelected(s => (s.includes(id) ? s.filter(x => x !== id) : s.length >= MAX_COMPARE ? s : [...s, id]));
  return { selected, count: selected.length, isSelected, full, toggle, canCompare: selected.length >= 2 };
}

export type CompareSelection = ReturnType<typeof useCompareSelection>;

const text: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",whiteSpace:"nowrap"};

/** "Compare / Compared" toggle on each offer card */
export function CompareToggle({ selection, id, checkIcon, compareIcon }: { selection: CompareSelection; id: string; checkIcon: string; compareIcon: string }) {
  const on = selection.isSelected(id);
  const blocked = !on && selection.full;
  return (
    <div
      data-n="Compare button"
      role="button"
      aria-pressed={on}
      aria-disabled={blocked}
      tabIndex={0}
      onClick={() => selection.toggle(id)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selection.toggle(id); } }}
      style={{height:44,flexShrink:0,position:"relative",...(on ? {backgroundColor:"#16252B"} : {}),border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:8,justifyContent:"center",alignItems:"center",padding:"0px 16px 0px 16px",cursor:blocked ? "not-allowed" : "pointer"}}
    >
      <img alt="" data-n={on ? "Icon/Check" : "Icon/Compare"} src={on ? checkIcon : compareIcon} style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
      <p data-n="Compare label" style={{...text,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA"}}>{on ? 'Compared' : 'Compare'}</p>
    </div>
  );
}

/**
 * Floating compare tray. Sits in the drawer just above the sticky footer and
 * follows the scroll (zero-height sticky anchor + absolutely placed widget).
 */
export default function CompareWidget({ selection, logos, href, onCompare, footerHeight = 101 }: { selection: CompareSelection; logos: Record<string, string>; href?: string; onCompare?: () => void; footerHeight?: number }) {
  const n = selection.count;
  if (n === 0) return null;
  const hint = n === 1 ? 'Select at least 2 offers to compare.' : n >= MAX_COMPARE ? `Maximum ${MAX_COMPARE} offers. Unselect one to add another.` : null;
  const height = hint ? 190 : 155;
  const enabled = selection.canCompare;
  const slots = Array.from({ length: MAX_COMPARE }, (_, i) => selection.selected[i]);

  const buttonInner = (
    <>
      <img alt="" data-n="Backplate" src={enabled ? BUTTON : BUTTON_DISABLED} style={{position:"absolute",left:0,top:0,width:288,height:44,display:"block",maxWidth:"none"}} />
      <p data-n="Label" style={{...text,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:10,lineHeight:"normal",letterSpacing:"0.04em",color:enabled ? "#0F1C22" : "#5E6E75",textTransform:"uppercase"}}>Compare ({n}) →</p>
    </>
  );
  const buttonStyle: React.CSSProperties = {textDecoration:"none",height:44,alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box",cursor:enabled ? "pointer" : "not-allowed"};

  return (
    <div data-n="Compare widget anchor" style={{position:"sticky",bottom:footerHeight,height:0,alignSelf:"stretch",zIndex:2}}>
      <div data-n="Compare widget (floating)" style={{position:"absolute",right:40,bottom:24,width:320,height,boxShadow:"0px 12px 32px 0px rgba(0,0,0,0.45)",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",padding:16,boxSizing:"border-box"}}>
        <img alt="" data-n="Backplate" src={hint ? BACKPLATE_TALL : BACKPLATE_SHORT} style={{position:"absolute",left:0,top:0,width:320,height,display:"block",maxWidth:"none"}} />
        <div data-n="Header" style={{alignSelf:"stretch",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
          <p data-n="Title" style={{...text,fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:11,lineHeight:"normal",letterSpacing:"0.06em",color:"#DADADA",textTransform:"uppercase"}}>Compare offers</p>
          <p data-n="Count" style={{...text,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:11,lineHeight:"normal",color:"#7D8B91"}}>{n} / {MAX_COMPARE} selected</p>
        </div>
        <div data-n="Slots" style={{alignSelf:"stretch",flexShrink:0,position:"relative",overflow:"hidden",display:"flex",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
          {slots.map((id, i) => id ? (
            <div key={id} data-n="Slot / Filled" title="Remove from comparison" onClick={() => selection.toggle(id)} style={{height:32,flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#DADADA",display:"flex",justifyContent:"center",alignItems:"center",cursor:"pointer"}}>
              <img alt={id} data-n="Logo" src={logos[id]} style={{width:56,height:24,objectFit:"contain",flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            </div>
          ) : (
            <div key={`empty-${i}`} data-n="Slot / Empty" style={{height:32,flex:"1 0 0",minWidth:0,position:"relative",border:"1px dashed #DADADA",boxSizing:"border-box",overflow:"hidden",display:"flex",justifyContent:"center",alignItems:"center"}}>
              <p data-n="+" style={{...text,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"normal",color:"#7D8B91"}}>+</p>
            </div>
          ))}
        </div>
        {hint && <p data-n="Hint" style={{...text,fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:11,lineHeight:"normal",color:n === 1 ? "#7D8B91" : "#E3A33B"}}>{hint}</p>}
        {enabled && href && !onCompare ? (
          <FlowLink href={href} data-n="Compare button" style={buttonStyle}>{buttonInner}</FlowLink>
        ) : (
          <a data-n="Compare button" role="button" aria-disabled={!enabled} onClick={enabled ? onCompare : undefined} style={buttonStyle}>{buttonInner}</a>
        )}
      </div>
    </div>
  );
}
