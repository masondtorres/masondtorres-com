import { guideLabels, guideHref } from "@/lib/duplex-routing";
import { investorCopy } from "@/lib/investor-copy";
import { hrefs, languages, languageTags } from "@/lib/locales";

const base = "https://masondtorres.com";
const courthouseSource = "https://commons.wikimedia.org/wiki/File:Sevier_County_Courthouse_with_flag_of_the_United_States_-_1.jpg";
const homeCopy = {
  en: ["East Tennessee real estate", "Small rental properties. East Tennessee.", "I’m Mason Torres. I look at duplexes and other two- to four-unit rentals around Sevierville. If you have a property in mind, send me the address and asking price.", "Sevier County Courthouse, downtown Sevierville", "Photo: Roc0ast3r", "The property brief"],
  es: ["Bienes raíces en el este de Tennessee", "Pequeñas propiedades de alquiler en el este de Tennessee.", "Soy Mason Torres. Busco dúplex y otros inmuebles de dos a cuatro unidades cerca de Sevierville. Si tienes una propiedad en mente, envíame la dirección y el precio de venta.", "Palacio de justicia del condado de Sevier, en el centro de Sevierville", "Foto: Roc0ast3r", "Criterios de búsqueda"],
  de: ["Immobilien in Ost-Tennessee", "Kleine Mietobjekte in Ost-Tennessee.", "Ich bin Mason Torres. Ich suche rund um Sevierville nach Zweifamilienhäusern und anderen Mietobjekten mit zwei bis vier Einheiten. Wenn Sie ein Objekt im Sinn haben, schicken Sie mir die Adresse und den Angebotspreis.", "Gerichtsgebäude von Sevier County in der Innenstadt von Sevierville", "Foto: Roc0ast3r", "Suchkriterien"],
  "pt-br": ["Imóveis no leste do Tennessee", "Pequenos imóveis para locação no leste do Tennessee.", "Sou Mason Torres. Procuro dúplex e outros imóveis de duas a quatro unidades para locação na região de Sevierville. Se tiver um imóvel em mente, envie o endereço e o preço pedido.", "Tribunal do condado de Sevier, no centro de Sevierville", "Foto: Roc0ast3r", "Critérios de busca"],
  fr: ["Immobilier dans l’est du Tennessee", "Petits immeubles locatifs dans l’est du Tennessee.", "Je suis Mason Torres. Je recherche des duplex et d’autres immeubles locatifs de deux à quatre logements autour de Sevierville. Si vous avez un bien en tête, envoyez-moi son adresse et son prix de vente.", "Palais de justice du comté de Sevier, au centre de Sevierville", "Photo : Roc0ast3r", "Critères de recherche"],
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
  const [kicker, headline, intro, photo, credit, brief] = homeCopy[locale];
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
          <h1>{headline}</h1><p className="property-lead">{intro}</p>
          <div className="actions">
            <a className="button button-primary" href="#contact">{d.mail}<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M6 3h7v7" /></svg></a>
            <a className="text-link" href="#criteria">{d.nav[0]} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="property-landmark">
          {/* The photo documents the area, not a property being offered or held. */}
          <img src="/investor/sevier-courthouse-640.webp"
            srcSet="/investor/sevier-courthouse-640.webp 640w, /investor/sevier-courthouse-1280.webp 1280w"
            sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1150px) 45vw, 540px"
            width="1280" height="853" alt={photo} fetchPriority="high" />
          <figcaption><span>{photo}</span><a href={courthouseSource}>{credit}</a></figcaption>
        </figure>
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
