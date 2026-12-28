"use client";
import "./header-controls.css";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {locales,hrefs} from "@/lib/locales";
import {toolsCopy} from "@/lib/business-copy";
const networkLinks=[["Smoky Insider","https://smokyinsider.com/"],["HikeSmoky","https://hikesmoky.com/"],["Coal Bucket Whiskey","https://coalbucketwhiskey.com/"],["Vols4Vets","https://vols4vets.com/"],["GT Playbook","https://gtplaybook.com/"],["Towers Books","https://towersbooks.com/"],["Mason D. Torres","https://masondtorres.com/"],["Local Trade Garden","https://localtradegarden.com/"]];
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
 <nav className="shell" aria-label={locale==="es"?"Nuestros sitios":"Our Websites"} style={{display:"flex",alignItems:"center",gap:"10px",flexWrap:"wrap",marginBottom:"6px",fontSize:"14px",fontWeight:700}}>
 <details style={{position:"relative"}} onKeyDown={closeOnEscape}><summary style={{cursor:"pointer",minHeight:"44px",display:"flex",alignItems:"center",gap:"6px",padding:"6px 10px"}}>{locale==="es"?"Nuestros sitios":"Our Websites"} <span aria-hidden="true">⌄</span></summary><div style={{position:"absolute",top:"100%",left:0,zIndex:70,width:"min(260px,calc(100vw - 40px))",maxHeight:"45vh",overflowY:"auto",background:"#fff",border:"1px solid currentColor",borderRadius:"8px",boxShadow:"0 8px 24px #0002",padding:"4px"}}>{networkLinks.map(([name,url])=><a key={url} href={url} aria-current={name==="Mason D. Torres"?"page":undefined} style={{...{display:"flex",alignItems:"center",minHeight:"44px",padding:"6px 10px",textDecoration:"none"},background:name==="Mason D. Torres"?"#eaf1fc":undefined}}>{name}</a>)}</div></details>
 <a href="https://vols4vets.com/" style={{display:"flex",alignItems:"center",minHeight:"44px",padding:"6px 10px",textDecoration:"none"}}>{locale==="es"?"Veteranos":"Veterans"}</a><a href="https://towersbooks.com/resources" style={{display:"flex",alignItems:"center",minHeight:"44px",padding:"6px 10px",textDecoration:"none"}}>{locale==="es"?"Recursos gratuitos":"Free Resources"}</a>
 </nav>
 <div className="shell header-inner"><Link className="brand" href={base}>Mason Torres</Link>
 <nav className="nav-desktop" aria-label={ui.primary}>{menu()}</nav>
 <details className="nav-menu" onKeyDown={closeOnEscape}><summary>{ui.menu}</summary><nav aria-label={ui.primary}>{menu()}</nav></details>
 </div><div className="shell language-controls"><details className="language-menu" onKeyDown={closeOnEscape}><summary>{ui.language}<span aria-hidden="true">⌄</span></summary>
 <nav aria-label={ui.language}>{["en","es"].map(id=><Link href={path.endsWith("/tools/invoice")?(id==="es"?"/es/tools/invoice":"/tools/invoice"):(path==="/privacy"||path==="/es/privacy")?(id==="es"?"/es/privacy":"/privacy"):hrefs[id]} lang={id} hrefLang={id} key={id} aria-current={locale===id?"page":undefined} onClick={close}>{locales[id].endonym}</Link>)}</nav>
 </details></div></header>;
}
