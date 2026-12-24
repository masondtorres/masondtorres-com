import "@/app/globals.css";
import "@/app/hub.css";
import "@/app/investor.css";
import "@/app/business.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { structuredData } from "@/lib/site-metadata";
import { languageTags } from "@/lib/locales";
export function DocumentShell({ children, locale }) {
  return <html lang={languageTags[locale]}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData)}} />
    <SiteHeader /><main id="main-content">{children}</main><SiteFooter />
  </body></html>;
}
