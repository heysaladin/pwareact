'use client';

import { useState } from 'react';
import { SALARY_BANKS } from './PreliminarySearchForm';

export const CITIES = ['Riyadh', 'Jeddah', 'Makkah', 'Madinah', 'Dammam', 'Khobar', 'Dhahran', 'Al Ahsa', 'Taif', 'Tabuk', 'Abha', 'Buraidah', 'Hail', 'Jazan', 'Najran'];

export const ENTITIES: Record<string, string[]> = {
  'Government': ['Ministry of Health', 'Ministry of Education', 'Ministry of Interior', 'Ministry of Finance', 'Other government entity'],
  'Semi-government': ['Saudi Aramco', 'SABIC', 'STC', 'Saudia', 'Other semi-government entity'],
  'Private': ['Listed company', 'Large private company', 'Small or medium business', 'Other private entity'],
  'Military': ['Ministry of Defense', 'National Guard', 'Ministry of Interior (Military)', 'Other military entity'],
  'Retired': ['Public Pension Agency', 'GOSI', 'Other'],
};
export const SECTORS = Object.keys(ENTITIES);

export const JOB_TITLES = ['Accountant', 'Administrator', 'Doctor', 'Engineer', 'IT specialist', 'Manager', 'Military personnel', 'Nurse', 'Sales', 'Teacher', 'Other'];

export const SALARY_TRANSFER = ['Yes, I agree', 'No, I don’t agree'];
export const TIMELINES = ['Within 3 months', '3 – 6 months', '6 – 12 months', 'Just exploring'];
export const NOTIFY = ['WhatsApp', 'Phone call', 'Email'] as const;

const digits = (v: string, max: number) => v.replace(/[^\d]/g, '').slice(0, max);

function formatDate(v: string) {
  const d = digits(v, 8);
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4, 8)].filter(Boolean).join(' / ');
}

function validDate(v: string) {
  const m = /^(\d{2}) \/ (\d{2}) \/ (\d{4})$/.exec(v);
  if (!m) return false;
  const [day, month, year] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(year, month - 1, day);
  return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day && d <= new Date() && year >= 1950;
}

export type RegisterInterestPrefill = Partial<Record<'firstName' | 'lastName' | 'mobile' | 'email' | 'city', string>>;

// Contact details come pre-filled from the checkout form; they stay editable
export function useRegisterInterest(prefill: RegisterInterestPrefill = {}) {
  const [v, setV] = useState({
    firstName: prefill.firstName ?? '', lastName: prefill.lastName ?? '', mobile: prefill.mobile ?? '',
    email: prefill.email ?? '', city: prefill.city ?? '', nationalId: '',
    sector: '', entity: '', jobTitle: '', hiringDate: '', salaryBank: '',
    salaryTransfer: '', timeline: '', notify: 'WhatsApp' as string,
    privacy: false, marketing: false,
  });
  const [showErrors, setShowErrors] = useState(false);

  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV(p => ({ ...p, [k]: val }));

  const errorsAll: Partial<Record<keyof typeof v, string>> = {};
  if (!v.firstName.trim()) errorsAll.firstName = 'Required';
  if (!v.lastName.trim()) errorsAll.lastName = 'Required';
  if (!v.mobile) errorsAll.mobile = 'Required';
  else if (!/^5\d{8}$/.test(v.mobile)) errorsAll.mobile = 'Enter 9 digits starting with 5';
  if (!v.email.trim()) errorsAll.email = 'Required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errorsAll.email = 'Enter a valid email';
  if (!v.city) errorsAll.city = 'Required';
  if (!v.nationalId) errorsAll.nationalId = 'Required';
  else if (!/^[12]\d{9}$/.test(v.nationalId)) errorsAll.nationalId = '10 digits starting with 1 or 2';
  if (!v.sector) errorsAll.sector = 'Required';
  if (!v.entity) errorsAll.entity = 'Required';
  if (!v.jobTitle) errorsAll.jobTitle = 'Required';
  if (!v.hiringDate) errorsAll.hiringDate = 'Required';
  else if (!validDate(v.hiringDate)) errorsAll.hiringDate = 'Enter a valid date';
  if (!v.salaryBank) errorsAll.salaryBank = 'Required';
  if (!v.salaryTransfer) errorsAll.salaryTransfer = 'Required';
  if (!v.privacy) errorsAll.privacy = 'Required';

  const valid = Object.keys(errorsAll).length === 0;

  return {
    v,
    setFirstName: (x: string) => set('firstName', x),
    setLastName: (x: string) => set('lastName', x),
    setMobile: (x: string) => set('mobile', digits(x, 9)),
    setEmail: (x: string) => set('email', x),
    setCity: (x: string) => set('city', x),
    setNationalId: (x: string) => set('nationalId', digits(x, 10)),
    setSector: (x: string) => setV(p => ({ ...p, sector: x, entity: '' })),
    setEntity: (x: string) => set('entity', x),
    setJobTitle: (x: string) => set('jobTitle', x),
    setHiringDate: (x: string) => set('hiringDate', formatDate(x)),
    setSalaryBank: (x: string) => set('salaryBank', x),
    setSalaryTransfer: (x: string) => set('salaryTransfer', x),
    setTimeline: (x: string) => set('timeline', x),
    setNotify: (x: string) => set('notify', x),
    togglePrivacy: () => set('privacy', !v.privacy),
    toggleMarketing: () => set('marketing', !v.marketing),
    errors: showErrors ? errorsAll : {},
    valid,
    validate: () => { setShowErrors(true); return valid; },
  };
}

