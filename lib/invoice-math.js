// All monetary calculations use integer cents; quantity supports up to three decimal places.
export const MAX_ROWS=100;
function parseScaled(raw, decimals, maxWhole, optional=false){
 if(typeof raw!=="string") return null;
 const s=raw.trim();
 if(s==="")return optional?0n:null;
 const re=new RegExp("^\\d+(?:\\.\\d{1,"+decimals+"})?$");
 if(!re.test(s)||s.length>18)return null;
 const [whole,fraction=""]=s.split(".");
 const scaled=BigInt(whole)*10n**BigInt(decimals)+BigInt(fraction.padEnd(decimals,"0"));
 return scaled<=BigInt(maxWhole)*10n**BigInt(decimals)?scaled:null;
}
export function parseMoney(value, optional=false){return parseScaled(value,2,1000000000,optional);}
export function parseQty(value){const q=parseScaled(value,3,1000000);return q!==null&&q>0n?q:null;}
export function lineTotal(qty,price){
 const q=parseQty(qty),p=parseMoney(price);
 if(q===null||p===null)return null;
 // Round each positive product to nearest cent, ties up.
 return (q*p+500n)/1000n;
}
export function invoiceTotals(rows,tax,payment){
 if(!Array.isArray(rows)||rows.length===0||rows.length>MAX_ROWS)return null;
 const items=rows.map(row=>lineTotal(row.qty,row.price));
 const charge=parseMoney(tax,true),paid=parseMoney(payment,true);
 if(items.some(x=>x===null)||charge===null||paid===null)return null;
 const subtotal=items.reduce((a,b)=>a+b,0n);
 const total=subtotal+charge;
 const balance=total-paid;
 return {subtotal,total,charge,paid,balance:balance>0n?balance:0n,credit:balance<0n?-balance:0n,items};
}
export function formatMoney(cents,locale){
 if(cents===null)return "—";
 const whole=cents/100n, fraction=(cents%100n).toString().padStart(2,"0");
 return "$"+new Intl.NumberFormat(locale==="es"?"es-US":"en-US",{maximumFractionDigits:0}).format(whole)+"."+fraction;
}
