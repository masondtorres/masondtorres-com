"use client";
import { useState } from "react";
import { screenRental } from "@/lib/rental-screen";

const copy = {
  en:{
    title:"Free rental cash-flow check", intro:"Compare an ordinary month with a tougher one before you rely on a rental listing. Enter your own estimates in US dollars. Use 0 only when a cost genuinely does not apply.",
    fields:["Potential full monthly rent ($)","Vacancy allowance (%)","Monthly operating bills ($)","Monthly repair and replacement reserve ($)","Monthly principal and interest ($)","Downside vacancy allowance (%)","Extra one-time repair in downside month ($)"],
    hints:["Total scheduled rent when fully occupied.","Your own estimate, 0–100.","Include property taxes, insurance, management, utilities and other recurring costs paid by the owner. Divide annual charges by 12.","Money set aside for future repairs; do not count the same cost twice.","Use 0 for a cash purchase. If taxes or insurance are escrowed, count them only in operating bills.","At least the ordinary vacancy allowance, up to 100.","An additional outlay not already covered by the reserve above."],
    result:"Estimated cash remaining", normal:"Ordinary month", downside:"Downside month", reset:"Clear numbers", incomplete:"Complete all seven fields to see the comparison.", invalid:"Use nonnegative numbers, vacancy percentages from 0 to 100, and downside vacancy at least as high as ordinary vacancy.",
    formula:"Rent × (1 − vacancy rate) − operating bills − reserve − debt payment. The downside month uses your higher vacancy allowance and subtracts your extra repair.",
    note:"Educational estimate, not a valuation or financial, tax or legal recommendation. It excludes acquisition costs, income tax, appreciation and sale proceeds. Verify actual bills, rent records, financing and property condition. Numbers are not saved or sent by this tool."
  },
  es:{
    title:"Calculadora gratuita de flujo de caja de alquiler", intro:"Compara un mes normal con otro más difícil antes de confiar en un anuncio de alquiler. Introduce tus propias estimaciones en dólares estadounidenses. Usa 0 solo si el gasto realmente no corresponde.",
    fields:["Alquiler mensual potencial total ($)","Reserva por desocupación (%)","Gastos operativos mensuales ($)","Reserva mensual para reparaciones y reemplazos ($)","Capital e intereses mensuales ($)","Desocupación en escenario desfavorable (%)","Reparación extraordinaria en ese mes ($)"],
    hints:["Alquiler total previsto con ocupación completa.","Tu propia estimación, de 0 a 100.","Incluye impuestos del inmueble, seguros, gestión, servicios y otros gastos recurrentes del propietario. Divide los gastos anuales entre 12.","Dinero reservado para futuras reparaciones; no cuentes un mismo gasto dos veces.","Usa 0 si compras al contado. Si el préstamo incluye impuestos o seguros, cuéntalos solo en gastos operativos.","Igual o mayor que la desocupación normal, hasta 100.","Gasto adicional no cubierto por la reserva anterior."],
    result:"Efectivo restante estimado", normal:"Mes normal", downside:"Mes desfavorable", reset:"Borrar cifras", incomplete:"Completa los siete campos para comparar.", invalid:"Usa cifras no negativas, porcentajes de 0 a 100 y desocupación desfavorable igual o mayor que la normal.",
    formula:"Alquiler × (1 − tasa de desocupación) − gastos operativos − reserva − pago de deuda. El mes desfavorable usa la mayor desocupación y resta la reparación adicional.",
    note:"Estimación educativa, no una tasación ni asesoramiento financiero, fiscal o legal. No incluye gastos de adquisición, impuestos sobre la renta, revalorización ni ingresos de venta. Verifica facturas, cobros, financiación y estado del inmueble. La calculadora no guarda ni envía las cifras."
  }
};
const keys = ["rent","vacancy","operating","reserve","debt","stressVacancy","repair"];
const empty = () => Object.fromEntries(keys.map(key => [key,""]));
export default function RentalScreen({locale}) {
  const c = copy[locale];
  const [inputs,setInputs] = useState(empty);
  const complete = keys.every(key=>inputs[key].trim()!=="");
  const result = complete ? screenRental(Object.fromEntries(keys.map(key => [key,Number(inputs[key])]))) : null;
  const money = new Intl.NumberFormat(locale==="es"?"es-US":"en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
  return <section id="cashflow" className="section shell rental-screen" aria-labelledby="cashflow-title">
    <h2 id="cashflow-title">{c.title}</h2><p className="lead compact">{c.intro}</p>
    <div className="rental-screen-grid">
      <div className="rental-fields">
        {keys.map((key,i)=><div key={key}>
          <label htmlFor={"screen-"+key}>{c.fields[i]}</label>
          <input id={"screen-"+key} type="number" min="0" max={key.toLowerCase().includes("vacancy")?100:undefined} step="any" inputMode="decimal" value={inputs[key]} aria-describedby={"screen-help-"+key} onChange={e=>setInputs(v=>({...v,[key]:e.target.value}))} />
          <p id={"screen-help-"+key}>{c.hints[i]}</p>
        </div>)}
        <button className="button button-secondary" type="button" onClick={()=>setInputs(empty())}>{c.reset}</button>
      </div>
      <div className="investor-contact rental-result" aria-live="polite" aria-atomic="true">
        <h3>{c.result}</h3>
        {result ? <dl><div><dt>{c.normal}</dt><dd>{money.format(result.base)}</dd></div><div><dt>{c.downside}</dt><dd>{money.format(result.stress)}</dd></div></dl> : <p>{complete?c.invalid:c.incomplete}</p>}
        <p>{c.formula}</p>
      </div>
    </div>
    <p className="investor-note">{c.note}</p>
  </section>;
}
