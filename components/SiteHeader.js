"use client";
import "./header-controls.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, languageTags, hrefs, localeForPath } from "@/lib/locales";
import { guideLabels, guideHref, guideSlug } from "@/lib/duplex-routing";
import { investorCopy } from "@/lib/investor-copy";
const sections = ["criteria","evaluation","contact","publishing"];
const closeOnEscape = event => {
  if (event.key !== "Escape" || !event.currentTarget.open) return;
  event.preventDefault();
  event.currentTarget.open = false;
  event.currentTarget.querySelector("summary")?.focus();
};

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
      <details className="nav-menu" onKeyDown={closeOnEscape}><summary>{ui.menu}</summary><nav aria-label={ui.primary}>{menu()}</nav></details>
    </div>
    <div className="shell language-controls"><details className="language-menu" onKeyDown={closeOnEscape}>
      <summary>{ui.language}<span aria-hidden="true">⌄</span></summary>
      <nav aria-label={ui.language}>
        {Object.keys(locales).map(id => <Link href={isGuide ? guideHref(id) : hrefs[id]} lang={languageTags[id]} hrefLang={languageTags[id]} aria-current={locale === id ? "page" : undefined} key={id} onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}>{locales[id].endonym}</Link>)}
      </nav>
    </details></div>
  </header>;
}
