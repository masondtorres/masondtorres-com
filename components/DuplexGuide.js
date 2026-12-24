import RentalScreen from "@/components/RentalScreen";
import { guide, guideSources } from "@/lib/duplex-guide";
import { guideHref, guideLanguages } from "@/lib/duplex-routing";
import { hrefs, languageTags } from "@/lib/locales";
const checklistNotes = {
  "en": "Your checks stay on this page and reset when you leave. A checkmark is not verification.",
  "es": "Las marcas permanecen en esta página y se borran al salir. Una marca no demuestra la verificación.",
  "de": "Die Häkchen bleiben auf dieser Seite und werden beim Verlassen zurückgesetzt. Sie sind kein Nachweis.",
  "pt-br": "As marcas ficam nesta página e são apagadas ao sair. Uma marca não comprova a verificação.",
  "fr": "Les cases restent sur cette page et se réinitialisent en la quittant. Une coche ne constitue pas une vérification."
};
const base = "https://masondtorres.com";
const propertyMail = "mailto:masondtorres@duck.com?subject=East%20Tennessee%20property%20opportunity";

export function guideMetadata(locale) {
  const {title, intro:description} = guide[locale];
  const url = guideHref(locale);
  return {metadataBase:new URL(base),title, description, alternates:{canonical:url,languages:guideLanguages},
    openGraph:{title,description,url,type:"article",siteName:"Mason Torres",images:["/investor-share"],
    locale:{en:"en_US",es:"es_ES",de:"de_DE","pt-br":"pt_BR",fr:"fr_FR"}[locale]},
    twitter:{card:"summary_large_image",title,description,images:["/investor-share"]}};
}

export default function DuplexGuide({locale}) {
  const d = guide[locale];
  const url = base+guideHref(locale);
  const graph = {"@context":"https://schema.org","@type":"WebPage","@id":url+"#page",url,
    name:d.title,description:d.intro,inLanguage:languageTags[locale],
    isPartOf:{"@id":base+"/#website"},publisher:{"@id":base+"/#person"},citation:guideSources};
  return <article className="investor-home investor-checklist">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}} />
    <section className="investor-hero section"><div className="shell investor-checklist-hero-inner">
      <a className="text-link" href={hrefs[locale]}>{d.home}</a>
      <p className="eyebrow">Sevierville · Tennessee</p>
      <h1>{d.title}</h1><p className="lead compact">{d.intro}</p>
      <div className="actions"><a className="button button-primary" href="#checks">{d.top}</a><a className="button button-secondary" href="#lookups">{d.sources}</a></div>
    </div></section>
    <div className="shell section investor-checklist-grid">
      <section id="checks"><h2>{d.top}</h2><p>{checklistNotes[locale]}</p><ol className="investor-steps">
        {d.steps.map(([title, body]) => <li key={title}><h3><label style={{display:"inline-flex",gap:"12px",alignItems:"center",minHeight:"44px",cursor:"pointer"}}><input type="checkbox" style={{width:"22px",height:"22px",flexShrink:0}} />{title}</label></h3><p>{body}</p></li>)}
      </ol></section>
      <aside id="lookups" className="investor-contact"><h2>{d.sources}</h2><ul>
        {d.tools.map((label,i)=><li key={label}><a href={guideSources[i]}>{label}</a></li>)}
      </ul>{locale!=="en" && <p className="investor-note">{d.sourceNote}</p>}</aside>
    </div>
    {(locale === "en" || locale === "es") && <RentalScreen locale={locale} />}
    <section className="section section-contrast"><div className="shell">
      <h2>{d.ask}</h2><p className="lead compact">{d.lead}</p>
      <div className="actions"><a className="button button-primary" href={propertyMail}>{d.submit}</a></div>
      <p className="investor-note">{d.note}</p>
    </div></section>
  </article>;
}