export type RegisterInterest = ReturnType<typeof useRegisterInterest>;

export interface RegisterInterestAssets {
  firstNotch: string; lastNotch: string;
  mobileBackplate: string; mobileChevron: string; mobileLine: string;
  emailNotch: string; cityNotch: string; cityDown: string; nidNotch: string;
  sectorNotch: string; sectorDown: string; entityNotch: string; entityDown: string;
  jobNotch: string; jobDown: string; hiringNotch: string; bankNotch: string; bankDown: string;
  radioOn: string; whatsappIcon: string; phoneIcon: string; emailIcon: string;
}

const ERROR = '#E5484D';
const text12: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:"#DADADA",whiteSpace:"nowrap"};
const optionText: React.CSSProperties = {margin:0,flexShrink:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12.5,lineHeight:"normal",color:"#DADADA",whiteSpace:"nowrap"};
const overlay: React.CSSProperties = {position:"absolute",inset:0,width:"100%",height:"100%",opacity:0,cursor:"pointer",border:"none",appearance:"none"};

function Field({ name, label, error, half, children }: { name: string; label: string; error?: string; half?: boolean; children: React.ReactNode }) {
  return (
    <div data-n={`Textfield / ${name}`} style={{...(half ? {flex:"1 0 0",minWidth:0} : {alignSelf:"stretch",flexShrink:0}),position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
      <div data-n="Top" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start",boxSizing:"border-box"}}>
        <p data-n="Label" style={text12}>{label}</p>
        {error && <p data-n="Error" style={{...text12,color:ERROR}}>{error}</p>}
      </div>
      {children}
    </div>
  );
}

function Control({ notch, error, children }: { notch: string; error?: string; children: React.ReactNode }) {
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

function TextInput({ value, onChange, placeholder, inputMode, type = 'text', autoComplete }: { value: string; onChange: (v: string) => void; placeholder: string; inputMode?: 'numeric' | 'email' | 'text' | 'tel'; type?: string; autoComplete?: string }) {
  return <input type={type} inputMode={inputMode} autoComplete={autoComplete} className="ceer-input" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} style={{flex:"1 0 0",minWidth:0,position:"relative"}} />;
}

function Select({ value, placeholder, options, onChange, icon, disabled }: { value: string; placeholder: string; options: string[]; onChange: (v: string) => void; icon: string; disabled?: boolean }) {
  return (
    <>
      <p data-n="Value" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:value ? "#DADADA" : "rgba(189,189,189,0.4)",opacity:disabled ? 0.5 : 1}}>{value || placeholder}</p>
      <img alt="" data-n="Icon/Down" src={icon} style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none",opacity:disabled ? 0.5 : 1}} />
      <select aria-label={placeholder} value={value} disabled={disabled} onChange={e => onChange(e.target.value)} style={{...overlay,cursor:disabled ? "not-allowed" : "pointer"}}>
        <option value="" disabled>{placeholder}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </>
  );
}

