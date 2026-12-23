"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, languageTags, hrefs, localeForPath } from "@/lib/locales";
import { investorCopy } from "@/lib/investor-copy";
const sections = ["criteria","evaluation","contact","publishing"];
export function SiteFooter() {
  const locale = localeForPath('/' + ((usePathname() || '/').split('/').filter(Boolean)[0] || ''));
  const ui = locales[locale], d = investorCopy[locale];
  return <footer className="site-footer" lang={languageTags[locale]}>
    <div className="shell footer-grid"><div><strong>Mason Torres</strong><p>{d.pill}</p></div><nav aria-label={ui.footer}>
      {sections.map((name,i) => <Link key={name} href={hrefs[locale] + "#" + name}>{d.nav[i]}</Link>)}
      <Link href="/privacy">{ui.nav[6]}</Link>
      <a href="https://vols4vets.com/">Vols4Vets</a>
    </nav></div>
    <div className="shell copyright">© {Math.max(2027, new Date().getFullYear())} Mason Torres. {ui.rights}</div>
  </footer>;
}
