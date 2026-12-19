"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, languageTags, hrefs, localeForPath } from "@/lib/locales";
const paths = ["/books", "/projects", "/websites", "/resources", "/about", "/contact", "/privacy"];
export function SiteFooter() {
  const locale = localeForPath(usePathname() || "/");
  const d = locales[locale];
  return <footer className="site-footer" lang={languageTags[locale]}>
    <div className="shell footer-grid"><div><strong>Mason Torres</strong><p>House of Torres Publishers</p></div>
      <nav aria-label={d.footer}>{paths.map((path,i) => <Link key={path}
        href={(locale === "en" || path === "/privacy") ? path : hrefs[locale] + "#" + path.slice(1)}>{d.nav[i]}</Link>)}</nav>
    </div>
    <div className="shell copyright">© {new Date().getFullYear()} Mason Torres. {d.rights}</div>
  </footer>;
}
