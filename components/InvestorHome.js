import { guideLabels, guideHref } from "@/lib/duplex-routing";
import { investorCopy } from "@/lib/investor-copy";
import { hrefs, languages, languageTags } from "@/lib/locales";

const base = "https://masondtorres.com";
const homeCopy = {
  en: ["Sevierville, Tennessee", "I look for duplexes in East Tennessee.", "I’m Mason Torres. I’m looking for duplexes and other two- to four-unit rentals around Sevierville. If you know of one, send me the address and asking price.", "Duplex elevation study", "Illustration, not a listing", "What fits", "Send a property"],
  es: ["Sevierville, Tennessee", "Busco dúplex en el este de Tennessee.", "Soy Mason Torres. Busco dúplex y otros inmuebles de dos a cuatro unidades cerca de Sevierville. Si conoces alguno, envíame la dirección y el precio de venta.", "Alzado de un dúplex", "Ilustración, no es un anuncio", "Qué busco", "Envíame una propiedad"],
  de: ["Sevierville, Tennessee", "Ich suche Zweifamilienhäuser in Ost-Tennessee.", "Ich bin Mason Torres. Rund um Sevierville suche ich Zweifamilienhäuser und andere Mietobjekte mit zwei bis vier Einheiten. Wenn Sie ein Objekt kennen, schicken Sie mir die Adresse und den Angebotspreis.", "Ansicht eines Zweifamilienhauses", "Illustration, kein Inserat", "Meine Kriterien", "Objekt vorschlagen"],
  "pt-br": ["Sevierville, Tennessee", "Procuro dúplex no leste do Tennessee.", "Sou Mason Torres. Procuro dúplex e outros imóveis de duas a quatro unidades na região de Sevierville. Se souber de algum, envie o endereço e o preço pedido.", "Fachada de um dúplex", "Ilustração, não é um anúncio", "O que procuro", "Indique um imóvel"],
  fr: ["Sevierville, Tennessee", "Je cherche des duplex dans l’est du Tennessee.", "Je suis Mason Torres. Je cherche des duplex et d’autres biens locatifs de deux à quatre logements autour de Sevierville. Si vous en connaissez un, envoyez-moi son adresse et son prix de vente.", "Élévation d’un duplex", "Illustration, pas une annonce", "Mes critères", "Proposer un bien"],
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
  const [kicker, headline, intro, drawing, disclaimer, brief, action] = homeCopy[locale];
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
            <a className="button button-primary" href="#contact">{action}<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M6 3h7v7" /></svg></a>
            <a className="text-link" href="#criteria">{d.nav[0]} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="property-elevation">
          <div className="elevation-head"><span>{drawing}</span><span aria-hidden="true">01 / A–A</span></div>
          <svg viewBox="0 0 540 295" className="elevation-drawing" aria-hidden="true" focusable="false">
            <defs>
              <pattern id="elevation-grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#9cb7b3" opacity=".23"/></pattern>
              <pattern id="elevation-siding" width="6" height="7" patternUnits="userSpaceOnUse"><path d="M0 6.5H6" stroke="#adc4bf" opacity=".38"/></pattern>
            </defs>
            <rect width="540" height="295" fill="url(#elevation-grid)"/>
            <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M36 239H504M36 244H504M66 207V239M477 207V239" opacity=".64"/>
              <path d="M79 129H461V235H79z" fill="#263b3b"/>
              <path d="M79 129H461V235H79z" fill="url(#elevation-siding)" stroke="none"/>
              <path d="M65 129 270 59 475 129z" fill="#1e3030"/>
              <path d="M66 129 270 68 474 129M79 235H461M79 225H461" opacity=".48"/>
              <path d="M74 129h392M96 140h348M270 133v102" opacity=".7"/>
              <path d="M97 236v4h346v-4M188 233v6h54v-6m57 0v6h54v-6"/>
              <g fill="#436463">
                <path d="M111 153h64v53h-64zM366 153h64v53h-64z"/>
                <path d="M121 159h44v41h-44zM376 159h44v41h-44z"/>
                <path d="M143 159v41m255-41v41M121 180h44m211 0h44"/>
              </g>
              <g fill="#a65c40">
                <path d="M193 163h46v70h-46zM302 163h46v70h-46z"/>
                <path d="M202 172h28v24h-28zM311 172h28v24h-28z" fill="#233536"/>
              </g>
              <path d="M225 208h5m81 0h5M183 161h65l-11-13h-43zM292 161h65l-11-13h-43z" fill="#405b58"/>
              <path d="M79 250v24m382-24v24M79 266h382M79 266l8-4m-8 4 8 4m374-4-8-4m8 4-8 4" opacity=".58"/>
              <path d="M270 48v-17m-10 9h20M42 126h22m-11-8v16m425-8h22m-11-8v16" opacity=".48"/>
            </g>
          </svg>
          <figcaption><span>{disclaimer}</span><span aria-hidden="true">SEVIERVILLE, TN</span></figcaption>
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
