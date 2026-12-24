"use client";
import "./header-controls.css";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {locales,hrefs} from "@/lib/locales";
import {toolsCopy} from "@/lib/business-copy";
const closeOnEscape=event=>{
  if(event.key!=="Escape" || !event.currentTarget.open)return;
  event.preventDefault();event.currentTarget.open=false;event.currentTarget.querySelector("summary")?.focus();
};
const close=event=>event.currentTarget.closest("details")?.removeAttribute("open");
export function SiteHeader(){
 const path=usePathname()||"/", locale=path==="/es"||path.startsWith("/es/")?"es":"en", ui=locales[locale], c=toolsCopy[locale], base=hrefs[locale];
 const menu=()=> <><Link className="business-tools-link" href={base+"#tools"} onClick={close}>{c.nav}</Link>
 <Link href={base+"#resources"} onClick={close}>{c.resources}</Link><Link href={base+"#contact"} onClick={close}>{c.contact}</Link></>;
 return <header className="site-header business-header" lang={locale}>
 <a className="skip-link" href="#main-content">{ui.skip}</a>
 <div className="shell header-inner"><Link className="brand" href={base}>Mason Torres</Link>
 <nav className="nav-desktop" aria-label={ui.primary}>{menu()}</nav>
 <details className="nav-menu" onKeyDown={closeOnEscape}><summary>{ui.menu}</summary><nav aria-label={ui.primary}>{menu()}</nav></details>
 </div><div className="shell language-controls"><details className="language-menu" onKeyDown={closeOnEscape}><summary>{ui.language}<span aria-hidden="true">⌄</span></summary>
 <nav aria-label={ui.language}>{["en","es"].map(id=><Link href={path.endsWith("/tools/invoice")?(id==="es"?"/es/tools/invoice":"/tools/invoice"):hrefs[id]} lang={id} hrefLang={id} key={id} aria-current={locale===id?"page":undefined} onClick={close}>{locales[id].endonym}</Link>)}</nav>
 </details></div></header>;
}
