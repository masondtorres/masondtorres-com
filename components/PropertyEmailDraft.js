"use client";
import { useEffect, useState } from "react";

const contact = "masondtorres@duck.com";

export default function PropertyEmailDraft({copy}) {
  const {title, lead, address, units, select, price, optional, button, note, subject} = copy;
  const [interactive,setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  function openDraft(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const place = String(data.get("address") || "").trim();
    if (!place) {
      event.currentTarget.elements.address.focus();
      return;
    }
    const body = [[address,place],[units,data.get("units")],[price,data.get("price")]]
      .filter(([,value]) => String(value || "").trim())
      .map(([label,value]) => `${label}: ${String(value).trim()}`).join("\r\n");
    window.location.href = `mailto:${contact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return <aside className="deal-panel" id="contact" aria-labelledby="deal-panel-title">
    <h2 id="deal-panel-title">{title}</h2>
    <p className="deal-panel-lead">{lead}</p>
    <form onSubmit={openDraft}>
      <fieldset disabled={!interactive}>
      <label htmlFor="property-address">{address}</label>
      <input id="property-address" name="address" type="text" required maxLength={180} autoComplete="off" />
      <div className="deal-fields">
        <div><label htmlFor="property-units">{units}</label>
          <select id="property-units" name="units" defaultValue="">
            <option value="">{select}</option><option value="2">2</option><option value="3">3</option><option value="4">4</option>
          </select>
        </div>
        <div><label htmlFor="property-price">{price} <small>{optional}</small></label>
          <input id="property-price" name="price" type="text" inputMode="decimal" maxLength={40} placeholder="$" autoComplete="off" />
        </div>
      </div>
      <button type="submit" className="deal-submit" aria-describedby="property-draft-note">{button}<span aria-hidden="true">↗</span></button>
      </fieldset>
      <p id="property-draft-note" className="deal-privacy">{note}</p>
    </form>
    <a className="deal-email" href={`mailto:${contact}`}>{contact}</a>
  </aside>;
}
