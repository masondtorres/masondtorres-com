"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, languageTags, hrefs, localeForPath } from "@/lib/locales";
import { guideLabels, guideHref, guideSlug } from "@/lib/duplex-routing";
import { investorCopy } from "@/lib/investor-copy";
const sections = ["criteria","evaluation","contact","publishing"];
const pills = {en:"EN",es:"ES",de:"DE","pt-br":"PT-BR",fr:"FR"};

export function SiteHeader() {
  const path = usePathname() || "/";
  const locale = localeForPath("/" + (path.split("/").filter(Boolean)[0] || ""));
  const isGuide = path.endsWith(guideSlug);
  const lang = languageTags[locale];
  const ui = locales[locale];
  const d = investorCopy[locale];
  const menu = () => <>
    {sections.slice(0,2).map((name,i) => (
    <Link key={name} onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")} href={hrefs[locale] + "#" + name}>{d.nav[i]}</Link>
    ))}
    <Link href={guideHref(locale)} aria-current={isGuide ? "page" : undefined}>{guideLabels[locale]}</Link>
    {sections.slice(2).map((name,i) => <Link key={name} onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")} href={hrefs[locale] + "#" + name}>{d.nav[i+2]}</Link>)}
  </>;
  return <header className="site-header" lang={lang}>
    <a className="skip-link" href="#main-content">{ui.skip}</a>
    <div className="shell header-inner"><Link className="brand" href={hrefs[locale]}>Mason Torres</Link>
      <nav className="nav-desktop" aria-label={ui.primary}>{menu()}</nav>
      <details className="nav-menu"><summary>{ui.menu}</summary><nav aria-label={ui.primary}>{menu()}</nav></details>
    </div>
    <div className="language-strip"><nav className="shell language-inner" aria-label={ui.language}>
      <span>{ui.language}</span>
      {Object.entries(pills).map(([id, label]) => <Link href={isGuide ? guideHref(id) : hrefs[id]} lang={languageTags[id]} hrefLang={languageTags[id]}
        aria-label={locales[id].endonym} aria-current={locale === id ? "true" : undefined} key={id}>{label}</Link>)}
    </nav></div>
  </header>;
}
