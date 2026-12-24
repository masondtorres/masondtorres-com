// Pure arithmetic for the browser-only small-business planning tools.
const finite = values => values.every(v => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 1e12);
export function margin(revenue, cost) {
  if (!finite([revenue,cost]) || revenue <= 0) return null;
  const profit = revenue-cost;
  const percent=100*profit/revenue, markup=cost>0?100*profit/cost:null;
  if (!Number.isFinite(percent) || (markup!==null && !Number.isFinite(markup))) return null;
  return {profit, margin:percent, markup};
}
export function breakEven(fixed, price, variable) {
  if (!finite([fixed,price,variable]) || price<=variable || price<=0) return null;
  const contribution=price-variable;
  const quotient=fixed/contribution;
  const nearest=Math.round(quotient);
  const units=Math.abs(quotient-nearest)<1e-9 && nearest>0 ? nearest : Math.ceil(quotient);
  if (!Number.isSafeInteger(units)) return null;
  return {units,revenue:units*price,contribution};
}
export function hourly(pay,overhead,weeks,hours) {
  if (!finite([pay,overhead,weeks,hours]) || weeks <= 0 || weeks > 52 || hours <= 0 || hours > 168) return null;
  const billable=weeks*hours;
  const rate=(pay+overhead)/billable;
  return Number.isFinite(rate) && rate<=1e12?{rate,billable,target:pay+overhead}:null;
}
