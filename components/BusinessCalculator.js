"use client";
import {useState} from "react";
import {margin,breakEven,hourly} from "@/lib/business-math";
import {toolsCopy} from "@/lib/business-copy";
export default function BusinessCalculator({locale,index}) {
  const c=toolsCopy[locale], t=c.tools[index];
  const initial=()=>t.fields.map(()=>"");
  const [values,setValues]=useState(initial);
  const complete=values.every(v=>v.trim()!=="");
  const args=values.map(Number);
  const r=complete?[margin,breakEven,hourly][index](...args):null;
  const number=new Intl.NumberFormat(locale==="es"?"es-US":"en-US",{maximumFractionDigits:2});
  const currency=new Intl.NumberFormat(locale==="es"?"es-US":"en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
  const format=(v,type)=>v===null?c.notApplicable:type==="currency"?currency.format(v):type==="percent"?number.format(v)+"%":number.format(v);
  const result=r?index===0?[[r.profit,"currency"],[r.margin,"percent"],[r.markup,"percent"]]:index===1?[[r.units,"number"],[r.revenue,"currency"],[r.contribution,"currency"]]:[[r.rate,"currency"],[r.billable,"number"],[r.target,"currency"]]:[];
  return <div className="business-calculator">
    <div className="business-fields">
      {t.fields.map(([label,hint],i)=><div key={i}>
        <label htmlFor={t.id+"-field-"+i}>{label}</label>
        <input id={t.id+"-field-"+i} type="number" inputMode="decimal" min="0" max={index===2&&i===2?52:index===2&&i===3?168:1000000000000} step="any" aria-describedby={t.id+"-hint-"+i} value={values[i]} onChange={e=>setValues(old=>old.map((v,j)=>i===j?e.target.value:v))} />
        <p id={t.id+"-hint-"+i}>{hint}</p>
      </div>)}
      <button type="button" className="business-reset" onClick={()=>setValues(initial())}>{c.reset}</button>
    </div>
    <div className="business-result" aria-live="polite" aria-atomic="true">
      <h3>{c.result}</h3>
      {r?<dl>{result.map(([v,type],i)=><div key={i}><dt>{t.outputs[i]}</dt><dd>{format(v,type)}</dd></div>)}</dl>:<p>{complete?c.invalid:c.blank}</p>}
    </div>
  </div>;
}
