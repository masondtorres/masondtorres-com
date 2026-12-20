import PropertyEmailDraft from "@/components/PropertyEmailDraft";
import { landingCopy } from "@/lib/investor-landing-copy";
import { guideLabels, guideHref } from "@/lib/duplex-routing";
import { investorCopy } from "@/lib/investor-copy";
import { hrefs, languages, languageTags } from "@/lib/locales";

const base = "https://masondtorres.com";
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
  const home = landingCopy[locale];
  const url = new URL(hrefs[locale],base).href;
  const graph = {"@context":"https://schema.org","@type":"WebPage","@id":url+"#page",url,
    name:d.title,description:d.description,inLanguage:languageTags[locale],
    isPartOf:{"@id":base+"/#website"},about:{"@id":base+"/#person"}};
  return <div className="investor-home acquisition-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}} />
    <section className="acquisition-hero">
      <div className="shell acquisition-grid">
        <div className="acquisition-intro">
          <p className="acquisition-place"><span aria-hidden="true" />{home.area}</p>
          <h1>{home.headline}</h1>
          <p className="acquisition-lead">{home.intro}</p>
          <ul className="acquisition-facts">{home.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
          <a href="#criteria" className="acquisition-criteria-link">{d.nav[0]} <span aria-hidden="true">↓</span></a>
        </div>
        <PropertyEmailDraft copy={home} />
      </div>
    </section>
    <section id="criteria" className="section shell property-criteria">
      <div><p className="eyebrow">{home.brief}</p><h2>{d.criteriaTitle}</h2>
        <p className="lead compact">{d.criteriaLead}</p>
      </div>
      <dl aria-label={d.criteriaTitle}>
        {d.criteria.map(([title,text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
      </dl>
    </section>
    <section id="evaluation" className="section section-contrast"><div className="shell investor-evaluate">
      <div><p className="eyebrow">{d.nav[1]}</p><h2>{d.reviewTitle}</h2></div>
      <div><ol>{d.review.map(step => <li key={step}>{step}</li>)}</ol><div className="actions"><a className="button button-secondary" href={guideHref(locale)}>{guideLabels[locale]}</a></div></div>
    </div></section>
    <section id="publishing" className="section section-contrast investor-publishing"><div className="shell">
      <h2>{d.publishingTitle}</h2><p className="lead compact">{d.publishing}</p>
      <div className="actions"><a className="button button-secondary" href="https://towersbooks.com">{d.towers}</a><a className="text-link" href="https://towersbooks.com/books">{d.catalog}</a><a className="text-link" href="https://towersbooks.com/projects">{d.projects}</a></div>
      {locale !== "en" && <p className="investor-note">{d.english}</p>}
    </div></section>
    <section id="about" className="section shell"><h2>Mason Torres</h2><p className="lead compact">{d.about}</p><p className="investor-note">{d.direct}</p></section>
  </div>;
}
