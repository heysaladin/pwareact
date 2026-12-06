'use client';

import { useState } from 'react';

const CAR_PRICE = 228750;
const INSURANCE_RATE = 0.02;
const ADMIN_FEES = 1000;
const DOC_FEES = 1500;

export const SALARY_BANKS = [
  'Saudi National Bank',
  'Al Rajhi Bank',
  'Riyad Bank',
  'Alinma Bank',
  'Saudi Awwal Bank',
  'Arab National Bank',
  'Banque Saudi Fransi',
  'Bank Albilad',
  'Bank AlJazira',
  'Saudi Investment Bank',
];

type ProductType = 'Balloon' | 'Murabaha' | 'Lease' | '50/50';

const PRODUCTS: Record<ProductType, { rate: number; balloon: boolean; fixedPct?: number; terms: number[] }> = {
  Balloon:  { rate: 0.068, balloon: true,  terms: [24, 36, 48, 60] },
  Murabaha: { rate: 0.055, balloon: false, terms: [24, 36, 48, 60] },
  Lease:    { rate: 0.06,  balloon: false, terms: [24, 36, 48, 60] },
  // 50% upfront, 50% at the end of the term; monthly covers profit only
  '50/50':  { rate: 0.05,  balloon: false, fixedPct: 50, terms: [12, 24] },
};

export const PRODUCT_TYPES = Object.keys(PRODUCTS) as ProductType[];

function fmt(n: number) {
  return Math.round(n).toLocaleString('en-US');
}

const digits = (v: string) => v.replace(/[^\d]/g, '');

export function usePreliminarySearch() {
  const [salary, setSalary] = useState('');
  const [bank, setBank] = useState('');
  const [commitments, setCommitments] = useState('');
  const [product, setProductState] = useState<ProductType>('Balloon');
  const [downPct, setDownPct] = useState(20);
  const [balloonPct, setBalloonPct] = useState(30);
  const [term, setTerm] = useState(60);
  const [showErrors, setShowErrors] = useState(false);

  const cfg = PRODUCTS[product];

  const setProduct = (p: ProductType) => {
    setProductState(p);
    if (!PRODUCTS[p].terms.includes(term)) setTerm(PRODUCTS[p].terms[PRODUCTS[p].terms.length - 1]);
  };

  const effDownPct = cfg.fixedPct ?? downPct;
  const finalPct = cfg.fixedPct ?? (cfg.balloon ? balloonPct : 0);

  const downPayment = Math.round(CAR_PRICE * effDownPct / 100);
  const finalPayment = Math.round(CAR_PRICE * finalPct / 100);
  const amountToFinance = CAR_PRICE - downPayment;
  const insurance = Math.round(CAR_PRICE * INSURANCE_RATE);
  const totalDueToday = downPayment + insurance + ADMIN_FEES + DOC_FEES;
  const years = term / 12;
  const monthly = cfg.fixedPct
    ? Math.round((amountToFinance * cfg.rate * years) / term)
    : Math.round(((amountToFinance - finalPayment) * (1 + cfg.rate * years)) / term);

  const errors = {
    salary: !salary,
    bank: !bank,
    commitments: commitments === '',
  };
  const valid = !errors.salary && !errors.bank && !errors.commitments;

  const validate = () => {
    setShowErrors(true);
    return valid;
  };

  return {
    salary, setSalary: (v: string) => setSalary(digits(v)),
    bank, setBank,
    commitments, setCommitments: (v: string) => setCommitments(digits(v)),
    product, setProduct, cfg,
    downPct: effDownPct, setDownPct,
    balloonPct, setBalloonPct, finalPct,
    term, setTerm,
    downPayment, finalPayment, amountToFinance, insurance, totalDueToday, monthly,
    errors: showErrors ? errors : { salary: false, bank: false, commitments: false },
    valid, validate,
  };
}

export type PreliminarySearch = ReturnType<typeof usePreliminarySearch>;

export interface PreliminarySearchAssets {
  salaryNotch: string; salarySar: string;
  bankNotch: string; bankDown: string;
  commitNotch: string; commitSar: string;
  productNotch: string; productDown: string;
  downSar: string; balloonSar: string;
  termNotches: string[];
  rowSars: string[];
  totalSar: string; monthlySar: string;
}

