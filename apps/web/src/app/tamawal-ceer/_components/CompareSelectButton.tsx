'use client';

export const SELECTED_COLUMN_BG = '#16252B';

export function columnBg(selected: boolean): React.CSSProperties {
  return selected ? { backgroundColor: SELECTED_COLUMN_BG } : {};
}

export default function CompareSelectButton({ selected, onSelect, checkSrc }: { selected: boolean; onSelect: () => void; checkSrc: string }) {
  return selected ? (
    <div data-n="Frame" role="button" aria-pressed="true" onClick={onSelect} style={{flexShrink:0,position:"relative",backgroundColor:"#DADADA",border:"1px solid #DADADA",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 14px 6px 14px",cursor:"pointer"}}>
      <img alt="" data-n="icon/check" src={checkSrc} style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
      <p data-n="Selected" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#1D2D33",whiteSpace:"nowrap"}}>Selected</p>
    </div>
  ) : (
    <div data-n="Frame" role="button" aria-pressed="false" onClick={onSelect} style={{flexShrink:0,position:"relative",backgroundColor:"#0F1D22",border:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",gap:6,alignItems:"center",padding:"6px 14px 6px 14px",cursor:"pointer"}}>
      <p data-n="Select" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"}}>Select</p>
    </div>
  );
}