// Notched option plate (notch is width/12 wide, 10px tall), outlined when selected
function OptionPlate({ selected }: { selected: boolean }) {
  return (
    <svg data-n="Backplate" width="100%" height="52" viewBox="0 0 120 52" preserveAspectRatio="none" style={{position:"absolute",left:0,top:0,display:"block"}} aria-hidden="true">
      <path d="M0 0H110L120 10V52H0V0Z" fill="#BDBDBD" fillOpacity="0.05" stroke={selected ? "#DADADA" : "black"} strokeWidth={selected ? 2 : 1} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Radio({ on, src, dim }: { on: boolean; src: string; dim?: boolean }) {
  return on
    ? <img alt="" data-n="Radio / On" src={src} style={{width:16,height:16,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
    : <div data-n="Radio / Off" style={{width:16,height:16,flexShrink:0,position:"relative",border:`1px solid ${dim ? "rgba(218,218,218,0.5)" : "#DADADA"}`,boxSizing:"border-box",borderRadius:8,overflow:"hidden"}} />;
}

function OptionGroup({ name, label, options, value, onChange, radioOn, dim, icons, error }: { name: string; label: string; options: readonly string[]; value: string; onChange: (v: string) => void; radioOn: string; dim?: boolean; icons?: Record<string, { src: string; w: number; h: number }>; error?: string }) {
  return (
    <div data-n={`Group / ${name}`} role="radiogroup" aria-label={label} style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
      <div style={{alignSelf:"stretch",display:"flex",justifyContent:"space-between"}}>
        <p data-n="Label" style={{...text12,lineHeight:"normal"}}>{label}</p>
        {error && <p data-n="Error" style={{...text12,lineHeight:"normal",color:ERROR}}>{error}</p>}
      </div>
      <div data-n="Options" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"flex-start",boxSizing:"border-box"}}>
        {options.map(o => {
          const on = value === o;
          const icon = icons?.[o];
          return (
            <div
              key={o}
              data-n={`Option / ${o}`}
              role="radio"
              aria-checked={on}
              tabIndex={0}
              onClick={() => onChange(o)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(o); } }}
              style={{height:52,flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:8,alignItems:"center",padding:"0px 8px 0px 12px",boxSizing:"border-box",cursor:"pointer"}}
            >
              <OptionPlate selected={on} />
              <Radio on={on} src={radioOn} dim={dim} />
              {icon && <img alt="" data-n="Icon" src={icon.src} style={{width:icon.w,height:icon.h,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />}
              <p data-n="Text" style={optionText}>{o}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Checkbox({ checked, onToggle, error, children }: { checked: boolean; onToggle: () => void; error?: boolean; children: React.ReactNode }) {
  return (
    <div data-n="Simple checkbox with label" role="checkbox" aria-checked={checked} tabIndex={0} onClick={onToggle} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggle(); } }} style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"flex-start",boxSizing:"border-box",cursor:"pointer"}}>
      <div data-n="Checkbox" style={{width:18,height:18,flexShrink:0,position:"relative",backgroundColor:checked ? "#DADADA" : "transparent",border:`1px solid ${error ? ERROR : "#DADADA"}`,boxSizing:"border-box",display:"flex",alignItems:"center",justifyContent:"center"}}>
        {checked && <svg width="11" height="8" viewBox="0 0 11 8" fill="none"><path d="M1 3.5L4 6.5L10 1" stroke="#0F1D22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </div>
      <p data-n="Body/XS" style={{margin:0,flex:"1 0 0",minWidth:0,position:"relative",fontFamily:"var(--font-ceer-text)",fontWeight:400,fontSize:12,lineHeight:"16px",color:error ? ERROR : "#DADADA"}}>{children}</p>
    </div>
  );
}

export default function RegisterInterestFields({ form, assets: a }: { form: RegisterInterest; assets: RegisterInterestAssets }) {
  const f = form; const v = f.v; const e = f.errors;
  const row: React.CSSProperties = {alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",gap:13,alignItems:"flex-start",boxSizing:"border-box"};

  return (
    <div data-n="Interest form" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:20,alignItems:"flex-start",boxSizing:"border-box"}}>
      <div data-n="row / name" style={row}>
        <Field half name="First name*" label="First name*" error={e.firstName}>
          <Control notch={a.firstNotch} error={e.firstName}><TextInput value={v.firstName} onChange={f.setFirstName} placeholder="Enter your first name" autoComplete="given-name" /></Control>
        </Field>
        <Field half name="Last name*" label="Last name*" error={e.lastName}>
          <Control notch={a.lastNotch} error={e.lastName}><TextInput value={v.lastName} onChange={f.setLastName} placeholder="Enter your last name" autoComplete="family-name" /></Control>
        </Field>
      </div>
      <div data-n="row / contact" style={row}>
        <Field half name="Contact number*" label="Mobile number*" error={e.mobile}>
          <div data-n="Textfield" style={{height:52,alignSelf:"stretch",flexShrink:0,position:"relative",borderBottom:`1px solid ${e.mobile ? ERROR : "rgba(189,189,189,0.2)"}`,boxSizing:"border-box",display:"flex",alignItems:"center",padding:"0px 20px"}}>
            <img alt="" data-n="backplate" src={a.mobileBackplate} style={{position:"absolute",left:0,top:0,width:"100%",height:52,display:"block",maxWidth:"none"}} />
            <div data-n="Content" style={{flex:"1 0 0",minWidth:0,position:"relative",display:"flex",gap:16,alignItems:"center",boxSizing:"border-box"}}>
              <div data-n="Phone number" style={{flexShrink:0,position:"relative",display:"flex",gap:25,alignItems:"center",boxSizing:"border-box"}}>
                <div data-n="Frame 853" style={{flexShrink:0,position:"relative",display:"flex",gap:12,alignItems:"center",boxSizing:"border-box"}}>
                  <p data-n="Misc/Textfields · placeholder" style={{...text12,color:"rgba(189,189,189,0.4)"}}>+966</p>
                  <img alt="" data-n="Icon" src={a.mobileChevron} style={{width:12,height:12,flexShrink:0,position:"relative",display:"block",maxWidth:"none"}} />
                  <img alt="" data-n="Line 2" src={a.mobileLine} style={{position:"absolute",left:30,top:8,width:40,height:0,transform:"rotate(90deg)",display:"block",maxWidth:"none"}} />
                </div>
              </div>
              <TextInput type="tel" inputMode="tel" autoComplete="tel-national" value={v.mobile} onChange={f.setMobile} placeholder="5XXXXXXXX" />
            </div>
          </div>
        </Field>
        <Field half name="Email*" label="Email address*" error={e.email}>
          <Control notch={a.emailNotch} error={e.email}><TextInput type="email" inputMode="email" autoComplete="email" value={v.email} onChange={f.setEmail} placeholder="name@example.com" /></Control>
        </Field>
      </div>
      <Field name="City*" label="City*" error={e.city}>
        <Control notch={a.cityNotch} error={e.city}><Select value={v.city} placeholder="Select city" options={CITIES} onChange={f.setCity} icon={a.cityDown} /></Control>
      </Field>
      <Field name="National ID*" label="National ID*" error={e.nationalId}>
        <Control notch={a.nidNotch} error={e.nationalId}><TextInput inputMode="numeric" value={v.nationalId} onChange={f.setNationalId} placeholder="Enter your National ID or Iqama number" /></Control>
      </Field>
      <div data-n="row / sector" style={row}>
        <Field half name="Sector*" label="Sector*" error={e.sector}>
          <Control notch={a.sectorNotch} error={e.sector}><Select value={v.sector} placeholder="Select sector" options={SECTORS} onChange={f.setSector} icon={a.sectorDown} /></Control>
        </Field>
        <Field half name="Entity*" label="Entity*" error={e.entity}>
          <Control notch={a.entityNotch} error={e.entity}><Select value={v.entity} placeholder={v.sector ? 'Select entity' : 'Select sector first'} options={ENTITIES[v.sector] ?? []} onChange={f.setEntity} icon={a.entityDown} disabled={!v.sector} /></Control>
        </Field>
      </div>
      <div data-n="row / job" style={row}>
        <Field half name="Job title*" label="Job title*" error={e.jobTitle}>
          <Control notch={a.jobNotch} error={e.jobTitle}><Select value={v.jobTitle} placeholder="Select job title" options={JOB_TITLES} onChange={f.setJobTitle} icon={a.jobDown} /></Control>
        </Field>
        <Field half name="Hiring date*" label="Hiring date*" error={e.hiringDate}>
          <Control notch={a.hiringNotch} error={e.hiringDate}><TextInput inputMode="numeric" value={v.hiringDate} onChange={f.setHiringDate} placeholder="DD / MM / YYYY" /></Control>
        </Field>
      </div>
      <Field name="Your salary bank*" label="Your salary bank*" error={e.salaryBank}>
        <Control notch={a.bankNotch} error={e.salaryBank}><Select value={v.salaryBank} placeholder="Select your salary bank" options={SALARY_BANKS} onChange={f.setSalaryBank} icon={a.bankDown} /></Control>
      </Field>
      <OptionGroup name="Salary transfer" label="Do you agree to transfer your salary to another bank?*" options={SALARY_TRANSFER} value={v.salaryTransfer} onChange={f.setSalaryTransfer} radioOn={a.radioOn} error={e.salaryTransfer} />
      <OptionGroup name="Expected purchase timeline" label="Expected purchase timeline" options={TIMELINES} value={v.timeline} onChange={f.setTimeline} radioOn={a.radioOn} dim />
      <OptionGroup
        name="Preferred notification method"
        label="Preferred notification method"
        options={NOTIFY}
        value={v.notify}
        onChange={f.setNotify}
        radioOn={a.radioOn}
        dim
        icons={{ 'WhatsApp': { src: a.whatsappIcon, w: 14, h: 14 }, 'Phone call': { src: a.phoneIcon, w: 13, h: 13 }, 'Email': { src: a.emailIcon, w: 13, h: 10 } }}
      />
      <div data-n="Consents" style={{alignSelf:"stretch",flexShrink:0,position:"relative",display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start",boxSizing:"border-box"}}>
        <Checkbox checked={v.privacy} onToggle={f.togglePrivacy} error={!!e.privacy}>
          I have read and agree to the <span style={{textDecoration:"underline"}}>CEER Privacy Notice</span> and consent to the processing of my information to contact me about the selected financing option.*
        </Checkbox>
        <Checkbox checked={v.marketing} onToggle={f.toggleMarketing}>
          I would like to receive marketing updates and offers from CEER. (Optional)
        </Checkbox>
      </div>
    </div>
  );
}
