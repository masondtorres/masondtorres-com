import { guide, guideSources } from "@/lib/duplex-guide";
import { guideHref, guideLanguages } from "@/lib/duplex-routing";
import { hrefs, languageTags } from "@/lib/locales";
const base = "https://masondtorres.com";
const screening = {
  en: {
    mark: "Mark each step as reviewed for your own notes. Checking a box does not verify a property. These marks are not submitted.",
    draft: "Open an email draft",
    draftNote: "Your email app opens a blank template. Review it and send only if you choose.",
    subject: "East Tennessee property opportunity",
    fields: ["Public listing link or property address", "Number of units", "Occupancy (without tenant names)", "Asking price, if known (USD)", "Known condition or repair needs"]
  },
  es: {
    mark: "Marca cada paso revisado para tus propias notas. Marcar una casilla no verifica el inmueble. Las marcas no se envían.",
    draft: "Abrir un borrador de correo",
    draftNote: "Tu aplicación de correo abre una plantilla vacía. Revísala y envíala solo si quieres.",
    subject: "Oportunidad inmobiliaria en el este de Tennessee",
    fields: ["Enlace al anuncio público o dirección del inmueble", "Número de viviendas", "Ocupación (sin nombres de inquilinos)", "Precio pedido, si se conoce (USD)", "Estado conocido o reparaciones necesarias"]
  },
  de: {
    mark: "Markieren Sie jeden geprüften Schritt für Ihre eigenen Notizen. Ein Häkchen bestätigt die Immobilie nicht. Die Markierungen werden nicht übermittelt.",
    draft: "E-Mail-Entwurf öffnen",
    draftNote: "Ihr E-Mail-Programm öffnet eine leere Vorlage. Prüfen Sie sie und senden Sie sie nur, wenn Sie möchten.",
    subject: "Immobilienangebot in Ost-Tennessee",
    fields: ["Öffentliches Inserat oder Objektadresse", "Anzahl der Wohnungen", "Belegung (ohne Mieternamen)", "Angebotspreis, falls bekannt (USD)", "Bekannter Zustand oder Reparaturbedarf"]
  },
  "pt-br": {
    mark: "Marque cada etapa revisada para suas próprias anotações. Marcar uma opção não comprova a situação do imóvel. As marcações não são enviadas.",
    draft: "Abrir um rascunho de e-mail",
    draftNote: "Seu aplicativo de e-mail abre um modelo em branco. Confira e envie somente se quiser.",
    subject: "Oportunidade imobiliária no leste do Tennessee",
    fields: ["Link do anúncio público ou endereço do imóvel", "Número de unidades", "Ocupação (sem nomes de inquilinos)", "Preço pedido, se conhecido (USD)", "Estado conhecido ou reparos necessários"]
  },
  fr: {
    mark: "Cochez chaque étape examinée pour votre propre suivi. Une case cochée ne valide pas le bien. Les coches ne sont pas transmises.",
    draft: "Ouvrir un brouillon d’e-mail",
    draftNote: "Votre messagerie ouvre un modèle vide. Relisez-le et envoyez-le seulement si vous le souhaitez.",
    subject: "Opportunité immobilière dans l’est du Tennessee",
    fields: ["Lien vers l’annonce publique ou adresse du bien", "Nombre de logements", "Occupation (sans noms de locataires)", "Prix demandé, si connu (USD)", "État connu ou travaux nécessaires"]
  }
};

const copyFallback = {
  "en": {
    "note": "If the email app does not open, copy this template into your email.",
    "label": "Property lead template"
  },
  "es": {
    "note": "Si no se abre la aplicación de correo, copia esta plantilla en un correo.",
    "label": "Plantilla para compartir un inmueble"
  },
  "de": {
    "note": "Falls sich das E-Mail-Programm nicht öffnet, kopieren Sie diese Vorlage in eine E-Mail.",
    "label": "Vorlage für ein Immobilienangebot"
  },
  "pt-br": {
    "note": "Se o aplicativo de e-mail não abrir, copie este modelo para o seu e-mail.",
    "label": "Modelo para indicar imóvel"
  },
  "fr": {
    "note": "Si votre messagerie ne s’ouvre pas, copiez ce modèle dans votre e-mail.",
    "label": "Modèle de proposition de bien"
  }
};

function propertyTemplate(locale) {
  return screening[locale].fields.map(label => label + " : ").join("\r\n\r\n");
}

function propertyMail(locale) {
  const d = screening[locale];
  const body = propertyTemplate(locale);
  return "mailto:masondtorres@duck.com?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(body);
}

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
  const c = screening[locale];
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
      <section id="checks"><h2>{d.top}</h2><p id="review-note">{c.mark}</p><ol className="investor-steps" aria-describedby="review-note">
        {d.steps.map(([title, body], i) => <li key={title}><h3><label style={{display:"inline-flex",alignItems:"baseline",gap:".6rem",minHeight:"44px",cursor:"pointer"}}><input type="checkbox" aria-describedby={"review-step-"+i} style={{width:"1.15rem",height:"1.15rem",flexShrink:0,accentColor:"#164537"}} /><span>{title}</span></label></h3><p id={"review-step-"+i}>{body}</p></li>)}
      </ol></section>
      <aside id="lookups" className="investor-contact"><h2>{d.sources}</h2><ul>
        {d.tools.map((label,i)=><li key={label}><a href={guideSources[i]}>{label}</a></li>)}
      </ul>{locale!=="en" && <p className="investor-note">{d.sourceNote}</p>}</aside>
    </div>
    <section className="section section-contrast"><div className="shell">
      <h2>{d.ask}</h2><p className="lead compact">{d.lead}</p>
      <ul>{c.fields.map(label => <li key={label}>{label}</li>)}</ul>
      <div className="actions"><a className="button button-primary" href={propertyMail(locale)}>{c.draft}</a></div>
      <p>{c.draftNote} <a href="mailto:masondtorres@duck.com">masondtorres@duck.com</a></p>
      <details>
        <summary style={{minHeight:"44px",cursor:"pointer"}}>{copyFallback[locale].note}</summary>
        <label htmlFor="property-template">{copyFallback[locale].label}</label>
        <textarea id="property-template" readOnly rows={12} defaultValue={propertyTemplate(locale)} style={{display:"block",width:"100%",maxWidth:"40rem",font:"inherit",padding:".7rem",boxSizing:"border-box"}} />
      </details>
      <p className="investor-note">{d.note}</p>
    </div></section>
  </article>;
}
