"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {locales,hrefs} from "@/lib/locales";
import {toolsCopy} from "@/lib/business-copy";
export function SiteFooter(){
 const path=usePathname()||"/", locale=path==="/es"||path.startsWith("/es/")?"es":"en", ui=locales[locale], c=toolsCopy[locale], base=hrefs[locale];
 return <footer className="site-footer" lang={locale}>
 <div className="shell footer-grid"><div><strong>Mason Torres</strong><p>{c.about}</p></div><nav aria-label={ui.footer}>
 <Link href={base+"#tools"}>{c.nav}</Link><Link href={base+"#resources"}>{c.resources}</Link><Link href={base+"#contact"}>{c.contact}</Link>
 <Link href={locale==="es"?"/es/privacy":"/privacy"}>{ui.nav[6]}</Link><a href="https://vols4vets.com/">Vols4Vets</a>
 </nav></div><div className="shell copyright">© {Math.max(2027,new Date().getFullYear())} Mason Torres. {ui.rights}</div></footer>;
}
