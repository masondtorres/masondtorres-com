import { guideLabels, guideHref } from "@/lib/duplex-routing";
import { investorCopy } from "@/lib/investor-copy";
import { hrefs, languages, languageTags } from "@/lib/locales";

const base = "https://masondtorres.com";
const contact = "masondtorres@duck.com";
const mail = "mailto:" + contact + "?subject=East%20Tennessee%20property%20opportunity";

export function investorMetadata(locale) {
  const d = investorCopy[locale];
  return { title:{absolute:d.title}, description:d.description,
    alternates:{canonical:hrefs[locale],languages},
    openGraph:{title:d.title,description:d.description,
      url:hrefs[locale],type:"website", images:["/investor-share"],
      locale:{en:"en_US",es:"es_ES",de:"de_DE","pt-br":"pt_BR",fr:"fr_FR"}[locale]},
    twitter:{card:"summary_large_image",title:d.title,description:d.description,images:["/investor-share"]}
  };
}

export default function InvestorHome({locale}) {
  const d = investorCopy[locale];
  const url = new URL(hrefs[locale],base).href;
  const graph = {"@context":"https://schema.org","@type":"WebPage","@id":url+"#page",url,
    name:d.title,description:d.description,inLanguage:languageTags[locale],
    isPartOf:{"@id":base+"/#website"},about:{"@id":base+"/#person"}};
  return <div className="investor-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}} />
    <section className="hero investor-hero">
      <div className="shell investor-hero-grid">
        <div>
          <p className="eyebrow">{d.eyebrow}</p><h1>{d.heading}</h1><p className="lead">{d.lead}</p>
          <div className="actions"><a className="button button-primary" href="#contact">{d.mail}</a><a className="button button-secondary" href={guideHref(locale)}>{guideLabels[locale]}</a></div>
        </div>
        <aside className="investor-brief" aria-label={d.criteriaTitle}>
          <p className="eyebrow">{d.pill}</p>
          <div className="investor-brief-type" aria-hidden="true">2<span>–</span>4</div>
          <p className="investor-brief-focus"><strong>{d.criteria[1][0]}</strong></p>
          <p className="investor-brief-copy">{d.criteria[1][1]}</p>
          <a className="text-link" href="#criteria">{d.nav[0]} <span aria-hidden="true">↓</span></a>
        </aside>
      </div>
    </section>
    <section id="criteria" className="section shell"><p className="eyebrow">01 · {d.nav[0]}</p><h2>{d.criteriaTitle}</h2>
      <p className="lead compact">{d.criteriaLead}</p><div className="investor-cards">
        {d.criteria.map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
    <section id="evaluation" className="section section-contrast"><div className="shell investor-evaluate">
      <div><p className="eyebrow">02 · {d.nav[1]}</p><h2>{d.reviewTitle}</h2></div>
      <div><ol>{d.review.map(step => <li key={step}>{step}</li>)}</ol><div className="actions"><a className="button button-secondary" href={guideHref(locale)}>{guideLabels[locale]}</a></div></div>
    </div></section>
    <section id="contact" className="section shell"><div className="investor-contact">
      <p className="eyebrow">03 · {d.nav[2]}</p><h2>{d.contactTitle}</h2><p className="lead compact">{d.contact}</p>
      <div className="actions"><a className="button button-primary" href={mail}>{d.mail}</a><a className="text-link" href={mail}>{contact}</a></div>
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
