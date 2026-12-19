"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { locales, languageTags, hrefs, localeForPath } from "@/lib/locales";
const paths = ["/books", "/projects", "/websites", "/resources", "/about"];
const pills = {en:"EN",es:"ES",de:"DE","pt-br":"PT-BR",fr:"FR"};

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const locale = localeForPath(pathname);
  const lang = languageTags[locale];
  const d = locales[locale];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const menu = () => paths.map((path,i) => (
    <Link key={path} href={locale === "en" ? path : hrefs[locale] + "#" + path.slice(1)}>{d.nav[i]}</Link>
  ));
  return <header className="site-header" lang={lang}>
    <a className="skip-link" href="#main-content">{d.skip}</a>
    <div className="shell header-inner">
      <Link className="brand" href={hrefs[locale]}>Mason Torres</Link>
      <nav className="nav-desktop" aria-label={d.primary}>{menu()}</nav>
      <details className="nav-menu"><summary>{d.menu}</summary><nav aria-label={d.primary}>{menu()}</nav></details>
    </div>
    <div className="language-strip"><nav className="shell language-inner" aria-label={d.language}>
      <span>{d.language}</span>
      {Object.entries(pills).map(([id, label]) => <Link href={hrefs[id]} lang={languageTags[id]} hrefLang={languageTags[id]}
        aria-label={locales[id].endonym} aria-current={locale === id ? "true" : undefined} key={id}>{label}</Link>)}
    </nav></div>
  </header>;
}