const ERROR = '#E5484D';
const labelStyle: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"};
const tickStyle: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)",whiteSpace:"nowrap"};
const rowLabelStyle: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"};
const rowValueStyle: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"};
const chipStyle: React.CSSProperties = {flexShrink:0,position:"relative",backgroundColor:"#0F1D22",display:"flex",gap:4,alignItems:"center",padding:"10px 14px 10px 14px",boxSizing:"border-box"};
const selectOverlay: React.CSSProperties = {position:"absolute",inset:0,width:"100%",height:"100%",opacity:0,cursor:"pointer",border:"none",appearance:"none"};

function Field({ name, label, error, children }: { name: string; label: string; error: boolean; children: React.ReactNode }) {
  return (
    <div data-n={`Textfield / ${name}`} style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
      <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
        <p data-n="Label" style={labelStyle}>{label}</p>
        {error && <p data-n="Error" style={{...labelStyle,color:ERROR}}>Required</p>}
      </div>
      {children}
    </div>
  );
}

function Control({ notch, error, children }: { notch: string; error: boolean; children: React.ReactNode }) {
  return (
    <div data-n="Control" style={{height:52,alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:`1px solid ${error ? ERROR : "rgba(189,189,189,0.2)"}`,boxSizing:"border-box",display:"flex",gap:8,alignItems:"center",padding:"0px 20px 0px 20px"}}>
      <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:"100%",height:52}}>
        <div data-n="piece" style={{position:"absolute",left:0,top:0,right:10,height:52,backgroundColor:"rgba(189,189,189,0.05)"}} />
        <div data-n="piece" style={{position:"absolute",right:0,top:10,width:10,height:42,backgroundColor:"rgba(189,189,189,0.05)"}} />
        <img alt="" data-n="notch" src={notch} style={{position:"absolute",right:0,top:0,width:10,height:10,display:"block",maxWidth:"none"}} />
      </div>
      {children}
    </div>
  );
}

function AmountInput({ value, onChange, sar }: { value: string; onChange: (v: string) => void; sar: string }) {
  return (
    <div data-n="Amount" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
      <input
        type="text"
        inputMode="numeric"
        className="ceer-input"
        placeholder="Enter amount"
        value={value ? fmt(Number(value)) : ''}
        onChange={e => onChange(e.target.value)}
        style={{flex:"1 0 0",minWidth:0}}
      />
      <img alt="" data-n="Icon/SAR" src={sar} style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
    </div>
  );
}

function Select({ value, placeholder, options, onChange, icon }: { value: string; placeholder: string; options: string[]; onChange: (v: string) => void; icon: string }) {
  return (
    <>
      <p data-n="Value" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA"}}>{value || placeholder}</p>
      <img alt="" data-n="Icon/Down" src={icon} style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
      <select aria-label={placeholder} value={value} onChange={e => onChange(e.target.value)} style={selectOverlay}>
        {!value && <option value="" disabled>{placeholder}</option>}
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </>
  );
}

function Slider({ value, min, max, step, onChange, ticks, disabled }: { value: number; min: number; max: number; step: number; onChange: (v: number) => void; ticks: number[]; disabled?: boolean }) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <>
      <div data-n="Track" style={{height:14,alignSelf:"stretch",flexShrink:0,position:"relative",boxSizing:"border-box",opacity:disabled ? 0.4 : 1}}>
        <div style={{position:"absolute",left:0,right:0,top:"50%",transform:"translateY(-50%)",height:2,background:`linear-gradient(to right, #DADADA ${fill}%, rgba(189,189,189,0.2) ${fill}%)`}} />
        <input type="range" className="ceer-slider" min={min} max={max} step={step} value={value} disabled={disabled} onChange={e => onChange(Number(e.target.value))} style={disabled ? {cursor:"not-allowed"} : undefined} />
      </div>
      <div data-n="Ticks" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
        {ticks.map(t => <p key={t} data-n="Tick" style={tickStyle}>{t}%</p>)}
      </div>
    </>
  );
}

