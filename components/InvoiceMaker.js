"use client";
import {useState,useRef} from "react";
import {invoiceCopy} from "@/lib/invoice-copy";
import {invoiceTotals,lineTotal,formatMoney,parseQty,parseMoney,MAX_ROWS} from "@/lib/invoice-math";
import "./invoice.css";

const blankInfo=()=>({number:"",issue:"",due:"",seller:"",sellerContact:"",buyer:"",buyerContact:"",tax:"",payment:"",terms:""});
const emptyRow=id=>({id,desc:"",qty:"",price:""});
function validDate(s){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
 const time=Date.parse(s+"T00:00:00Z");
 return Number.isFinite(time)&&new Date(time).toISOString().slice(0,10)===s;
}
export default function InvoiceMaker({locale}){
 const c=invoiceCopy[locale];
 const [info,setInfo]=useState(blankInfo);
 const [rows,setRows]=useState([emptyRow(1)]);
 const [attempted,setAttempted]=useState(false);
 const nextId=useRef(2),errorRef=useRef(null);
 const totals=invoiceTotals(rows,info.tax,info.payment);
 const errors={};
 for(const key of ["number","seller","buyer"])if(!info[key].trim())errors[key]=c.required;
 if(!validDate(info.issue))errors.issue=c.required;
 if(info.due&&(!validDate(info.due)||validDate(info.issue)&&info.due<info.issue))errors.due=c.badDate;
 for(const row of rows){
   if(!row.desc.trim())errors["desc-"+row.id]=c.required;
   if(parseQty(row.qty)===null)errors["qty-"+row.id]=c.badQty;
   if(parseMoney(row.price)===null)errors["price-"+row.id]=c.badMoney;
 }
 if(parseMoney(info.tax,true)===null)errors.tax=c.badMoney;
 if(parseMoney(info.payment,true)===null)errors.payment=c.badMoney;
 const valid=totals!==null&&Object.keys(errors).length===0;
 const money=value=>formatMoney(value,locale);
 const change=(key,value)=>setInfo(prev=>({...prev,[key]:value}));
 const changeRow=(id,key,value)=>setRows(prev=>prev.map(row=>row.id===id?{...row,[key]:value}:row));
 const checkErr=key=>attempted&&errors[key];
 const attr=key=>({"aria-invalid":checkErr(key)?true:undefined,"aria-describedby":checkErr(key)?"invoice-error-"+key:undefined});
 const error=key=>checkErr(key)?<p className="invoice-error" id={"invoice-error-"+key}>{errors[key]}</p>:null;
 function print(){
   if(!valid){setAttempted(true);errorRef.current?.focus();return;}
   window.print();
 }
 function clear(){
  if(!window.confirm(c.confirm))return;
  setInfo(blankInfo());setRows([emptyRow(1)]);nextId.current=2;setAttempted(false);
 }
 const field=(key,label,{type="text",max=160,mode,required=false}={})=>
 <div><label htmlFor={"invoice-"+key}>{label}</label><input id={"invoice-"+key} type={type} inputMode={mode} maxLength={max} required={required} autoComplete="off" value={info[key]} {...attr(key)} onChange={e=>change(key,e.target.value)}/>{error(key)}</div>;
 const area=(key,label,max)=><div><label htmlFor={"invoice-"+key}>{label}</label><textarea id={"invoice-"+key} rows={3} maxLength={max} value={info[key]} autoComplete="off" onChange={e=>change(key,e.target.value)}/></div>;
 return <div className="invoice-maker" data-valid={valid}>
  <div className="invoice-editor">
   <noscript><p>{c.nojs}</p></noscript>
   <section className="invoice-block" aria-labelledby="invoice-detail-title">
    <h2 id="invoice-detail-title">{c.details}</h2>
    <div className="invoice-grid3">{field("number",c.number,{required:true,max:80})}{field("issue",c.issue,{type:"date",required:true})}{field("due",c.due,{type:"date"})}</div>
    <div className="invoice-grid2">
     <fieldset><legend>{c.seller}</legend>{field("seller",c.name,{required:true})}{area("sellerContact",c.contact,500)}</fieldset>
     <fieldset><legend>{c.buyer}</legend>{field("buyer",c.name,{required:true})}{area("buyerContact",c.contact,500)}</fieldset>
    </div><p className="invoice-hint">{c.contactHint}</p>
   </section>
   <section className="invoice-block" aria-labelledby="invoice-lines-title">
    <h2 id="invoice-lines-title">{c.lines}</h2><p className="invoice-hint">{c.qtyHelp} {c.moneyHelp}</p>
    {rows.map((row,i)=><fieldset className="invoice-row" key={row.id}><legend>{c.row} {i+1}</legend>
      <div className="invoice-row-desc"><label htmlFor={"invoice-desc-"+row.id}>{c.desc}</label><input id={"invoice-desc-"+row.id} maxLength={240} required autoComplete="off" value={row.desc} {...attr("desc-"+row.id)} onChange={e=>changeRow(row.id,"desc",e.target.value)}/>{error("desc-"+row.id)}</div>
      <div><label htmlFor={"invoice-qty-"+row.id}>{c.qty}</label><input id={"invoice-qty-"+row.id} maxLength={16} required inputMode="decimal" autoComplete="off" value={row.qty} {...attr("qty-"+row.id)} onChange={e=>changeRow(row.id,"qty",e.target.value)}/>{error("qty-"+row.id)}</div>
      <div><label htmlFor={"invoice-price-"+row.id}>{c.unit}</label><input id={"invoice-price-"+row.id} maxLength={18} required inputMode="decimal" autoComplete="off" value={row.price} {...attr("price-"+row.id)} onChange={e=>changeRow(row.id,"price",e.target.value)}/>{error("price-"+row.id)}</div>
      <div className="invoice-line-total"><span>{c.lineTotal}</span><output aria-label={c.lineTotal+" "+(i+1)}>{money(lineTotal(row.qty,row.price))}</output></div>
      <button className="invoice-remove" type="button" disabled={rows.length===1} aria-label={c.remove+" "+(i+1)} onClick={()=>setRows(prev=>prev.filter(x=>x.id!==row.id))}>{c.remove}</button>
    </fieldset>)}
    <button type="button" className="invoice-secondary" disabled={rows.length>=MAX_ROWS} onClick={()=>{const id=nextId.current++;setRows(prev=>prev.length<MAX_ROWS?[...prev,emptyRow(id)]:prev);}}>{c.add}</button>
    <p className="invoice-hint">{c.max}</p>
   </section>
   <section className="invoice-block" aria-labelledby="invoice-charge-title">
    <h2 id="invoice-charge-title">{c.adjustments}</h2><p className="invoice-hint">{c.taxHint}</p>
    <div className="invoice-grid2">{field("tax",c.tax,{mode:"decimal",max:18})}{field("payment",c.payment,{mode:"decimal",max:18})}</div>
    {area("terms",c.terms,1000)}
   </section>
   <section className="invoice-actions" aria-label={c.preview}>
    <div ref={errorRef} tabIndex={-1} role="status" className="invoice-error">{attempted&&!valid?c.alert:""}</div>
    <button className="invoice-primary" type="button" onClick={print}>{c.print}</button>
    <button className="invoice-secondary" type="button" onClick={clear}>{c.clear}</button>
    <p className="invoice-hint">{c.note}</p>
   </section>
   <h2 className="invoice-preview-heading">{c.preview}</h2>
  </div>
  <p className="invoice-print-invalid">{c.invalidPrint}</p>
  <article className="invoice-paper" aria-label={c.preview}>
   <header className="invoice-paper-head"><h2>{c.invoice}</h2><dl><div><dt>{c.number}</dt><dd>{info.number||"—"}</dd></div><div><dt>{c.issue}</dt><dd>{info.issue||"—"}</dd></div>{info.due&&<div><dt>{c.due}</dt><dd>{info.due}</dd></div>}</dl></header>
   <div className="invoice-paper-parties"><div><h3>{c.seller}</h3><strong>{info.seller||"—"}</strong><p>{info.sellerContact}</p></div><div><h3>{c.buyer}</h3><strong>{info.buyer||"—"}</strong><p>{info.buyerContact}</p></div></div>
   <table className="invoice-paper-table"><thead><tr><th scope="col">{c.desc}</th><th scope="col">{c.qty}</th><th scope="col">{c.unit}</th><th scope="col">{c.lineTotal}</th></tr></thead>
    <tbody>{rows.map(row=><tr key={row.id}><td>{row.desc||"—"}</td><td>{row.qty||"—"}</td><td>{money(parseMoney(row.price))}</td><td>{money(lineTotal(row.qty,row.price))}</td></tr>)}</tbody></table>
   <dl className="invoice-paper-totals" aria-live="polite">
    {[[c.subtotal,totals?.subtotal],[c.charge,totals?.charge],[c.total,totals?.total],[c.paid,totals?.paid],[c.balance,totals?.balance]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{money(value??null)}</dd></div>)}
    {totals?.credit>0n&&<div><dt>{c.credit}</dt><dd>{money(totals.credit)}</dd></div>}
   </dl>
   {info.terms&&<div className="invoice-paper-terms"><h3>{c.terms}</h3><p>{info.terms}</p></div>}
  </article>
 </div>;
}
