import BusinessCalculator from "@/components/BusinessCalculator";
import {toolsCopy} from "@/lib/business-copy";
import {invoiceCopy} from "@/lib/invoice-copy";
const base="https://masondtorres.com";
const canonical={en:base+"/",es:base+"/es"};
export function businessMetadata(locale) {
 const c=toolsCopy[locale];
 return {title:{absolute:c.title},description:c.description,alternates:{canonical:canonical[locale],languages:{en:canonical.en,es:canonical.es,"x-default":canonical.en}},openGraph:{title:c.title,description:c.description,url:canonical[locale],siteName:"Mason Torres",type:"website",images:["/opengraph-image"],locale:locale==="es"?"es_US":"en_US"},twitter:{card:"summary_large_image",title:c.title,description:c.description,images:["/opengraph-image"]}};
}
export default function BusinessHome({locale}) {
 const c=toolsCopy[locale];
 const invoice=invoiceCopy[locale], invoiceHref=locale==="es"?"/es/tools/invoice":"/tools/invoice";
 const url=canonical[locale];
 const graph={"@context":"https://schema.org","@type":"WebPage","@id":url+"#page",url,name:c.title,description:c.description,inLanguage:locale,isPartOf:{"@id":base+"/#website"}};
 return <div className="business-home">
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}}/>
   <section className="business-intro shell">
     <div><p className="business-kicker">{c.nav}</p><h1>{c.heading}</h1><p className="business-lead">{c.intro}</p></div>
     <aside className="business-quick"><h2>{c.start}</h2><ol>{c.tools.map(t=><li key={t.id}><a href={"#"+t.id}>{t.title}<span aria-hidden="true">↓</span></a></li>)}<li><a href={invoiceHref}>{invoice.title}<span aria-hidden="true">→</span></a></li></ol></aside>
   </section>
   <div className="business-private"><div className="shell">{c.privacy}</div></div>
   <div className="shell business-tools" id="tools">
     {c.tools.map((t,index)=><section className="business-tool" id={t.id} key={t.id} aria-labelledby={t.id+"-title"}>
       <div className="business-tool-heading"><p className="business-kicker">0{index+1}</p><h2 id={t.id+"-title"}>{t.title}</h2><p>{t.summary}</p></div>
       <BusinessCalculator locale={locale} index={index} />
       <div className="business-explain"><p>{t.formula}</p><p>{t.example}</p></div>
     </section>)}
     <section className="business-tool" aria-labelledby="invoice-link-title"><div className="business-tool-heading"><p className="business-kicker">04</p><h2 id="invoice-link-title">{invoice.title}</h2><p>{invoice.meta}</p><a className="business-tools-link" href={invoiceHref}>{invoice.title} →</a></div></section>
     <p className="business-note">{c.note}</p>
   </div>
   <section id="resources" className="business-resources"><div className="shell">
      <h2>{c.resources}</h2><ul>
      <li id="publishing"><a href="https://towersbooks.com/">{c.books}</a></li>
      <li><a href="https://gtplaybook.com/">{c.dealer}</a></li>
      <li><a href="https://vols4vets.com/">{c.veteran}</a></li>
      </ul></div></section>
   <section id="contact" className="shell business-contact"><h2>{c.contact}</h2><p>{c.contactLead} <a href="mailto:masondtorres@duck.com">masondtorres@duck.com</a></p></section>
 </div>;
}