function PctAmount({ pct, amount, sar }: { pct: number; amount: number; sar: string }) {
  return (
    <div data-n="Values" style={{flexShrink:0,position:"relative",display:"flex",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
      <div data-n="Value chip" style={chipStyle}>
        <p data-n="Percent" style={rowValueStyle}>{pct}%</p>
      </div>
      <div data-n="Value chip" style={chipStyle}>
        <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
          <img alt="" data-n="Icon/SAR" src={sar} style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
          <p data-n="Value" style={rowValueStyle}>{fmt(amount)}</p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, sar }: { label: string; value: number; sar: string }) {
  return (
    <div data-n={`row/${label}`} style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
      <p data-n="Label" style={rowLabelStyle}>{label}</p>
      <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
        <img alt="" data-n="Icon/SAR" src={sar} style={{width:10,height:10,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
        <p data-n="Value" style={rowValueStyle}>{fmt(value)}</p>
      </div>
    </div>
  );
}

export default function PreliminarySearchFields({ form, assets: a }: { form: PreliminarySearch; assets: PreliminarySearchAssets }) {
  const f = form;
  const is5050 = f.product === '50/50';
  const rows: [string, number][] = [
    [`Down payment (${f.downPct}%)`, f.downPayment],
    ...(f.finalPct ? [[is5050 ? 'Final payment' : 'Balloon payment', f.finalPayment] as [string, number]] : []),
    ['Insurance amount', f.insurance],
    ['Admin fees', ADMIN_FEES],
    ['Documentation & registration fees', DOC_FEES],
    ['Amount to finance', f.amountToFinance],
  ];

  return (
    <>
      <div data-n="Titles bloc" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:8,alignItems:"flex-start",boxSizing:"border-box"}}>
        <p data-n="Headline" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:32,lineHeight:"36px",color:"#DADADA",textTransform:"uppercase"}}>Explore your financing options</p>
        <p data-n="Lead" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)"}}>Provide a few details to get an indicative estimate tailored to you.</p>
      </div>
      <div data-n="Row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:30,alignItems:"flex-start",boxSizing:"border-box"}}>
        <Field name="Monthly salary*" label="Monthly salary*" error={f.errors.salary}>
          <Control notch={a.salaryNotch} error={f.errors.salary}>
            <AmountInput value={f.salary} onChange={f.setSalary} sar={a.salarySar} />
          </Control>
        </Field>
        <Field name="Salary bank*" label="Salary bank*" error={f.errors.bank}>
          <Control notch={a.bankNotch} error={f.errors.bank}>
            <Select value={f.bank} placeholder="Select your salary bank" options={SALARY_BANKS} onChange={f.setBank} icon={a.bankDown} />
          </Control>
        </Field>
      </div>
      <div data-n="Row" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:30,alignItems:"flex-start",boxSizing:"border-box"}}>
        <Field name="Existing monthly commitments*" label="Existing monthly commitments*" error={f.errors.commitments}>
          <Control notch={a.commitNotch} error={f.errors.commitments}>
            <AmountInput value={f.commitments} onChange={f.setCommitments} sar={a.commitSar} />
          </Control>
        </Field>
        <Field name="Product type" label="Product type" error={false}>
          <Control notch={a.productNotch} error={false}>
            <Select value={f.product} placeholder="Select product type" options={PRODUCT_TYPES} onChange={v => f.setProduct(v as ProductType)} icon={a.productDown} />
          </Control>
        </Field>
      </div>
      <div data-n="Slider / Down payment" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
        <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
          <p data-n="Label" style={labelStyle}>Down payment</p>
          <PctAmount pct={f.downPct} amount={f.downPayment} sar={a.downSar} />
        </div>
        <Slider value={f.downPct} min={0} max={50} step={5} onChange={f.setDownPct} ticks={[0, 10, 20, 30, 40, 50]} disabled={is5050} />
      </div>
      {(f.cfg.balloon || is5050) && (
        <div data-n="Slider / Final balloon payment" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
          <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",boxSizing:"border-box"}}>
            <p data-n="Label" style={labelStyle}>{is5050 ? 'Final payment' : 'Final balloon payment'}</p>
            <PctAmount pct={f.finalPct} amount={f.finalPayment} sar={a.balloonSar} />
          </div>
          {!is5050 && <Slider value={f.balloonPct} min={10} max={40} step={5} onChange={f.setBalloonPct} ticks={[10, 20, 30, 40]} />}
        </div>
      )}
      <div data-n="Financing term" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
        <p data-n="Misc/Textfields · label" style={{...labelStyle,alignSelf:"stretch",whiteSpace:undefined}}>Financing term</p>
        <div data-n="options" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
          {f.cfg.terms.map((t, i) => {
            const selected = f.term === t;
            return (
              <div
                key={t}
                role="radio"
                aria-checked={selected}
                tabIndex={0}
                data-n={`Select option / ${t} months`}
                onClick={() => f.setTerm(t)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.setTerm(t); } }}
                style={{height:58,flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:20,alignItems:"center",padding:20,boxSizing:"border-box",cursor:"pointer",backgroundColor:selected ? "#0F1D22" : "transparent"}}
              >
                {!selected && (
                  <div data-n="Backplate" style={{position:"absolute",left:0,top:0,width:"100%",height:58}}>
                    <div data-n="piece" style={{position:"absolute",left:0,top:0,right:10,bottom:0,backgroundColor:"#16252B"}} />
                    <div data-n="piece" style={{position:"absolute",right:0,top:0,width:10,height:48,backgroundColor:"#16252B"}} />
                    <img alt="" data-n="notch" src={a.termNotches[i % a.termNotches.length]} style={{position:"absolute",right:0,bottom:0,width:10,height:10,display:"block",maxWidth:"none"}} />
                  </div>
                )}
                <div data-n="Checkbox" style={{width:18,height:18,flexShrink:0,position:"relative"}}>
                  <div data-n="Checkbox" style={{position:"absolute",left:0,top:0,width:18,height:18,border:"1px solid #DADADA",boxSizing:"border-box",overflow:"hidden"}}>
                    {selected && <div data-n="dot" style={{position:"absolute",left:6,top:6,width:6,height:6,backgroundColor:"#DADADA"}} />}
                  </div>
                </div>
                <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:3,alignItems:"center",boxSizing:"border-box"}}>
                  <p data-n="Label" style={labelStyle}>{t} months</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div data-n="Estimate" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
        <div data-n="Indicative estimate" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#0F1D22",overflow:"hidden",display:"flex",flexDirection:"column",gap:14,alignItems:"flex-start",padding:"24px 20px 24px 20px",boxSizing:"border-box"}}>
          <p data-n="Headline/H4" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:400,fontSize:20,lineHeight:"21px",color:"#DADADA",textTransform:"uppercase",whiteSpace:"nowrap"}}>Indicative estimate</p>
          {rows.map(([label, value], i) => <Row key={label} label={label} value={value} sar={a.rowSars[i % a.rowSars.length]} />)}
          <div data-n="row/Total due today" style={{alignSelf:"stretch",flexShrink:0,position:"relative",borderTop:"1px solid rgba(189,189,189,0.2)",boxSizing:"border-box",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0px 0px 0px"}}>
            <p data-n="Label" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"#DADADA",whiteSpace:"nowrap"}}>Total due today</p>
            <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:4,alignItems:"center",boxSizing:"border-box"}}>
              <img alt="" data-n="Icon/SAR" src={a.totalSar} style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
              <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:20,lineHeight:"28px",color:"#DADADA",whiteSpace:"nowrap"}}>{fmt(f.totalDueToday)}</p>
            </div>
          </div>
        </div>
        <div data-n="Monthly payment" style={{flex:"1 0 0",minWidth:0,position:"relative",backgroundColor:"#16252B",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",padding:"24px 20px 24px 20px",boxSizing:"border-box"}}>
          <p data-n="Label" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"rgba(189,189,189,0.6)"}}>Estimated monthly payment from</p>
          <div data-n="Amount row" style={{flexShrink:0,position:"relative",display:"flex",gap:10,alignItems:"baseline",boxSizing:"border-box"}}>
            <div data-n="Amount" style={{flexShrink:0,position:"relative",display:"flex",gap:11,alignItems:"center",boxSizing:"border-box"}}>
              <img alt="" data-n="Icon/SAR" src={a.monthlySar} style={{width:39,height:39,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
              <p data-n="Value" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-headline)",fontWeight:300,fontSize:48,lineHeight:"62px",color:"#DADADA",whiteSpace:"nowrap"}}>{fmt(f.monthly)}</p>
            </div>
            <p data-n="Unit" style={{margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:14,lineHeight:"23px",color:"rgba(189,189,189,0.6)",whiteSpace:"nowrap"}}>/ month</p>
          </div>
          <p data-n="Disclaimer" style={{margin:0,alignSelf:"stretch",flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:10,lineHeight:"14px",color:"rgba(189,189,189,0.4)"}}>Indicative only — final offers depend on your eligibility.</p>
        </div>
      </div>
    </>
  );
}
