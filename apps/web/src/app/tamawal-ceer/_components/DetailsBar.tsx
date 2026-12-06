'use client';

import { useState } from 'react';

const CAR_PRICE = 228750;

export const DETAIL_PRODUCTS = ['Monthly installment', 'Balloon', '50/50', 'Lease'] as const;
export const DETAIL_TERMS = [24, 36, 48, 60];
export const DOWN_PAYMENT_PCTS = [0, 10, 20, 30, 40, 50];

export interface Details { product: string; salary: number; commitments: number; downPct: number; term: number }

export const DEFAULT_DETAILS: Details = { product: 'Balloon', salary: 25000, commitments: 3500, downPct: 20, term: 60 };

/** Icons of the collapsed bar (each screen keeps its own export) */
export interface DetailsBarAssets { tiles: string[]; sar: string[]; edit: string }

// Expanded "Your details — Edit" panel icons (Figma 315:63746)
const PRODUCT_ICONS: Record<string, string> = {
  'Monthly installment': '/tamawal-ceer/svg/315-63759.svg',
  'Balloon': '/tamawal-ceer/svg/315-63766.svg',
  '50/50': '/tamawal-ceer/svg/315-63772.svg',
  'Lease': '/tamawal-ceer/svg/315-63778.svg',
};
const INFO_ICON = '/tamawal-ceer/svg/315-63753.svg';
const INFO_SMALL_ICON = '/tamawal-ceer/svg/315-63793.svg';
const SAR_ICON = '/tamawal-ceer/svg/315-63827.svg';
const SAR_ICON_2 = '/tamawal-ceer/svg/315-63831.svg';
const SAR_ICON_3 = '/tamawal-ceer/svg/315-63836.svg';
const CHEVRON_ICON = '/tamawal-ceer/svg/315-63806.svg';

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const downAmount = (pct: number) => Math.round(CAR_PRICE * pct / 100);

const label12: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"};
const value14: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"};
const editLabel12: React.CSSProperties = {...label12,color:"#DADADA"};
const sar12: React.CSSProperties = {width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"};
const sar14: React.CSSProperties = {width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"};
const pill = (on: boolean): React.CSSProperties => ({backgroundColor:"rgba(189,189,189,0.05)",border:on ? "1.5px solid #DADADA" : "1px solid rgba(218,218,218,0.15)",boxSizing:"border-box",borderRadius:10,cursor:"pointer"});
const inputBox: React.CSSProperties = {height:44,alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.05)",border:"1px solid rgba(218,218,218,0.15)",boxSizing:"border-box",borderRadius:10,display:"flex",gap:8,alignItems:"center",padding:"0px 12px 0px 12px"};

function Item({ name, tile, label, children }: { name: string; tile: string; label: string; children: React.ReactNode }) {
  return (
    <div data-n={`Item/${name}`} style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"center",boxSizing:"border-box"}}>
      <img alt="" data-n="Icon tile" src={tile} style={{width:36,height:36,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
      <div data-n="Text" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:2,alignItems:"flex-start",boxSizing:"border-box"}}>
        <p data-n="Label" style={label12}>{label}</p>
        {children}
      </div>
    </div>
  );
}

const Divider = () => <div data-n="Divider" style={{width:1,height:36,flexShrink:0,position:"relative",backgroundColor:"rgba(189,189,189,0.2)"}} />;

function Amount({ sar, value, prefix }: { sar: string; value: string; prefix?: string }) {
  return (
    <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
      {prefix && <p data-n="SAR prefix" style={value14}>{prefix}</p>}
      <img alt="" data-n="Icon/SAR" src={sar} style={sar12} />
      <p data-n="Value" style={value14}>{value}</p>
    </div>
  );
}

function AmountInput({ sar, value, onChange, label }: { sar: string; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div data-n="input" style={inputBox}>
      <img alt="" data-n="Icon/SAR" src={sar} style={sar14} />
      <div data-n="divider" style={{width:1,height:20,flexShrink:0,position:"relative",backgroundColor:"rgba(218,218,218,0.2)"}} />
      <input aria-label={label} inputMode="numeric" className="ceer-input" value={value} onChange={e => onChange(e.target.value)} style={{flex:"1 0 0",minWidth:0,fontSize:14,lineHeight:"23px"}} />
    </div>
  );
}

