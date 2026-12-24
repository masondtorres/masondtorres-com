import { guideLabels, guideHref } from "@/lib/duplex-routing";
import { guide } from "@/lib/duplex-guide";
import { investorCopy } from "@/lib/investor-copy";
import { hrefs, languages, languageTags } from "@/lib/locales";

const base = "https://masondtorres.com";
const homeCopy = {
  "en": [
    "Sevierville, Tennessee",
    "Free property checklist",
    "Five checks to make before you rely on a listing.",
    "Send a property",
    "What to verify"
  ],
  "es": [
    "Sevierville, Tennessee",
    "Lista gratuita para inmuebles",
    "Cinco comprobaciones antes de confiar en un anuncio.",
    "Compartir una propiedad",
    "Qué comprobar"
  ],
  "de": [
    "Sevierville, Tennessee",
    "Kostenlose Immobilien-Checkliste",
    "Fünf Prüfungen, bevor Sie sich auf ein Inserat verlassen.",
    "Objekt vorschlagen",
    "Was zu prüfen ist"
  ],
  "pt-br": [
    "Sevierville, Tennessee",
    "Checklist gratuito de imóveis",
    "Cinco verificações antes de confiar no anúncio.",
    "Indique um imóvel",
    "O que verificar"
  ],
  "fr": [
    "Sevierville, Tennessee",
    "Liste de vérification gratuite",
    "Cinq vérifications avant de vous fier à une annonce.",
    "Proposer un bien",
    "Points à vérifier"
  ]
};
const contact = "masondtorres@duck.com";
const mail = "mailto:" + contact + "?subject=East%20Tennessee%20property%20opportunity";

export function investorMetadata(locale) {
  const d = investorCopy[locale];
  return { title:{absolute:d.title}, description:d.description,
    alternates:{canonical:hrefs[locale],languages},
    openGraph:{title:d.title,description:d.description,
      url:hrefs[locale],type:"website", images:[base+"/investor-share"],
      locale:{en:"en_US",es:"es_ES",de:"de_DE","pt-br":"pt_BR",fr:"fr_FR"}[locale]},
    twitter:{card:"summary_large_image",title:d.title,description:d.description,images:[base+"/investor-share"]}
  };
}

export default function InvestorHome({locale}) {
  const d = investorCopy[locale];
  const [kicker, freeTitle, freeLead, action, brief] = homeCopy[locale];
  const url = new URL(hrefs[locale],base).href;
  const graph = {"@context":"https://schema.org","@type":"WebPage","@id":url+"#page",url,
    name:d.title,description:d.description,inLanguage:languageTags[locale],
    isPartOf:{"@id":base+"/#website"},about:{"@id":base+"/#person"}};
  return <div className="investor-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}} />
    <section className="property-hero">
      <div className="shell property-hero-grid">
        <div className="property-intro">
          <p className="eyebrow">{kicker}</p>
          <h1>{d.heading}</h1><p className="property-lead">{d.lead}</p>
          <div className="actions">
            <a className="button button-primary" href="#contact">{action}<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M6 3h7v7" /></svg></a>
            <a className="text-link" href="#criteria">{d.nav[0]} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <aside className="investor-contact" aria-labelledby="free-checklist">
          <h2 id="free-checklist">{freeTitle}</h2>
          <p>{freeLead}</p>
          <ol>{guide[locale].steps.map(([label]) => <li key={label}>{label}</li>)}</ol>
          <a className="button button-primary" href={guideHref(locale)}>{guideLabels[locale]}</a>
          {(locale === "en" || locale === "es") && <p><a className="text-link" href={guideHref(locale)+"#cashflow"}>{locale==="en"?"Free rental cash-flow check":"Calculadora gratuita de flujo de caja de alquiler"}</a></p>}
        </aside>
      </div>
    </section>
    <section id="criteria" className="section shell property-criteria">
      <div><p className="eyebrow">01 / {brief}</p><h2>{d.criteriaTitle}</h2>
        <p className="lead compact">{d.criteriaLead}</p>
      </div>
      <dl aria-label={d.criteriaTitle}>
        {d.criteria.map(([title,text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
      </dl>
    </section>
    <section id="evaluation" className="section section-contrast"><div className="shell investor-evaluate">
      <div><p className="eyebrow">02 · {d.nav[1]}</p><h2>{d.reviewTitle}</h2></div>
      <div><ol>{d.review.map(step => <li key={step}>{step}</li>)}</ol><div className="actions"><a className="button button-secondary" href={guideHref(locale)}>{guideLabels[locale]}</a></div></div>
    </div></section>
    <section id="contact" className="section shell"><div className="investor-contact property-contact">
      <p className="eyebrow">03 · {d.nav[2]}</p><h2>{d.contactTitle}</h2><p className="lead compact">{d.contact}</p>
      <div className="actions"><a className="button button-primary" href={mail}>{d.mail}<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M6 3h7v7" /></svg></a></div><p className="property-email"><a href={mail}>{contact}</a></p>
      <p className="investor-note">{d.direct}</p>
    </div></section>
    <section id="publishing" className="section section-contrast investor-publishing"><div className="shell">
      <h2>{d.publishingTitle}</h2><p className="lead compact">{d.publishing}</p>
      <div className="actions"><a className="button button-secondary" href="https://towersbooks.com">{d.towers}</a><a className="text-link" href="https://towersbooks.com/books">{d.catalog}</a><a className="text-link" href="https://towersbooks.com/projects">{d.projects}</a></div>
      {locale !== "en" && <p className="investor-note">{d.english}</p>}
    </div></section>
    <section id="about" className="section shell"><h2>Mason Torres</h2><p className="lead compact">{d.about}</p></section>
  </div>;
}