function EditPanel({ initial, onCancel, onApply }: { initial: Details; onCancel: () => void; onApply: (d: Details) => void }) {
  const [product, setProduct] = useState(initial.product);
  const [salary, setSalary] = useState(String(initial.salary));
  const [commitments, setCommitments] = useState(String(initial.commitments));
  const [downPct, setDownPct] = useState(initial.downPct);
  const [term, setTerm] = useState(initial.term);
  const digits = (v: string) => v.replace(/[^\d]/g, '');
  const show = (v: string) => (v ? fmt(Number(v)) : '');
  const canApply = Number(salary) > 0 && commitments !== '';

  return (
    <div data-n="Your details — Edit" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#16252B",border:"1px solid rgba(218,218,218,0.15)",boxSizing:"border-box",borderRadius:12,display:"flex",flexDirection:"column",gap:18,alignItems:"flex-start",padding:"18px 20px 18px 20px"}}>
      <div data-n="Header" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
        <p data-n="Edit your details" style={value14}>Edit your details</p>
        <p data-n="Changes update your preliminary offers" style={{...label12,color:"rgba(218,218,218,0.55)"}}>Changes update your preliminary offers</p>
      </div>
      <div data-n="Product type" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
        <div data-n="Label" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"center",boxSizing:"border-box"}}>
          <p data-n="Product type" style={value14}>Product type</p>
          <img alt="" data-n="icon/info" src={INFO_ICON} style={{width:18,height:18,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
        </div>
        <div data-n="Frame" role="radiogroup" aria-label="Product type" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
          {DETAIL_PRODUCTS.map(p => (
            <div key={p} data-n={`option/${p}`} role="radio" aria-checked={product === p} tabIndex={0} onClick={() => setProduct(p)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setProduct(p); } }} style={{height:48,flex:"1 0 0",minWidth:0,position:"relative",...pill(product === p),display:"flex",gap:10,justifyContent:"center",alignItems:"center",padding:"0px 12px 0px 12px"}}>
              <img alt="" data-n="icon" src={PRODUCT_ICONS[p]} style={{width:20,height:20,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
              <p data-n={p} style={value14}>{p}</p>
            </div>
          ))}
        </div>
      </div>
      <div data-n="Fields" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
        <div data-n="field/Monthly salary" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
            <p data-n="Monthly salary" style={editLabel12}>Monthly salary</p>
          </div>
          <AmountInput label="Monthly salary" sar={SAR_ICON} value={show(salary)} onChange={v => setSalary(digits(v))} />
        </div>
        <div data-n="field/Existing monthly credit commitments" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
            <p data-n="Existing monthly credit commitments" style={editLabel12}>Existing monthly credit commitments</p>
            <img alt="" data-n="Frame" src={INFO_SMALL_ICON} style={sar14} />
          </div>
          <AmountInput label="Existing monthly credit commitments" sar={SAR_ICON_2} value={show(commitments)} onChange={v => setCommitments(digits(v))} />
        </div>
        <div data-n="field/Down payment" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="label" style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
            <p data-n="Down payment" style={editLabel12}>Down payment</p>
          </div>
          <div data-n="input" style={inputBox}>
            <div data-n="Value" style={{flex:"1 0 0",minWidth:0,position:"relative",overflow:"hidden",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box"}}>
              <p data-n="Percent" style={value14}>{downPct}% ·</p>
              <img alt="" data-n="Icon/SAR" src={SAR_ICON_3} style={sar14} />
              <p data-n="Amount" style={value14}>{fmt(downAmount(downPct))}</p>
            </div>
            <img alt="" data-n="Frame" src={CHEVRON_ICON} style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
            <select aria-label="Down payment" value={downPct} onChange={e => setDownPct(Number(e.target.value))} style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0,cursor:"pointer",border:"none",appearance:"none"}}>
              {DOWN_PAYMENT_PCTS.map(p => <option key={p} value={p}>{p}% · {fmt(downAmount(p))}</option>)}
            </select>
          </div>
        </div>
      </div>
      <div data-n="Term & actions" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-end",boxSizing:"border-box"}}>
        <div data-n="Financing term" style={{flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start",boxSizing:"border-box"}}>
          <p data-n="Financing term" style={editLabel12}>Financing term</p>
          <div data-n="options" role="radiogroup" aria-label="Financing term" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
            {DETAIL_TERMS.map(t => (
              <div key={t} data-n={`option/${t}`} role="radio" aria-checked={term === t} tabIndex={0} onClick={() => setTerm(t)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTerm(t); } }} style={{width:104,height:44,flexShrink:0,position:"relative",...pill(term === t),display:"flex",justifyContent:"center",alignItems:"center"}}>
                <p data-n={`${t} months`} style={value14}>{t} months</p>
              </div>
            ))}
          </div>
        </div>
        <div data-n="spacer" style={{height:1,flex:"1 0 0",minWidth:0,position:"relative"}} />
        <div data-n="Actions" style={{flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="Button/Cancel" role="button" tabIndex={0} onClick={onCancel} onKeyDown={e => { if (e.key === 'Enter') onCancel(); }} style={{width:120,height:44,flexShrink:0,position:"relative",border:"1px solid #DADADA",boxSizing:"border-box",borderRadius:8,display:"flex",justifyContent:"center",alignItems:"center",cursor:"pointer"}}>
            <p data-n="Cancel" style={{...value14,fontFamily:"var(--font-ceer-headline)",fontSize:12,lineHeight:"19px",textTransform:"uppercase"}}>Cancel</p>
          </div>
          <div data-n="Button/Apply" role="button" tabIndex={0} aria-disabled={!canApply} onClick={() => canApply && onApply({ product, salary: Number(salary), commitments: Number(commitments), downPct, term })} onKeyDown={e => { if (e.key === 'Enter' && canApply) onApply({ product, salary: Number(salary), commitments: Number(commitments), downPct, term }); }} style={{width:120,height:44,flexShrink:0,position:"relative",backgroundColor:"#DADADA",borderRadius:8,display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box",cursor:canApply ? "pointer" : "not-allowed",opacity:canApply ? 1 : 0.5}}>
            <p data-n="Apply" style={{...value14,fontFamily:"var(--font-ceer-headline)",fontSize:12,lineHeight:"19px",color:"#1D2D33",textTransform:"uppercase"}}>Apply</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Offers "Details bar": collapsed summary that expands into the "Edit your details" panel */
export default function DetailsBar({ assets: a, initial = DEFAULT_DETAILS, onChange }: { assets: DetailsBarAssets; initial?: Details; onChange?: (d: Details) => void }) {
  const [details, setDetails] = useState<Details>(initial);
  const [editing, setEditing] = useState(false);

  if (editing) {
    return <EditPanel initial={details} onCancel={() => setEditing(false)} onApply={d => { setDetails(d); setEditing(false); onChange?.(d); }} />;
  }

  return (
    <div data-n="Details bar" style={{alignSelf:"stretch",flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"15px 20px 15px 20px",boxSizing:"border-box"}}>
      <div data-n="Items" style={{flexShrink:0,position:"relative",display:"flex",gap:14,alignItems:"center",boxSizing:"border-box"}}>
        <Item name="Product type" tile={a.tiles[0]} label="Product type"><p data-n="Value" style={value14}>{details.product}</p></Item>
        <Divider />
        <Item name="Monthly salary" tile={a.tiles[1]} label="Monthly salary"><Amount sar={a.sar[0]} value={fmt(details.salary)} /></Item>
        <Divider />
        <Item name="Commitments" tile={a.tiles[2]} label="Commitments"><Amount sar={a.sar[1]} value={fmt(details.commitments)} /></Item>
        <Divider />
        <Item name="Down payment" tile={a.tiles[3]} label="Down payment"><Amount sar={a.sar[2]} prefix={`${details.downPct}% ·`} value={fmt(downAmount(details.downPct))} /></Item>
        <Divider />
        <Item name="Term" tile={a.tiles[4]} label="Term"><p data-n="Value" style={value14}>{details.term} months</p></Item>
      </div>
      <div data-n="Edit details" role="button" tabIndex={0} aria-expanded={false} onClick={() => setEditing(true)} onKeyDown={e => { if (e.key === 'Enter') setEditing(true); }} style={{flexShrink:0,position:"relative",display:"flex",gap:6,alignItems:"center",boxSizing:"border-box",cursor:"pointer"}}>
        <img alt="" data-n="Icon/Edit" src={a.edit} style={{width:14,height:14,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
        <p data-n="Label" style={value14}>Edit details</p>
      </div>
    </div>
  );
}
